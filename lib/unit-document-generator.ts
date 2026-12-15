import QRCode from "qrcode";
import type {
  TemplateImageBoxConfig,
  TemplateTextFieldConfig,
  UnitConferenceItem,
  UnitTemplateSettings,
} from "@/data/msf-data";
import {
  buildCanvasFont,
  getUnitQrPayload,
  resolveCertificateLayout,
  resolveFieldSampleOrLiveText,
  resolvePosterLayout,
} from "@/lib/unit-template-defaults";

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

async function generateQrImage(payload: string): Promise<HTMLImageElement | null> {
  try {
    const dataUrl = await QRCode.toDataURL(payload, {
      width: 440,
      margin: 1,
      errorCorrectionLevel: "M",
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    });
    return loadImageSafe(dataUrl);
  } catch {
    return null;
  }
}

async function ensureFontsLoaded(fields: TemplateTextFieldConfig[]): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) return;
  try {
    await document.fonts.ready;
    await Promise.all(
      fields.map((f) =>
        document.fonts
          .load(buildCanvasFont(f.fontWeight, 32, f.fontFamily))
          .catch(() => []),
      ),
    );
  } catch {
    // Fallback gracefully if FontFaceSet check fails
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
  const clampedR = Math.min(Math.max(0, r), Math.min(w, h) / 2);
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, clampedR);
}

function wrapLinesForWidth(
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

function drawTextField(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  field: TemplateTextFieldConfig,
  text: string,
) {
  if (!field.visible || !text.trim()) return;
  const px = (field.x / 100) * W;
  const py = (field.y / 100) * H;
  const maxWidth =
    field.align === "center"
      ? Math.max(240, W * 0.84)
      : field.align === "left"
        ? Math.max(200, W - px - 48)
        : Math.max(200, px - 48);

  ctx.save();
  ctx.fillStyle = field.color || "#0f172a";
  ctx.font = buildCanvasFont(field.fontWeight, field.fontSize, field.fontFamily);
  ctx.textAlign = field.align;
  ctx.textBaseline = "middle";

  const lines: string[] = [];
  for (const rawLine of text.split("\n")) {
    const wrapped = wrapLinesForWidth(ctx, rawLine, maxWidth);
    if (wrapped.length === 0) continue;
    lines.push(...wrapped);
  }
  const lineH = field.fontSize * (field.lineHeight ?? 1.25);
  const offsetTop = ((lines.length - 1) * lineH) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, px, py - offsetTop + idx * lineH);
  });
  ctx.restore();
}

