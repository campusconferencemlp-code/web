import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

let r2ClientSingleton: S3Client | null = null;

export function isR2Configured(): boolean {
  return Boolean(
    process.env.R2_ENDPOINT?.trim() &&
      process.env.R2_BUCKET?.trim() &&
      process.env.R2_ACCESS_KEY_ID?.trim() &&
      process.env.R2_SECRET_ACCESS_KEY?.trim(),
  );
}

function getR2Client(): { client: S3Client; bucket: string } {
  const endpoint = process.env.R2_ENDPOINT?.trim();
  const bucket = process.env.R2_BUCKET?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();

  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    throw new Error("Cloudflare R2 environment variables are not configured.");
  }

  if (!r2ClientSingleton) {
    r2ClientSingleton = new S3Client({
      region: "auto",
      endpoint,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  return { client: r2ClientSingleton, bucket };
}

export async function uploadToR2(
  key: string,
  body: Uint8Array | Buffer,
  contentType: string,
): Promise<string> {
  const { client, bucket } = getR2Client();

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  const publicBase = (process.env.R2_PUBLIC_BASE_URL || "/api/media")
    .trim()
    .replace(/\/+$/, "");

  return `${publicBase}/${key}`;
}

export async function getFromR2(key: string): Promise<{
  body: Uint8Array;
  contentType: string;
  etag?: string;
} | null> {
  const { client, bucket } = getR2Client();

  try {
    const res = await client.send(
      new GetObjectCommand({
        Bucket: bucket,
        Key: key,
      }),
    );

    if (!res.Body) return null;
    const body = await res.Body.transformToByteArray();
    return {
      body,
      contentType: res.ContentType || "application/octet-stream",
      etag: res.ETag,
    };
  } catch (err) {
    const code = (err as { name?: string; $metadata?: { httpStatusCode?: number } })
      ?.name;
    const status = (err as { $metadata?: { httpStatusCode?: number } })
      ?.$metadata?.httpStatusCode;
    if (code === "NoSuchKey" || status === 404) {
      return null;
    }
    throw err;
  }
}
