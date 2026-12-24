import type {
  CertificateLayoutConfig,
  PosterLayoutConfig,
  TemplateFontKey,
  TemplateTextFieldConfig,
  UnitConferenceItem,
  UnitTemplateSettings,
} from "@/data/msf-data";

export const TEMPLATE_FONT_OPTIONS: Array<{
  key: TemplateFontKey;
  label: string;
  cssFamily: string;
  weights: Array<{ value: TemplateTextFieldConfig["fontWeight"]; label: string }>;
}> = [
  {
    key: "anek-malayalam",
    label: "Anek Malayalam",
    cssFamily: '"Anek Malayalam", sans-serif',
    weights: [
      { value: "300", label: "Light (300)" },
      { value: "400", label: "Regular (400)" },
      { value: "500", label: "Medium (500)" },
      { value: "600", label: "SemiBold (600)" },
      { value: "700", label: "Bold (700)" },
      { value: "800", label: "ExtraBold (800)" },
    ],
  },
  {
    key: "gilroy",
    label: "Gilroy",
    cssFamily: '"Gilroy", "Product Sans", sans-serif',
    weights: [
      { value: "400", label: "Regular (400)" },
      { value: "500", label: "Medium (500)" },
      { value: "600", label: "SemiBold (600)" },
      { value: "700", label: "Bold (700)" },
      { value: "800", label: "ExtraBold (800)" },
    ],
  },
  {
    key: "vaaka",
    label: "TA-Vaaka (Malayalam Display)",
    cssFamily: '"TA-Vaaka", "Anek Malayalam", sans-serif',
    weights: [{ value: "400", label: "Regular (400)" }],
  },
  {
    key: "mono",
    label: "JetBrains Mono",
    cssFamily: '"JetBrains Mono Variable", ui-monospace, monospace',
    weights: [
      { value: "400", label: "Regular (400)" },
      { value: "600", label: "SemiBold (600)" },
      { value: "700", label: "Bold (700)" },
      { value: "800", label: "ExtraBold (800)" },
    ],
  },
  {
    key: "sans",
    label: "Clean Sans",
    cssFamily: "system-ui, -apple-system, sans-serif",
    weights: [
      { value: "400", label: "Regular (400)" },
      { value: "600", label: "SemiBold (600)" },
      { value: "700", label: "Bold (700)" },
      { value: "800", label: "ExtraBold (800)" },
    ],
  },
];

export function getTemplateFontCss(key: TemplateFontKey): string {
  return (
    TEMPLATE_FONT_OPTIONS.find((f) => f.key === key)?.cssFamily ||
    '"Anek Malayalam", sans-serif'
  );
}

export function buildCanvasFont(
  weight: string,
  sizePx: number,
  fontKey: TemplateFontKey,
): string {
  const family =
    fontKey === "anek-malayalam"
      ? '"Anek Malayalam", sans-serif'
      : fontKey === "gilroy"
        ? '"Gilroy", "Product Sans", sans-serif'
        : fontKey === "vaaka"
          ? '"TA-Vaaka", "Anek Malayalam", sans-serif'
          : fontKey === "mono"
            ? '"JetBrains Mono Variable", monospace'
            : "sans-serif";
  const resolvedWeight = fontKey === "vaaka" ? "400" : weight;
  return `${resolvedWeight} ${Math.round(sizePx)}px ${family}`;
}