function drawPortraitSlot(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  box: TemplateImageBoxConfig,
  img: HTMLImageElement | null,
  fallbackName: string,
  accentColor: string,
) {
  if (box.visible === false) return;
  const bx = (box.x / 100) * W;
  const by = (box.y / 100) * H;
  const bw = (box.w / 100) * W;
  const bh = (box.h / 100) * H;

  ctx.save();
  drawRoundedRect(ctx, bx, by, bw, bh, box.radius);
  ctx.clip();
  if (img) {
    drawCoverImage(ctx, img, bx, by, bw, bh);
  } else {
    ctx.fillStyle = accentColor;
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.max(28, Math.round(bw * 0.28))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initialsFrom(fallbackName), bx + bw / 2, by + bh / 2);
  }
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, bx, by, bw, bh, box.radius);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.stroke();
  ctx.restore();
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
  const layout = resolvePosterLayout(templates?.posterLayout);

  const [bgTemplate, presImg, secImg, treasImg] = await Promise.all([
    loadImageSafe(templates?.posterTemplateSrc),
    loadImageSafe(conference.committee?.president.photoSrc),
    loadImageSafe(conference.committee?.generalSecretary.photoSrc),
    loadImageSafe(conference.committee?.treasurer.photoSrc),
    ensureFontsLoaded(layout.fields),
  ]);

  if (bgTemplate) {
    drawCoverImage(ctx, bgTemplate, 0, 0, W, H);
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

    drawRoundedRect(ctx, 56, 72, W - 112, H - 144, 34);
    ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = accent;
    ctx.stroke();

    drawRoundedRect(ctx, W / 2 - 230, 118, 460, 44, 22);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 18px "Anek Malayalam", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("MSF MALAPPURAM · UNIT COMMITTEE", W / 2, 146);
  }

  const presName = conference.committee?.president.name || conference.president;
  const secName =
    conference.committee?.generalSecretary.name || conference.secretary;
  const treasName =
    conference.committee?.treasurer.name || conference.treasurer || "Treasurer";

  drawPortraitSlot(ctx, W, H, layout.presidentPhoto, presImg, presName, accent);
  drawPortraitSlot(ctx, W, H, layout.secretaryPhoto, secImg, secName, accent);
  drawPortraitSlot(ctx, W, H, layout.treasurerPhoto, treasImg, treasName, accent);

  for (const field of layout.fields) {
    const value = resolveFieldSampleOrLiveText(field.id, conference, templates);
    drawTextField(ctx, W, H, field, value);
  }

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
  const layout = resolveCertificateLayout(templates?.certificateLayout);
  const qrPayload = getUnitQrPayload(conference);

  const [bgTemplate, qrImg] = await Promise.all([
    loadImageSafe(templates?.certificateTemplateSrc),
    generateQrImage(qrPayload),
    ensureFontsLoaded(layout.fields),
  ]);

  if (bgTemplate) {
    drawCoverImage(ctx, bgTemplate, 0, 0, W, H);
  } else {
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, W, H);

    ctx.lineWidth = 14;
    ctx.strokeStyle = accent;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.lineWidth = 4;
    ctx.strokeStyle = "#f5cf00";
    ctx.strokeRect(58, 58, W - 116, H - 116);

    ctx.textAlign = "center";
    ctx.fillStyle = accent;
    ctx.font = '800 22px "JetBrains Mono Variable", monospace';
    ctx.fillText(
      "MUSLIM STUDENTS FEDERATION · MALAPPURAM DISTRICT COMMITTEE",
      W / 2,
      148,
    );

    ctx.fillStyle = "#0f172a";
    ctx.font = '800 50px "Anek Malayalam", sans-serif';
    ctx.fillText("CERTIFICATE OF UNIT AFFILIATION", W / 2, 222);

    ctx.fillStyle = "#f5cf00";
    ctx.fillRect(W / 2 - 140, 246, 280, 6);

    ctx.fillStyle = "#334155";
    ctx.font = '500 24px "Anek Malayalam", sans-serif';
    ctx.fillText("This is to certify that the student unit", W / 2, 370);
    ctx.fillText(
      "has convened its official Unit Conference and is hereby affiliated to MSF Malappuram District Committee.",
      W / 2,
      630,
    );
  }

  for (const field of layout.fields) {
    const value = resolveFieldSampleOrLiveText(field.id, conference, templates);
    drawTextField(ctx, W, H, field, value);
  }

  // Unique Unit QR Code placed on certificate at configured box & radius
  if (layout.qrBox.visible !== false && qrImg) {
    const qx = (layout.qrBox.x / 100) * W;
    const qy = (layout.qrBox.y / 100) * H;
    const qw = (layout.qrBox.w / 100) * W;
    const qh = (layout.qrBox.h / 100) * H;

    ctx.save();
    drawRoundedRect(ctx, qx, qy, qw, qh, layout.qrBox.radius);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.clip();

    const pad = Math.max(6, Math.round(Math.min(qw, qh) * 0.06));
    ctx.drawImage(qrImg, qx + pad, qy + pad, qw - pad * 2, qh - pad * 2);
    ctx.restore();

    ctx.save();
    drawRoundedRect(ctx, qx, qy, qw, qh, layout.qrBox.radius);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cbd5e1";
    ctx.stroke();
    ctx.restore();
  }

  triggerPngDownload(
    canvas,
    `${slugifyUnit(conference.unitName)}-affiliation-certificate.png`,
  );
}
