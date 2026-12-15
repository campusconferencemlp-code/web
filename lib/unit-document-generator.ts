import type {
  UnitConferenceItem,
  UnitTemplateSettings,
} from "@/data/msf-data";

async function loadImageSafe(src?: string): Promise<HTMLImageElement | null> {
  if (!src) return null;
  try {
    let resolvedSrc = src;
    let revokeUrl: string | null = null;

    if (!src.startsWith("data:")) {
      const res = await fetch(src, { mode: "cors" });
      if (!res.ok) return null;
      const blob = await res.blob();
      resolvedSrc = URL.createObjectURL(blob);
      revokeUrl = resolvedSrc;
    }

    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        if (revokeUrl) URL.revokeObjectURL(revokeUrl);
        resolve(img);
      };
      img.onerror = () => {
        if (revokeUrl) URL.revokeObjectURL(revokeUrl);
        resolve(null);
      };
      img.src = resolvedSrc;
    });
  } catch {
    return null;
  }
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
) {
  const scale = Math.max(dw / img.width, dh / img.height);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (img.width - sw) / 2;
  const sy = (img.height - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wrapCenteredLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const candidate = line ? `${line} ${w}` : w;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function triggerPngDownload(canvas: HTMLCanvasElement, filename: string) {
  const url = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function slugifyUnit(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "msf-unit"
  );
}

function initialsFrom(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "MSF"
  );
}

export async function downloadUnitCommitteePoster(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<void> {
  const W = 1200;
  const H = 1500;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const accent = templates?.posterAccentColor || "#056037";
  const [bgTemplate, presImg, secImg, treasImg] = await Promise.all([
    loadImageSafe(templates?.posterTemplateSrc),
    loadImageSafe(conference.committee?.president.photoSrc),
    loadImageSafe(conference.committee?.generalSecretary.photoSrc),
    loadImageSafe(conference.committee?.treasurer.photoSrc),
  ]);

  if (bgTemplate) {
    drawCoverImage(ctx, bgTemplate, 0, 0, W, H);
    ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
    ctx.fillRect(0, 0, W, H);
  } else {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.55, "#f8fafc");
    grad.addColorStop(1, "#ecfdf5");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, W, 22);
    ctx.fillStyle = "#f5cf00";
    ctx.fillRect(0, 22, W, 8);
  }

  // Main semi-translucent glass editorial sheet over template
  drawRoundedRect(ctx, 56, 72, W - 112, H - 144, 34);
  ctx.fillStyle = bgTemplate
    ? "rgba(255, 255, 255, 0.92)"
    : "rgba(255, 255, 255, 0.96)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = accent;
  ctx.stroke();

  // Header Badge
  drawRoundedRect(ctx, W / 2 - 230, 118, 460, 44, 22);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("MSF MALAPPURAM · UNIT COMMITTEE", W / 2, 146);

  // Unit Title
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 50px sans-serif";
  const titleLines = wrapCenteredLines(
    ctx,
    conference.unitName.toUpperCase(),
    W - 200,
  ).slice(0, 2);
  titleLines.forEach((line, i) => {
    ctx.fillText(line, W / 2, 228 + i * 58);
  });

  // Location & Ward line
  const placeParts = [
    conference.wardNo ? `Ward ${conference.wardNo}` : null,
    conference.panchayath,
    `${conference.constituency} Constituency`,
  ]
    .filter(Boolean)
    .join(" · ");
  ctx.fillStyle = "#475467";
  ctx.font = "600 24px sans-serif";
  ctx.fillText(placeParts, W / 2, 228 + titleLines.length * 58 + 10);

  // Divider
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(120, 390, W - 240, 2);

  // Executive Trio Cards (President, General Secretary, Treasurer)
  const pres = conference.committee?.president ?? {
    name: conference.president,
  };
  const sec = conference.committee?.generalSecretary ?? {
    name: conference.secretary,
  };
  const treas = conference.committee?.treasurer ?? {
    name: conference.treasurer || "Treasurer",
  };

  const trio = [
    { role: "PRESIDENT", data: pres, img: presImg },
    { role: "GENERAL SECRETARY", data: sec, img: secImg },
    { role: "TREASURER", data: treas, img: treasImg },
  ];

  const cardW = 310;
  const gap = 36;
  const startX = (W - (cardW * 3 + gap * 2)) / 2;
  const cardY = 432;
  const cardH = 470;

  for (let i = 0; i < trio.length; i++) {
    const item = trio[i];
    const x = startX + i * (cardW + gap);

    drawRoundedRect(ctx, x, cardY, cardW, cardH, 24);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    // Photo frame
    const imgSize = 216;
    const imgX = x + (cardW - imgSize) / 2;
    const imgY = cardY + 26;
    ctx.save();
    drawRoundedRect(ctx, imgX, imgY, imgSize, imgSize + 18, 18);
    ctx.clip();
    if (item.img) {
      drawCoverImage(ctx, item.img, imgX, imgY, imgSize, imgSize + 18);
    } else {
      ctx.fillStyle = accent;
      ctx.fillRect(imgX, imgY, imgSize, imgSize + 18);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 56px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(initialsFrom(item.data.name), x + cardW / 2, imgY + 130);
    }
    ctx.restore();

    // Role Pill
    drawRoundedRect(ctx, x + 28, cardY + 280, cardW - 56, 34, 17);
    ctx.fillStyle = "#f5cf00";
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(item.role, x + cardW / 2, cardY + 302);

    // Name
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 22px sans-serif";
    const nameLines = wrapCenteredLines(ctx, item.data.name, cardW - 32).slice(
      0,
      2,
    );
    nameLines.forEach((l, li) => {
      ctx.fillText(l, x + cardW / 2, cardY + 350 + li * 28);
    });

    // Phone + Blood
    ctx.fillStyle = "#475467";
    ctx.font = "600 16px monospace";
    const subParts = [
      item.data.phone || "",
      item.data.bloodGroup ? `Blood: ${item.data.bloodGroup}` : "",
    ]
      .filter(Boolean)
      .join(" · ");
    if (subParts) {
      ctx.fillText(subParts, x + cardW / 2, cardY + 432);
    }
  }

  // Secondary Office Bearers (Vice Presidents & Joint Secretaries)
  const vps = conference.committee?.vicePresidents ?? [];
  const jss = conference.committee?.jointSecretaries ?? [];
  const colY = 945;

  const renderRosterColumn = (
    title: string,
    members: Array<{ name: string; phone?: string; bloodGroup?: string }>,
    bx: number,
    bw: number,
  ) => {
    drawRoundedRect(ctx, bx, colY, bw, 360, 22);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = accent;
    ctx.font = "800 18px sans-serif";
    ctx.fillText(title, bx + 26, colY + 42);

    if (members.length === 0) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "500 16px sans-serif";
      ctx.fillText("No additional members listed", bx + 26, colY + 84);
      return;
    }

    members.slice(0, 6).forEach((m, idx) => {
      const ry = colY + 86 + idx * 42;
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 18px sans-serif";
      ctx.fillText(`${idx + 1}. ${m.name}`, bx + 26, ry);
      const extra = [m.phone, m.bloodGroup].filter(Boolean).join(" · ");
      if (extra) {
        ctx.fillStyle = "#64748b";
        ctx.font = "500 14px monospace";
        ctx.fillText(extra, bx + 26, ry + 18);
      }
    });
  };

  renderRosterColumn("VICE PRESIDENTS", vps, 100, 480);
  renderRosterColumn("JOINT SECRETARIES", jss, W - 580, 480);

  // Footer
  ctx.fillStyle = "#0f172a";
  ctx.font = "700 16px monospace";
  ctx.textAlign = "left";
  ctx.fillText(
    `AFFILIATION ID: ${conference.affiliationCode || conference.id.toUpperCase()}`,
    100,
    H - 104,
  );
  ctx.textAlign = "right";
  ctx.fillStyle = accent;
  ctx.fillText(
    `MSF MALAPPURAM · ${conference.date.toUpperCase()}`,
    W - 100,
    H - 104,
  );

  triggerPngDownload(
    canvas,
    `${slugifyUnit(conference.unitName)}-committee-poster.png`,
  );
}