export const DEFAULT_POSTER_LAYOUT: PosterLayoutConfig = {
  presidentPhoto: { x: 10, y: 31, w: 22, h: 20, radius: 18, visible: true },
  secretaryPhoto: { x: 39, y: 31, w: 22, h: 20, radius: 18, visible: true },
  treasurerPhoto: { x: 68, y: 31, w: 22, h: 20, radius: 18, visible: true },
  fields: [
    {
      id: "unitName",
      label: "Unit Name",
      x: 50,
      y: 16,
      fontSize: 48,
      fontFamily: "anek-malayalam",
      fontWeight: "800",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "location",
      label: "Ward · Panchayath · Constituency",
      x: 50,
      y: 22,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "600",
      color: "#475467",
      align: "center",
      visible: true,
    },
    {
      id: "presidentName",
      label: "President Name",
      x: 21,
      y: 55,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "presidentPhone",
      label: "President Phone",
      x: 21,
      y: 58.5,
      fontSize: 15,
      fontFamily: "mono",
      fontWeight: "600",
      color: "#475467",
      align: "center",
      visible: true,
    },
    {
      id: "secretaryName",
      label: "General Secretary Name",
      x: 50,
      y: 55,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "secretaryPhone",
      label: "General Secretary Phone",
      x: 50,
      y: 58.5,
      fontSize: 15,
      fontFamily: "mono",
      fontWeight: "600",
      color: "#475467",
      align: "center",
      visible: true,
    },
    {
      id: "treasurerName",
      label: "Treasurer Name",
      x: 79,
      y: 55,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "treasurerPhone",
      label: "Treasurer Phone",
      x: 79,
      y: 58.5,
      fontSize: 15,
      fontFamily: "mono",
      fontWeight: "600",
      color: "#475467",
      align: "center",
      visible: true,
    },
    {
      id: "vicePresidents",
      label: "Vice Presidents Names",
      x: 10,
      y: 72,
      fontSize: 20,
      lineHeight: 1.45,
      fontFamily: "anek-malayalam",
      fontWeight: "600",
      color: "#1e293b",
      align: "left",
      visible: true,
    },
    {
      id: "jointSecretaries",
      label: "Joint Secretaries Names",
      x: 54,
      y: 72,
      fontSize: 20,
      lineHeight: 1.45,
      fontFamily: "anek-malayalam",
      fontWeight: "600",
      color: "#1e293b",
      align: "left",
      visible: true,
    },
    {
      id: "affiliationCode",
      label: "Affiliation ID & Date",
      x: 50,
      y: 92,
      fontSize: 15,
      fontFamily: "mono",
      fontWeight: "700",
      color: "#056037",
      align: "center",
      visible: true,
    },
  ],
};

export const DEFAULT_CERTIFICATE_LAYOUT: CertificateLayoutConfig = {
  qrBox: { x: 82, y: 72, w: 11, h: 15.5, radius: 14, visible: true },
  fields: [
    {
      id: "affiliationCode",
      label: "Affiliation Code",
      x: 50,
      y: 28,
      fontSize: 18,
      fontFamily: "mono",
      fontWeight: "700",
      color: "#475467",
      align: "center",
      visible: true,
    },
    {
      id: "unitName",
      label: "Unit Name",
      x: 50,
      y: 42,
      fontSize: 44,
      fontFamily: "anek-malayalam",
      fontWeight: "800",
      color: "#056037",
      align: "center",
      visible: true,
    },
    {
      id: "location",
      label: "Ward · Panchayath · Constituency",
      x: 50,
      y: 49,
      fontSize: 24,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "presidentName",
      label: "Unit President",
      x: 24,
      y: 67,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "secretaryName",
      label: "Unit General Secretary",
      x: 50,
      y: 67,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "treasurerName",
      label: "Unit Treasurer",
      x: 76,
      y: 67,
      fontSize: 22,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "districtPresidentName",
      label: "District President Signatory",
      x: 23,
      y: 86,
      fontSize: 18,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "districtSecretaryName",
      label: "District General Secretary Signatory",
      x: 52,
      y: 86,
      fontSize: 18,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#0f172a",
      align: "center",
      visible: true,
    },
    {
      id: "date",
      label: "Issue Date",
      x: 50,
      y: 93,
      fontSize: 15,
      fontFamily: "mono",
      fontWeight: "600",
      color: "#475467",
      align: "center",
      visible: true,
    },
  ],
};

