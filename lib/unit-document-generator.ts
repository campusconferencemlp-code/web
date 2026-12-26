import QRCode from "qrcode";
import {
  shouldUseUnitPoster2,
  type TemplateImageBoxConfig,
  type TemplateTextFieldConfig,
  type UnitConferenceItem,
  type UnitTemplateSettings,
} from "@/data/msf-data";
import {
  buildCanvasFont,
  getUnitQrPayload,
  resolveCertificateLayout,
  resolveFieldSampleOrLiveText,
  resolvePoster2Layout,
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

function slugifySegment(name: string, fallback = "msf-unit"): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || fallback
  );
}

function slugifyUnit(name: string): string {
  return slugifySegment(name, "msf-unit");
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function canvasToPngBytes(
  canvas: HTMLCanvasElement,
): Promise<Uint8Array<ArrayBuffer>> {
  return await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Could not encode PNG image"));
        return;
      }
      blob
        .arrayBuffer()
        .then((buf) => resolve(new Uint8Array(buf)))
        .catch(reject);
    }, "image/png");
  });
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computeCrc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createStoredZipBlob(
  entries: { path: string; data: Uint8Array<ArrayBuffer> }[],
): Blob {
  const encoder = new TextEncoder();
  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  const fileParts: BlobPart[] = [];
  const centralParts: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  let centralSize = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.path);
    const crc = computeCrc32(entry.data);
    const size = entry.data.length;

    const localHeader = new Uint8Array(new ArrayBuffer(30 + nameBytes.length));
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // STORE (no compression)
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    fileParts.push(localHeader, entry.data);

    const centralHeader = new Uint8Array(new ArrayBuffer(46 + nameBytes.length));
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    centralSize += centralHeader.length;
    offset += localHeader.length + size;
  }

  const eocd = new Uint8Array(new ArrayBuffer(22));
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...fileParts, ...centralParts, eocd], {
    type: "application/zip",
  });
}

