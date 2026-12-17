"use client";

import * as React from "react";
import {
  CheckCircle2,
  Crop,
  Download,
  FileImage,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type {
  BloodGroup,
  UnitConferenceItem,
  UnitTemplateSettings,
} from "@/data/msf-data";
import type { ConstituencyRecord } from "@/lib/cms-db";
import { filesToUploadQueue } from "@/components/bulk-image-dropzone";
import { PhotoCropModal } from "@/components/photo-crop-modal";
import { downloadUnitCommitteePoster } from "@/lib/unit-document-generator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const BLOOD_GROUPS: BloodGroup[] = [
  "O+",
  "A+",
  "B+",
  "AB+",
  "O-",
  "A-",
  "B-",
  "AB-",
];

interface PrimaryOfficerState {
  name: string;
  phone: string;
  bloodGroup: BloodGroup | "";
  photoDataUrl?: string;
}

interface SecondaryOfficerState {
  id: string;
  name: string;
  phone: string;
  bloodGroup: BloodGroup | "";
}

async function compressSingleImage(file: File): Promise<string | undefined> {
  const prepared = await filesToUploadQueue([file]);
  return prepared[0]?.dataUrl;
}

function PrimaryOfficerCard({
  title,
  idPrefix,
  value,
  onChange,
}: {
  title: string;
  idPrefix: string;
  value: PrimaryOfficerState;
  onChange: (next: PrimaryOfficerState) => void;
}) {
  const fileId = `${idPrefix}-photo`;
  const [rawPhotoSrc, setRawPhotoSrc] = React.useState<string | null>(null);
  const [cropSrc, setCropSrc] = React.useState<string | null>(null);

  return (
    <Card className="gap-3 rounded-2xl border-slate-200 bg-slate-50/60 p-4 shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#056037]">
          {title} *
        </span>
        <div className="flex items-center gap-1.5">
          {value.photoDataUrl && (
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() =>
                setCropSrc(rawPhotoSrc || value.photoDataUrl || null)
              }
              className="rounded-full border-slate-300 bg-white text-[11px] font-semibold text-slate-700 hover:border-[#056037]"
            >
              <Crop className="h-3 w-3" aria-hidden="true" />
              <span>ക്രോപ്പ്</span>
            </Button>
          )}
          <label
            htmlFor={fileId}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#056037]"
          >
            <Upload className="h-3 w-3" aria-hidden="true" />
            <span>{value.photoDataUrl ? "ഫോട്ടോ മാറ്റുക ✓" : "ഫോട്ടോ അപ്‌ലോഡ്"}</span>
          </label>
        </div>
        <input
          id={fileId}
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            const url = await compressSingleImage(f);
            if (url) {
              setRawPhotoSrc(url);
              setCropSrc(url);
            }
          }}
          className="sr-only"
        />
      </div>

      <PhotoCropModal
        src={cropSrc}
        onCancel={() => setCropSrc(null)}
        onApply={(croppedDataUrl) => {
          onChange({ ...value, photoDataUrl: croppedDataUrl });
          setCropSrc(null);
        }}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {value.photoDataUrl && (
          <img
            src={value.photoDataUrl}
            alt={`${title} portrait preview`}
            className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover"
          />
        )}
        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div>
            <Label htmlFor={`${idPrefix}-name`} className="text-[11px] font-semibold">
              പൂർണ്ണ നാമം *
            </Label>
            <Input
              id={`${idPrefix}-name`}
              type="text"
              required
              value={value.name}
              onChange={(e) => onChange({ ...value, name: e.target.value })}
              placeholder="പേര് നൽകുക"
              className="mt-1 h-auto rounded-xl border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>
          <div>
            <Label htmlFor={`${idPrefix}-phone`} className="text-[11px] font-semibold">
              മൊബൈൽ നമ്പർ *
            </Label>
            <Input
              id={`${idPrefix}-phone`}
              type="tel"
              required
              value={value.phone}
              onChange={(e) => onChange({ ...value, phone: e.target.value })}
              placeholder="+91 98470 00000"
              className="mt-1 h-auto rounded-xl border-slate-200 bg-white px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <Label htmlFor={`${idPrefix}-blood`} className="text-[11px] font-semibold">
              രക്തഗ്രൂപ്പ് (നിർബന്ധമില്ല)
            </Label>
            <select
              id={`${idPrefix}-blood`}
              value={value.bloodGroup}
              onChange={(e) =>
                onChange({
                  ...value,
                  bloodGroup: e.target.value as BloodGroup | "",
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            >
              <option value="">തിരഞ്ഞെടുക്കുക</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </Card>
  );
}

function SecondaryRosterFieldset({
  title,
  addLabel,
  rows,
  onChange,
}: {
  title: string;
  addLabel: string;
  rows: SecondaryOfficerState[];
  onChange: (next: SecondaryOfficerState[]) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
          {title}
        </span>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() =>
            onChange([
              ...rows,
              {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                name: "",
                phone: "",
                bloodGroup: "",
              },
            ])
          }
          className="h-auto rounded-full border-slate-300 px-3 py-1 text-[11px] font-semibold"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          <span>{addLabel}</span>
        </Button>
      </div>

      <div className="space-y-2">
        {rows.map((row, idx) => (
          <div
            key={row.id}
            className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/40 p-2.5 sm:grid-cols-12"
          >
            <Input
              type="text"
              value={row.name}
              onChange={(e) => {
                const next = [...rows];
                next[idx] = { ...row, name: e.target.value };
                onChange(next);
              }}
              placeholder="പേര്"
              className="h-auto rounded-lg border-slate-200 bg-white px-3 py-1.5 text-xs sm:col-span-5"
            />
            <Input
              type="tel"
              required={row.name.trim().length > 0}
              value={row.phone}
              onChange={(e) => {
                const next = [...rows];
                next[idx] = { ...row, phone: e.target.value };
                onChange(next);
              }}
              placeholder="മൊബൈൽ നമ്പർ *"
              className="h-auto rounded-lg border-slate-200 bg-white px-3 py-1.5 font-mono text-xs sm:col-span-4"
            />
            <div className="flex items-center gap-1.5 sm:col-span-3">
              <select
                aria-label="രക്തഗ്രൂപ്പ് (നിർബന്ധമില്ല)"
                value={row.bloodGroup}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = {
                    ...row,
                    bloodGroup: e.target.value as BloodGroup | "",
                  };
                  onChange(next);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
              >
                <option value="">രക്തഗ്രൂപ്പ്</option>
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
              {rows.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Remove row"
                  onClick={() => onChange(rows.filter((r) => r.id !== row.id))}
                  className="shrink-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const emptyPrimary = (): PrimaryOfficerState => ({
  name: "",
  phone: "",
  bloodGroup: "",
  photoDataUrl: undefined,
});

const createRow = (): SecondaryOfficerState => ({
  id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  name: "",
  phone: "",
  bloodGroup: "",
});

export function ReportUnitConferenceDialog({
  open,
  onOpenChange,
  constituencies,
  unitTemplates,
  initialPrefill = null,
  onSubmitted,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  constituencies: ConstituencyRecord[];
  unitTemplates: UnitTemplateSettings;
  initialPrefill?: {
    unitName?: string;
    wardNo?: string;
    constituency?: string;
    panchayath?: string;
  } | null;
  onSubmitted: (result: {
    conference: UnitConferenceItem;
    constituencies: ConstituencyRecord[];
    unitTemplates: UnitTemplateSettings;
  }) => void;
}) {
  const [unitName, setUnitName] = React.useState("");
  const [unitNameMl, setUnitNameMl] = React.useState("");
  const [wardNo, setWardNo] = React.useState("");
  const [constituency, setConstituency] = React.useState(
    constituencies[0]?.name || "Malappuram",
  );
  const [panchayath, setPanchayath] = React.useState("");
  const [venuePhotoDataUrl, setVenuePhotoDataUrl] = React.useState<
    string | undefined
  >();
  const [audiencePhotoDataUrl, setAudiencePhotoDataUrl] = React.useState<
    string | undefined
  >();

  const [president, setPresident] = React.useState<PrimaryOfficerState>(emptyPrimary);
  const [generalSecretary, setGeneralSecretary] =
    React.useState<PrimaryOfficerState>(emptyPrimary);
  const [treasurer, setTreasurer] = React.useState<PrimaryOfficerState>(emptyPrimary);
  const [vicePresidents, setVicePresidents] = React.useState<
    SecondaryOfficerState[]
  >([createRow()]);
  const [jointSecretaries, setJointSecretaries] = React.useState<
    SecondaryOfficerState[]
  >([createRow()]);

  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [submittedConf, setSubmittedConf] =
    React.useState<UnitConferenceItem | null>(null);
  const [activeTemplates, setActiveTemplates] =
    React.useState<UnitTemplateSettings>(unitTemplates);
  const [downloadingPoster, setDownloadingPoster] = React.useState(false);

  React.useEffect(() => {
    setActiveTemplates(unitTemplates);
  }, [unitTemplates]);

  React.useEffect(() => {
    if (open && initialPrefill) {
      if (initialPrefill.unitName !== undefined) {
        setUnitName(initialPrefill.unitName);
      }
      if (initialPrefill.wardNo !== undefined) {
        setWardNo(initialPrefill.wardNo);
      }
      if (initialPrefill.constituency) {
        setConstituency(initialPrefill.constituency);
      }
      if (initialPrefill.panchayath !== undefined) {
        setPanchayath(initialPrefill.panchayath);
      }
    }
  }, [open, initialPrefill]);

  React.useEffect(() => {
    if (
      constituencies.length > 0 &&
      !constituencies.some((c) => c.name === constituency)
    ) {
      setConstituency(constituencies[0].name);
    }
  }, [constituencies, constituency]);

  const resetForm = () => {
    setUnitName("");
    setUnitNameMl("");
    setWardNo("");
    setPanchayath("");
    setVenuePhotoDataUrl(undefined);
    setAudiencePhotoDataUrl(undefined);
    setPresident(emptyPrimary());
    setGeneralSecretary(emptyPrimary());
    setTreasurer(emptyPrimary());
    setVicePresidents([createRow()]);
    setJointSecretaries([createRow()]);
    setErrorMsg(null);
    setSubmittedConf(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const missingVpPhone = vicePresidents.some(
      (v) => v.name.trim().length > 0 && !v.phone.trim(),
    );
    if (missingVpPhone) {
      setErrorMsg("വൈസ് പ്രസിഡന്റുമാരുടെ മൊബൈൽ നമ്പർ നിർബന്ധമാണ്.");
      return;
    }

    const missingJsPhone = jointSecretaries.some(
      (j) => j.name.trim().length > 0 && !j.phone.trim(),
    );
    if (missingJsPhone) {
      setErrorMsg("ജോയിന്റ് സെക്രട്ടറിമാരുടെ മൊബൈൽ നമ്പർ നിർബന്ധമാണ്.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/unit-conferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unitName,
          unitNameMl,
          wardNo,
          constituency,
          panchayath,
          venuePhotoDataUrl,
          audiencePhotoDataUrl,
          president,
          generalSecretary,
          treasurer,
          vicePresidents,
          jointSecretaries,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setErrorMsg(
          payload.error || "യൂണിറ്റ് സമ്മേളന റിപ്പോർട്ട് സേവ് ചെയ്യാനായില്ല.",
        );
        return;
      }

      const conf = payload.conference as UnitConferenceItem;
      const tpls =
        (payload.unitTemplates as UnitTemplateSettings) || activeTemplates;
      setSubmittedConf(conf);
      setActiveTemplates(tpls);
      onSubmitted({
        conference: conf,
        constituencies:
          (payload.constituencies as ConstituencyRecord[]) || constituencies,
        unitTemplates: tpls,
      });
    } catch {
      setErrorMsg("നെറ്റ്‌വർക്ക് തകരാർ കാരണം സമർപ്പിക്കാനായില്ല.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) resetForm();
        onOpenChange(next);
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl border-slate-200 bg-white p-0 text-[#0f172a] shadow-2xl sm:max-w-3xl"
      >
        <DialogHeader className="sticky top-0 z-10 flex-row items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-5 py-4 text-left backdrop-blur-xs sm:px-6">
          <DialogTitle className="font-display text-lg font-extrabold sm:text-2xl">
            {submittedConf
              ? "യൂണിറ്റ് രജിസ്ട്രേഷൻ അഡ്മിൻ പരിശോധനയ്ക്കായി സമർപ്പിച്ചു"
              : "യൂണിറ്റ് രജിസ്ട്രേഷൻ / സമ്മേളന റിപ്പോർട്ട്"}
          </DialogTitle>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="അടയ്ക്കുക"
            onClick={() => onOpenChange(false)}
            className="h-8 w-8 shrink-0 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#0f172a]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </DialogHeader>

        {submittedConf ? (
          <div className="space-y-6 p-6">
            <Card className="flex-row items-start gap-3.5 rounded-2xl border-emerald-200 bg-emerald-50/70 p-4 shadow-none">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#056037]"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-bold text-[#0f172a]">
                  {submittedConf.unitNameMl || submittedConf.unitName} അഡ്മിൻ പരിശോധനയ്ക്കായി സമർപ്പിച്ചു!
                </p>
                <p className="text-xs text-slate-600">
                  {[
                    submittedConf.wardNo ? `വാർഡ് ${submittedConf.wardNo}` : null,
                    submittedConf.panchayath,
                    `${submittedConf.constituency} മണ്ഡലം`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}{" "}
                  · റഫറൻസ് നമ്പർ:{" "}
                  <strong className="font-mono text-[#056037]">
                    {submittedConf.affiliationCode}
                  </strong>
                </p>
                <p className="text-[11px] font-medium text-amber-800">
                  ജില്ലാ അഡ്മിൻ പരിശോധിച്ച് അംഗീകരിച്ചതിന് ശേഷമേ ഔദ്യോഗിക യൂണിറ്റ് പട്ടികയിലും എണ്ണത്തിലും ഉൾപ്പെടുത്തുകയുള്ളൂ.
                </p>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-4">
              <Card className="justify-between gap-4 rounded-2xl border-slate-200 bg-slate-50/70 p-5 shadow-none">
                <div className="space-y-2">
                  <Badge className="bg-[#056037] font-mono text-[10px] font-bold text-white hover:bg-[#056037]">
                    കമ്മിറ്റി പോസ്റ്റർ
                  </Badge>
                  <h3 className="font-display text-lg font-extrabold">
                    കമ്മിറ്റി പോസ്റ്റർ ഡൗൺലോഡ് ചെയ്യുക
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-500">
                    ജില്ലാ കമ്മിറ്റി പോസ്റ്റർ ടെംപ്ലേറ്റിൽ യൂണിറ്റ് ഭാരവാഹികളുടെ ഫോട്ടോകളും പേരുകളും ഉൾപ്പെടുത്തിയ പോസ്റ്റർ.
                  </p>
                </div>
                <Button
                  type="button"
                  disabled={downloadingPoster}
                  onClick={async () => {
                    setDownloadingPoster(true);
                    try {
                      await downloadUnitCommitteePoster(
                        submittedConf,
                        activeTemplates,
                      );
                    } finally {
                      setDownloadingPoster(false);
                    }
                  }}
                  className="h-auto w-full rounded-full bg-[#056037] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0a7f4b]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {downloadingPoster
                      ? "പോസ്റ്റർ തയ്യാറാക്കുന്നു..."
                      : "കമ്മിറ്റി പോസ്റ്റർ ഡൗൺലോഡ് ചെയ്യുക"}
                  </span>
                </Button>
              </Card>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => resetForm()}
                className="h-auto rounded-full border-slate-300 px-4 py-2 text-xs font-semibold"
              >
                മറ്റൊരു യൂണിറ്റ് ചേർക്കുക
              </Button>
              <Button
                type="button"
                onClick={() => {
                  resetForm();
                  onOpenChange(false);
                }}
                className="h-auto rounded-full bg-[#056037] px-5 py-2 text-xs font-bold text-white hover:bg-[#0a7f4b]"
              >
                പൂർത്തിയായി
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {errorMsg && (
              <Card
                role="alert"
                className="gap-0 rounded-2xl border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 shadow-none"
              >
                {errorMsg}
              </Card>
            )}

            {/* 1-4: Unit Details */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500">
                1. യൂണിറ്റ് വിവരങ്ങൾ
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <Label htmlFor="uc-unit-name" className="text-xs font-semibold">
                    യൂണിറ്റിന്റെ പേര് (English) *
                  </Label>
                  <Input
                    id="uc-unit-name"
                    type="text"
                    required
                    autoFocus
                    value={unitName}
                    onChange={(e) => setUnitName(e.target.value)}
                    placeholder="ഉദാ: Nirapp Unit"
                    className="mt-1 h-auto rounded-xl border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-5">
                  <Label htmlFor="uc-unit-name-ml" className="text-xs font-semibold">
                    യൂണിറ്റിന്റെ പേര് (മലയാളം) *
                  </Label>
                  <Input
                    id="uc-unit-name-ml"
                    type="text"
                    required
                    value={unitNameMl}
                    onChange={(e) => setUnitNameMl(e.target.value)}
                    placeholder="ഉദാ: നിരപ്പ് യൂണിറ്റ്"
                    className="mt-1 h-auto rounded-xl border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="uc-ward-no" className="text-xs font-semibold">
                    വാർഡ് നമ്പർ
                  </Label>
                  <Input
                    id="uc-ward-no"
                    type="text"
                    value={wardNo}
                    onChange={(e) => setWardNo(e.target.value)}
                    placeholder="ഉദാ: 12"
                    className="mt-1 h-auto rounded-xl border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <Label
                    htmlFor="uc-constituency"
                    className="text-xs font-semibold"
                  >
                    മണ്ഡലം *
                  </Label>
                  <select
                    id="uc-constituency"
                    required
                    value={constituency}
                    onChange={(e) => setConstituency(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                  >
                    {constituencies.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label
                    htmlFor="uc-panchayath"
                    className="text-xs font-semibold"
                  >
                    പഞ്ചായത്ത് / മുൻസിപ്പാലിറ്റി *
                  </Label>
                  <Input
                    id="uc-panchayath"
                    type="text"
                    required
                    value={panchayath}
                    onChange={(e) => setPanchayath(e.target.value)}
                    placeholder="പഞ്ചായത്ത് / മുൻസിപ്പാലിറ്റി പേര്"
                    className="mt-1 h-auto rounded-xl border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-slate-200" />

            {/* 5-6: Inauguration & Audience Photos (compact mobile grid) */}
            <div className="space-y-2.5">
              <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500">
                2. സമ്മേളന ഫോട്ടോകൾ
              </h3>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                {[
                  {
                    id: "uc-venue-photo",
                    label: "ഉദ്ഘാടന ഫോട്ടോ",
                    src: venuePhotoDataUrl,
                    onPick: setVenuePhotoDataUrl,
                  },
                  {
                    id: "uc-audience-photo",
                    label: "സദസ്സ് ഫോട്ടോ",
                    src: audiencePhotoDataUrl,
                    onPick: setAudiencePhotoDataUrl,
                  },
                ].map((box) => (
                  <Card
                    key={box.id}
                    className="gap-2 rounded-2xl border-dashed border-slate-300 bg-slate-50/50 p-2.5 shadow-none sm:p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0f172a] sm:text-xs">
                        <FileImage
                          className="h-3.5 w-3.5 shrink-0 text-[#056037]"
                          aria-hidden="true"
                        />
                        <span className="truncate">{box.label}</span>
                      </span>
                      <label
                        htmlFor={box.id}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#161616] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-slate-800 sm:text-[11px]"
                      >
                        <Upload className="h-3 w-3" aria-hidden="true" />
                        <span>{box.src ? "മാറ്റുക ✓" : "തിരഞ്ഞെടുക്കുക"}</span>
                      </label>
                      <input
                        id={box.id}
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          e.target.value = "";
                          if (!f) return;
                          const url = await compressSingleImage(f);
                          if (url) box.onPick(url);
                        }}
                        className="sr-only"
                      />
                    </div>
                    {box.src ? (
                      <img
                        src={box.src}
                        alt={box.label}
                        className="h-24 w-full rounded-xl object-cover sm:h-32"
                      />
                    ) : (
                      <div className="flex h-24 items-center justify-center rounded-xl bg-slate-100 px-2 text-center text-[10px] text-slate-400 sm:h-32 sm:text-[11px]">
                        ഫോട്ടോ അപ്‌ലോഡ് ചെയ്തിട്ടില്ല
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            <Separator className="bg-slate-200" />

            {/* 7: Committee Details */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500">
                3. കമ്മിറ്റി ഭാരവാഹികൾ
              </h3>

              <PrimaryOfficerCard
                title="പ്രസിഡന്റ്"
                idPrefix="uc-pres"
                value={president}
                onChange={setPresident}
              />
              <PrimaryOfficerCard
                title="ജനറൽ സെക്രട്ടറി"
                idPrefix="uc-gsec"
                value={generalSecretary}
                onChange={setGeneralSecretary}
              />
              <PrimaryOfficerCard
                title="ട്രഷറർ"
                idPrefix="uc-treas"
                value={treasurer}
                onChange={setTreasurer}
              />

              <SecondaryRosterFieldset
                title="വൈസ് പ്രസിഡന്റുമാർ"
                addLabel="വൈസ് പ്രസിഡന്റിനെ ചേർക്കുക"
                rows={vicePresidents}
                onChange={setVicePresidents}
              />
              <SecondaryRosterFieldset
                title="ജോയിന്റ് സെക്രട്ടറിമാർ"
                addLabel="ജോയിന്റ് സെക്രട്ടറിയെ ചേർക്കുക"
                rows={jointSecretaries}
                onChange={setJointSecretaries}
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="h-auto rounded-full border-slate-200 px-5 py-2.5 text-xs font-semibold"
              >
                റദ്ദാക്കുക
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="h-auto rounded-full bg-[#056037] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0a7f4b]"
              >
                {submitting ? "സമർപ്പിക്കുന്നു..." : "സമർപ്പിക്കുക"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