export function resolvePosterLayout(
  layout?: PosterLayoutConfig,
): PosterLayoutConfig {
  if (!layout) return structuredClone(DEFAULT_POSTER_LAYOUT);
  const existingMap = new Map(layout.fields.map((f) => [f.id, f]));
  return {
    presidentPhoto: {
      ...DEFAULT_POSTER_LAYOUT.presidentPhoto,
      ...layout.presidentPhoto,
    },
    secretaryPhoto: {
      ...DEFAULT_POSTER_LAYOUT.secretaryPhoto,
      ...layout.secretaryPhoto,
    },
    treasurerPhoto: {
      ...DEFAULT_POSTER_LAYOUT.treasurerPhoto,
      ...layout.treasurerPhoto,
    },
    fields: DEFAULT_POSTER_LAYOUT.fields.map(
      (def) => existingMap.get(def.id) ?? { ...def },
    ),
  };
}

export function resolveCertificateLayout(
  layout?: CertificateLayoutConfig,
): CertificateLayoutConfig {
  if (!layout) return structuredClone(DEFAULT_CERTIFICATE_LAYOUT);
  const existingMap = new Map(layout.fields.map((f) => [f.id, f]));
  return {
    qrBox: { ...DEFAULT_CERTIFICATE_LAYOUT.qrBox, ...layout.qrBox },
    fields: DEFAULT_CERTIFICATE_LAYOUT.fields.map(
      (def) => existingMap.get(def.id) ?? { ...def },
    ),
  };
}

export function getUnitQrPayload(conference: UnitConferenceItem): string {
  const code = conference.affiliationCode || conference.id.toUpperCase();
  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "https://msfmalappuram.org";
  return `${origin}/units?verify=${encodeURIComponent(code)}`;
}

export function resolveFieldSampleOrLiveText(
  fieldId: string,
  conference: UnitConferenceItem,
  templates?: UnitTemplateSettings,
): string {
  const pres = conference.committee?.president ?? {
    name: conference.president,
    phone: "",
  };
  const sec = conference.committee?.generalSecretary ?? {
    name: conference.secretary,
    phone: "",
  };
  const treas = conference.committee?.treasurer ?? {
    name: conference.treasurer || "Treasurer",
    phone: "",
  };
  const locParts = [
    conference.wardNo ? `Ward ${conference.wardNo}` : null,
    conference.panchayath || null,
    `${conference.constituency} Constituency`,
  ]
    .filter(Boolean)
    .join(" · ");

  switch (fieldId) {
    case "unitName":
      return conference.unitName;
    case "location":
      return locParts;
    case "presidentName":
      return pres.name;
    case "presidentPhone":
      return pres.phone || "";
    case "secretaryName":
      return sec.name;
    case "secretaryPhone":
      return sec.phone || "";
    case "treasurerName":
      return treas.name;
    case "treasurerPhone":
      return treas.phone || "";
    case "vicePresidents": {
      const list = conference.committee?.vicePresidents ?? [];
      return list
        .map((m) => m.name.trim())
        .filter(Boolean)
        .join("\n");
    }
    case "jointSecretaries": {
      const list = conference.committee?.jointSecretaries ?? [];
      return list
        .map((m) => m.name.trim())
        .filter(Boolean)
        .join("\n");
    }
    case "affiliationCode":
      return `${conference.affiliationCode || conference.id.toUpperCase()} · ${conference.date}`;
    case "districtPresidentName":
      return templates?.districtPresidentName || "District President";
    case "districtSecretaryName":
      return templates?.districtSecretaryName || "District General Secretary";
    case "date":
      return `Issued: ${conference.date}`;
    default:
      return "";
  }
}