function initialsFrom(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "msf"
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

async function renderUnitCommitteePosterCanvas(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<HTMLCanvasElement | null> {
  const W = 1200;
  const H = 1500;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const accent = templates?.posterAccentColor || "#056037";
  const usePoster2 = shouldUseUnitPoster2(conference);
  const layout2 = usePoster2
    ? resolvePoster2Layout(templates?.poster2Layout)
    : null;
  const layout = layout2 ?? resolvePosterLayout(templates?.posterLayout);
  const bgSrc = usePoster2
    ? templates?.posterTemplate2Src || templates?.posterTemplateSrc
    : templates?.posterTemplateSrc;

  const vps = conference.committee?.vicePresidents ?? [];
  const jss = conference.committee?.jointSecretaries ?? [];

  const [
    bgTemplate,
    presImg,
    secImg,
    treasImg,
    vp1Img,
    vp2Img,
    vp3Img,
    vp4Img,
    js1Img,
    js2Img,
    js3Img,
    js4Img,
  ] = await Promise.all([
    loadImageSafe(bgSrc),
    loadImageSafe(conference.committee?.president.photoSrc),
    loadImageSafe(conference.committee?.generalSecretary.photoSrc),
    loadImageSafe(conference.committee?.treasurer.photoSrc),
    usePoster2 ? loadImageSafe(vps[0]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(vps[1]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(vps[2]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(vps[3]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(jss[0]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(jss[1]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(jss[2]?.photoSrc) : Promise.resolve(null),
    usePoster2 ? loadImageSafe(jss[3]?.photoSrc) : Promise.resolve(null),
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
    ctx.fillText("msf MALAPPURAM · UNIT COMMITTEE", W / 2, 146);
  }

  const presName = conference.committee?.president.name || conference.president;
  const secName =
    conference.committee?.generalSecretary.name || conference.secretary;
  const treasName =
    conference.committee?.treasurer.name || conference.treasurer || "Treasurer";

  drawPortraitSlot(ctx, W, H, layout.presidentPhoto, presImg, presName, accent);
  drawPortraitSlot(ctx, W, H, layout.secretaryPhoto, secImg, secName, accent);
  drawPortraitSlot(ctx, W, H, layout.treasurerPhoto, treasImg, treasName, accent);

  if (layout2) {
    drawPortraitSlot(ctx, W, H, layout2.vp1Photo, vp1Img, vps[0]?.name || "VP 1", accent);
    drawPortraitSlot(ctx, W, H, layout2.vp2Photo, vp2Img, vps[1]?.name || "VP 2", accent);
    drawPortraitSlot(ctx, W, H, layout2.vp3Photo, vp3Img, vps[2]?.name || "VP 3", accent);
    drawPortraitSlot(ctx, W, H, layout2.vp4Photo, vp4Img, vps[3]?.name || "VP 4", accent);
    drawPortraitSlot(ctx, W, H, layout2.js1Photo, js1Img, jss[0]?.name || "JS 1", accent);
    drawPortraitSlot(ctx, W, H, layout2.js2Photo, js2Img, jss[1]?.name || "JS 2", accent);
    drawPortraitSlot(ctx, W, H, layout2.js3Photo, js3Img, jss[2]?.name || "JS 3", accent);
    drawPortraitSlot(ctx, W, H, layout2.js4Photo, js4Img, jss[3]?.name || "JS 4", accent);
  }

  for (const field of layout.fields) {
    const value = resolveFieldSampleOrLiveText(
      field.id,
      conference,
      templates,
      true,
    );
    drawTextField(ctx, W, H, field, value);
  }

  return canvas;
}

export function downloadDataUrlPng(dataUrl: string, fileName: string): void {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function renderUnitCommitteePosterDataUrl(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<string | null> {
  const canvas = await renderUnitCommitteePosterCanvas(conference, templates);
  if (!canvas) return null;
  return canvas.toDataURL("image/png");
}

export async function downloadUnitCommitteePoster(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<void> {
  const canvas = await renderUnitCommitteePosterCanvas(conference, templates);
  if (!canvas) return;
  triggerPngDownload(
    canvas,
    `${slugifyUnit(conference.unitName)}-committee-poster.png`,
  );
}

async function renderAffiliationCertificateCanvas(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<HTMLCanvasElement | null> {
  const W = 1600;
  const H = 1131;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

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
      "has convened its official Unit Conference and is hereby affiliated to msf Malappuram District Committee.",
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

  return canvas;
}

export async function downloadAffiliationCertificate(
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): Promise<void> {
  const canvas = await renderAffiliationCertificateCanvas(conference, templates);
  if (!canvas) return;
  triggerPngDownload(
    canvas,
    `${slugifyUnit(conference.unitName)}-affiliation-certificate.png`,
  );
}

export async function bulkDownloadUnitAssetsZip(
  conferences: UnitConferenceItem[],
  templates: UnitTemplateSettings | undefined,
  kind: "certificates" | "posters" | "both",
  zipFileName: string,
  onProgress?: (done: number, total: number) => void,
): Promise<void> {
  if (conferences.length === 0) return;

  const entries: { path: string; data: Uint8Array<ArrayBuffer> }[] = [];
  const usedPaths = new Set<string>();
  const total = conferences.length;

  const uniquePath = (folder: string, base: string, suffix: string) => {
    let candidate = `${folder}/${base}-${suffix}.png`;
    let idx = 2;
    while (usedPaths.has(candidate)) {
      candidate = `${folder}/${base}-${idx}-${suffix}.png`;
      idx++;
    }
    usedPaths.add(candidate);
    return candidate;
  };

  for (let i = 0; i < conferences.length; i++) {
    const conf = conferences[i];
    const folder = slugifySegment(conf.constituency || "malappuram", "constituency");
    const unitBase = slugifyUnit(conf.unitName || conf.affiliationCode || `unit-${i + 1}`);

    if (kind === "certificates" || kind === "both") {
      const certCanvas = await renderAffiliationCertificateCanvas(conf, templates);
      if (certCanvas) {
        const bytes = await canvasToPngBytes(certCanvas);
        entries.push({
          path: uniquePath(folder, unitBase, "affiliation-certificate"),
          data: bytes,
        });
      }
    }

    if (kind === "posters" || kind === "both") {
      const posterCanvas = await renderUnitCommitteePosterCanvas(conf, templates);
      if (posterCanvas) {
        const bytes = await canvasToPngBytes(posterCanvas);
        entries.push({
          path: uniquePath(folder, unitBase, "committee-poster"),
          data: bytes,
        });
      }
    }

    onProgress?.(i + 1, total);
  }

  if (entries.length === 0) return;
  const zipBlob = createStoredZipBlob(entries);
  triggerBlobDownload(
    zipBlob,
    zipFileName.endsWith(".zip") ? zipFileName : `${zipFileName}.zip`,
  );
}

import {
  getTemplateFontCss,
  resolveSchedulePosterFieldText,
  resolveSchedulePosterLayout,
} from "@/lib/unit-template-defaults";

export interface SchedulePosterInput {
  unitName: string;
  unitNameMl?: string;
  date: string;
  time?: string;
  venue: string;
  panchayath?: string;
  constituency?: string;
}

export async function renderSchedulePosterDataUrl(
  input: SchedulePosterInput,
  templates?: UnitTemplateSettings,
): Promise<string | null> {
  const layout = resolveSchedulePosterLayout(templates?.schedulePosterLayout);
  const templateSrc = templates?.schedulePosterTemplateSrc?.trim();

  let width = 1200;
  let height = 1500;
  let bgImg: HTMLImageElement | null = null;

  if (templateSrc) {
    bgImg = await new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = templateSrc;
    });
    if (bgImg && bgImg.naturalWidth > 0 && bgImg.naturalHeight > 0) {
      width = bgImg.naturalWidth;
      height = bgImg.naturalHeight;
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  if (bgImg) {
    ctx.drawImage(bgImg, 0, 0, width, height);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, "#056037");
    grad.addColorStop(1, "#022c19");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const scale = width / 1200;
  for (const field of layout.fields) {
    if (!field.visible) continue;
    const text = resolveSchedulePosterFieldText(field.id, input).trim();
    if (!text) continue;
    ctx.save();
    const weight = field.fontFamily === "vaaka" ? "400" : field.fontWeight || "700";
    const pxSize = Math.round((field.fontSize || 32) * scale);
    ctx.font = `${weight} ${pxSize}px ${getTemplateFontCss(field.fontFamily)}`;
    ctx.fillStyle = field.color || "#ffffff";
    ctx.textAlign = field.align || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, (field.x / 100) * width, (field.y / 100) * height, width * 0.86);
    ctx.restore();
  }

  return canvas.toDataURL("image/png");
}

export async function downloadSchedulePosterPng(
  input: SchedulePosterInput,
  templates?: UnitTemplateSettings,
): Promise<void> {
  const url = await renderSchedulePosterDataUrl(input, templates);
  if (!url) return;
  const a = document.createElement("a");
  a.href = url;
  const safeName = (input.unitName || "unit-conference")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  a.download = `${safeName || "unit-conference"}-schedule-poster.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
