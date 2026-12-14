export interface D1Statement {
  sql: string;
  params?: Array<string | number | null>;
}

interface D1ApiResult<T> {
  success: boolean;
  results?: T[];
}

interface D1ApiResponse<T> {
  success: boolean;
  errors?: Array<{ code: number; message: string }>;
  result?: Array<D1ApiResult<T>>;
}

export function isD1Configured(): boolean {
  return Boolean(
    process.env.CLOUDFLARE_ACCOUNT_ID?.trim() &&
      process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() &&
      process.env.CLOUDFLARE_D1_API_TOKEN?.trim(),
  );
}

function getD1Endpoint(): { url: string; token: string } {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const token = process.env.CLOUDFLARE_D1_API_TOKEN?.trim();

  if (!accountId || !databaseId || !token) {
    throw new Error("Cloudflare D1 environment variables are not configured.");
  }

  return {
    url: `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
    token,
  };
}

function serializeParams(
  params: Array<string | number | null> = [],
): Array<string | null> {
  return params.map((p) => (p === null || p === undefined ? null : String(p)));
}

export async function d1Query<T = Record<string, unknown>>(
  sql: string,
  params: Array<string | number | null> = [],
): Promise<T[]> {
  const { url, token } = getD1Endpoint();
  const body =
    params.length > 0
      ? { sql, params: serializeParams(params) }
      : { sql };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const json = (await res.json()) as D1ApiResponse<T>;
  if (!res.ok || !json.success) {
    const errMsg =
      json.errors?.[0]?.message ||
      `Cloudflare D1 request failed with HTTP ${res.status}`;
    throw new Error(errMsg);
  }

  return (json.result?.[0]?.results ?? []) as T[];
}

export async function d1BatchQuery(
  statements: D1Statement[],
): Promise<Array<Array<Record<string, unknown>>>> {
  if (statements.length === 0) return [];
  const { url, token } = getD1Endpoint();

  const payload = statements.map((s) =>
    s.params && s.params.length > 0
      ? { sql: s.sql, params: serializeParams(s.params) }
      : { sql: s.sql },
  );

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ batch: payload }),
    cache: "no-store",
  });

  const json = (await res.json()) as D1ApiResponse<Record<string, unknown>>;
  if (!res.ok || !json.success) {
    const errMsg =
      json.errors?.[0]?.message ||
      `Cloudflare D1 batch query failed with HTTP ${res.status}`;
    throw new Error(errMsg);
  }

  return (json.result ?? []).map((r) => r.results ?? []);
}

export async function d1Batch(statements: D1Statement[]): Promise<void> {
  if (statements.length === 0) return;
  const { url, token } = getD1Endpoint();

  // Execute in chunks to keep request payloads modest
  const CHUNK_SIZE = 25;
  for (let i = 0; i < statements.length; i += CHUNK_SIZE) {
    const slice = statements.slice(i, i + CHUNK_SIZE).map((s) =>
      s.params && s.params.length > 0
        ? { sql: s.sql, params: serializeParams(s.params) }
        : { sql: s.sql },
    );

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ batch: slice }),
      cache: "no-store",
    });

    const json = (await res.json()) as D1ApiResponse<unknown>;
    if (!res.ok || !json.success) {
      const errMsg =
        json.errors?.[0]?.message ||
        `Cloudflare D1 batch failed with HTTP ${res.status}`;
      throw new Error(errMsg);
    }
  }
}