export const SAMPLE_PREVIEW_CONFERENCE: UnitConferenceItem = {
  id: "uc-sample-preview",
  unitName: "Nirapp Unit",
  wardNo: "22",
  constituency: "Kottakkal",
  panchayath: "Valanchery",
  zone: "Central",
  wing: "College",
  date: "15 Dec 2026",
  delegates: 120,
  president: "Mohammed Ajnas K P",
  secretary: "Aslam P",
  treasurer: "Rashid K",
  photoSrc: "/images/unit-conference.jpg",
  photoAlt: "Sample unit conference preview",
  affiliationCode: "MSF-MLP-2026-1166",
  committee: {
    president: { name: "Mohammed Ajnas K P", phone: "9745532211" },
    generalSecretary: { name: "Aslam P", phone: "8589800545" },
    treasurer: { name: "Rashid K", phone: "9946215343" },
    vicePresidents: [{ name: "Salman" }, { name: "Munsif" }, { name: "Fasal" }],
    jointSecretaries: [{ name: "Shakeer" }, { name: "Anfas" }, { name: "Hazoom" }],
  },
};

import type { SchedulePosterLayoutConfig } from "@/data/msf-data";

export const DEFAULT_SCHEDULE_POSTER_LAYOUT: SchedulePosterLayoutConfig = {
  fields: [
    {
      id: "unitName",
      label: "Unit Name",
      x: 50,
      y: 38,
      fontSize: 52,
      lineHeight: 1.2,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#ffffff",
      align: "center",
      visible: true,
    },
    {
      id: "panchayath",
      label: "Municipality / Panchayath",
      x: 50,
      y: 46,
      fontSize: 28,
      lineHeight: 1.25,
      fontFamily: "anek-malayalam",
      fontWeight: "600",
      color: "#fde047",
      align: "center",
      visible: true,
    },
    {
      id: "constituency",
      label: "Constituency",
      x: 50,
      y: 52,
      fontSize: 24,
      lineHeight: 1.25,
      fontFamily: "anek-malayalam",
      fontWeight: "500",
      color: "#e2e8f0",
      align: "center",
      visible: true,
    },
    {
      id: "date",
      label: "Date",
      x: 50,
      y: 62,
      fontSize: 34,
      lineHeight: 1.2,
      fontFamily: "anek-malayalam",
      fontWeight: "700",
      color: "#ffd41c",
      align: "center",
      visible: true,
    },
    {
      id: "time",
      label: "Time",
      x: 50,
      y: 68,
      fontSize: 28,
      lineHeight: 1.2,
      fontFamily: "anek-malayalam",
      fontWeight: "600",
      color: "#ffffff",
      align: "center",
      visible: true,
    },
    {
      id: "venue",
      label: "Venue",
      x: 50,
      y: 75,
      fontSize: 28,
      lineHeight: 1.25,
      fontFamily: "anek-malayalam",
      fontWeight: "500",
      color: "#f8fafc",
      align: "center",
      visible: true,
    },
  ],
};

export function resolveSchedulePosterLayout(
  raw?: Partial<SchedulePosterLayoutConfig> | null,
): SchedulePosterLayoutConfig {
  const byId = new Map(
    (Array.isArray(raw?.fields) ? raw.fields : []).map((f) => [f.id, f]),
  );
  return {
    fields: DEFAULT_SCHEDULE_POSTER_LAYOUT.fields.map((def) => {
      const override = byId.get(def.id);
      return override ? { ...def, ...override } : { ...def };
    }),
  };
}

export const SAMPLE_SCHEDULE_POSTER_PREVIEW = {
  unitName: "Kaliyala Unit Conference",
  unitNameMl: "കളിയാല യൂണിറ്റ് സമ്മേളനം",
  panchayath: "Valanchery Municipality",
  constituency: "Kottakkal Constituency",
  date: "23 Dec 2026",
  time: "05:00 PM",
  venue: "IUML Office Kaliyala",
};

export function resolveSchedulePosterFieldText(
  fieldId: string,
  input: {
    unitName: string;
    unitNameMl?: string;
    date: string;
    time?: string;
    venue: string;
    panchayath?: string;
    constituency?: string;
  },
): string {
  switch (fieldId) {
    case "unitName":
      return input.unitNameMl?.trim() || input.unitName || "";
    case "panchayath":
      return input.panchayath || "";
    case "constituency":
      return input.constituency || "";
    case "date":
      return input.date || "";
    case "time":
      return input.time || "";
    case "venue":
      return input.venue || "";
    default:
      return "";
  }
}