export async function downloadAffiliationCertificate(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<void> {
  const W = 1600;
  const H = 1131;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const accent = templates?.certificateAccentColor || "#056037";
  const bgTemplate = await loadImageSafe(templates?.certificateTemplateSrc);

  if (bgTemplate) {
    drawCoverImage(ctx, bgTemplate, 0, 0, W, H);
    drawRoundedRect(ctx, 90, 90, W - 180, H - 180, 28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fill();
  } else {
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, W, H);

    // Ornate double emerald & gold borders
    ctx.lineWidth = 14;
    ctx.strokeStyle = accent;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.lineWidth = 4;
    ctx.strokeStyle = "#f5cf00";
    ctx.strokeRect(58, 58, W - 116, H - 116);
  }

  ctx.textAlign = "center";

  // Top Header
  ctx.fillStyle = accent;
  ctx.font = "800 22px monospace";
  ctx.fillText(
    "MUSLIM STUDENTS FEDERATION · MALAPPURAM DISTRICT COMMITTEE",
    W / 2,
    158,
  );

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 54px sans-serif";
  ctx.fillText("CERTIFICATE OF UNIT AFFILIATION", W / 2, 232);

  // Gold bar underline
  ctx.fillStyle = "#f5cf00";
  ctx.fillRect(W / 2 - 140, 254, 280, 6);

  // Reference & Date pill
  ctx.fillStyle = "#475467";
  ctx.font = "700 18px monospace";
  ctx.fillText(
    `Affiliation Code: ${conference.affiliationCode || conference.id.toUpperCase()}   |   Issued: ${conference.date}`,
    W / 2,
    310,
  );

  // Body Text
  ctx.fillStyle = "#334155";
  ctx.font = "500 26px sans-serif";
  ctx.fillText("This is to certify that the student unit", W / 2, 392);

  ctx.fillStyle = accent;
  ctx.font = "800 46px sans-serif";
  const unitLines = wrapCenteredLines(
    ctx,
    conference.unitName.toUpperCase(),
    W - 320,
  ).slice(0, 2);
  unitLines.forEach((l, i) => {
    ctx.fillText(l, W / 2, 464 + i * 56);
  });

  const locY = 464 + unitLines.length * 56 + 16;
  const unitPlace = [
    conference.wardNo ? `Ward No. ${conference.wardNo}` : null,
    conference.panchayath || null,
    `${conference.constituency} Constituency`,
  ]
    .filter(Boolean)
    .join(", ");

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 26px sans-serif";
  ctx.fillText(unitPlace, W / 2, locY);

  ctx.fillStyle = "#334155";
  ctx.font = "500 23px sans-serif";
  ctx.fillText(
    "has convened its official Unit Conference and is hereby affiliated to",
    W / 2,
    locY + 58,
  );
  ctx.fillText(
    "MSF Malappuram District Committee for the 2026–2027 organizational term.",
    W / 2,
    locY + 94,
  );

  // Key Elected Bearers Row
  const boxY = 700;
  const bearers = [
    {
      role: "President",
      name: conference.committee?.president.name || conference.president,
      phone: conference.committee?.president.phone || "",
    },
    {
      role: "General Secretary",
      name: conference.committee?.generalSecretary.name || conference.secretary,
      phone: conference.committee?.generalSecretary.phone || "",
    },
    {
      role: "Treasurer",
      name:
        conference.committee?.treasurer.name ||
        conference.treasurer ||
        "Elected Treasurer",
      phone: conference.committee?.treasurer.phone || "",
    },
  ];

  const bW = 400;
  const bGap = 40;
  const bStart = (W - (bW * 3 + bGap * 2)) / 2;

  bearers.forEach((b, i) => {
    const bx = bStart + i * (bW + bGap);
    drawRoundedRect(ctx, bx, boxY, bW, 118, 16);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cbd5e1";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = accent;
    ctx.font = "800 14px monospace";
    ctx.fillText(b.role.toUpperCase(), bx + bW / 2, boxY + 34);

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 22px sans-serif";
    ctx.fillText(b.name, bx + bW / 2, boxY + 70);

    if (b.phone) {
      ctx.fillStyle = "#64748b";
      ctx.font = "600 14px monospace";
      ctx.fillText(b.phone, bx + bW / 2, boxY + 98);
    }
  });

  // Signatures & Seal
  const sigY = 960;
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 2;

  // Left signature
  ctx.beginPath();
  ctx.moveTo(220, sigY);
  ctx.lineTo(520, sigY);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#0f172a";
  ctx.font = "700 18px sans-serif";
  ctx.fillText(
    templates?.districtPresidentName || "District President",
    370,
    sigY + 30,
  );
  ctx.fillStyle = "#64748b";
  ctx.font = "600 13px monospace";
  ctx.fillText("MSF MALAPPURAM DISTRICT COMMITTEE", 370, sigY + 52);

  // Center seal badge
  ctx.beginPath();
  ctx.arc(W / 2, sigY - 12, 54, 0, Math.PI * 2);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.font = "800 13px monospace";
  ctx.fillText("OFFICIAL", W / 2, sigY - 18);
  ctx.fillText("SEAL", W / 2, sigY);
  ctx.font = "700 10px monospace";
  ctx.fillText("MSF MLP", W / 2, sigY + 18);

  // Right signature
  ctx.beginPath();
  ctx.moveTo(W - 520, sigY);
  ctx.lineTo(W - 220, sigY);
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#0f172a";
  ctx.font = "700 18px sans-serif";
  ctx.fillText(
    templates?.districtSecretaryName || "District General Secretary",
    W - 370,
    sigY + 30,
  );
  ctx.fillStyle = "#64748b";
  ctx.font = "600 13px monospace";
  ctx.fillText("MSF MALAPPURAM DISTRICT COMMITTEE", W - 370, sigY + 52);

  triggerPngDownload(
    canvas,
    `${slugifyUnit(conference.unitName)}-affiliation-certificate.png`,
  );
}
