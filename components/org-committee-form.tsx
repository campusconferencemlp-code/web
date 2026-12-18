"use client";

import * as React from "react";
import {
  Camera,
  Check,
  Copy,
  Crop,
  Download,
  Droplet,
  KeyRound,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
} from "lucide-react";
import {
  HIGHER_COMMITTEE_POSITIONS,
  type BloodGroup,
  type WorkingCommitteeNomineeInput,
} from "@/data/msf-data";
import { downloadCsvFile, slugifyFilename } from "@/lib/csv-export";
import type {
  GeneratedCredentialRow,
  OrgCommitteeData,
} from "@/lib/org-portal-db";
import { filesToUploadQueue } from "@/components/bulk-image-dropzone";
import { PhotoCropModal } from "@/components/photo-crop-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const BLOOD_GROUPS: BloodGroup[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-",
];

export interface OfficerDraft {
  name: string;
  phone: string;
  email: string;
  bloodGroup: BloodGroup | "";
  panchayath?: string;
  unitName: string;
  photoSrc?: string;
  photoDataUrl?: string;
}

export interface SecondaryOfficerDraft {
  name: string;
  phone: string;
  bloodGroup: BloodGroup | "";
  panchayath?: string;
  unitName: string;
}

export interface DistrictWorkingNomineeDraft {
  name: string;
  phone: string;
  bloodGroup: BloodGroup | "";
  panchayath: string;
  unitName: string;
  position: string;
}

export interface CommitteeFormSubmitPayload {
  president: OfficerDraft;
  generalSecretary: OfficerDraft;
  treasurer: OfficerDraft;
  vicePresidents: SecondaryOfficerDraft[];
  jointSecretaries: SecondaryOfficerDraft[];
  districtWorkingMembers?: DistrictWorkingNomineeDraft[];
}

interface OrgCommitteeFormProps {
  scopeTitle: string;
  subtitle?: string;
  initialCommittee?: OrgCommitteeData;
  submitLabel?: string;
  saving?: boolean;
  showUnitField?: boolean;
  fixedPanchayathName?: string;
  panchayathOptions?: string[];
  unitSuggestions?: string[];
  showDistrictWorkingMembers?: boolean;
  onCancel?: () => void;
  onSubmit: (payload: CommitteeFormSubmitPayload) => Promise<void> | void;
}

function emptyOfficer(): OfficerDraft {
  return {
    name: "",
    phone: "",
    email: "",
    bloodGroup: "",
    panchayath: "",
    unitName: "",
    photoSrc: undefined,
    photoDataUrl: undefined,
  };
}

function toInitialOfficer(
  src?: OrgCommitteeData["president"],
): OfficerDraft {
  if (!src) return emptyOfficer();
  return {
    name: src.name || "",
    phone: src.phone || "",
    email: src.email || "",
    bloodGroup: src.bloodGroup || "",
    panchayath: src.panchayath || "",
    unitName: src.unitName || "",
    photoSrc: src.photoSrc,
    photoDataUrl: undefined,
  };
}

function toSecondaryList(
  list?: OrgCommitteeData["vicePresidents"],
): SecondaryOfficerDraft[] {
  if (!list || list.length === 0) {
    return [{ name: "", phone: "", bloodGroup: "", panchayath: "", unitName: "" }];
  }
  return list.map((m) => ({
    name: m.name || "",
    phone: m.phone || "",
    bloodGroup: m.bloodGroup || "",
    panchayath: m.panchayath || "",
    unitName: m.unitName || "",
  }));
}

function toWorkingNomineeList(
  list?: WorkingCommitteeNomineeInput[],
): DistrictWorkingNomineeDraft[] {
  if (!list || list.length === 0) {
    return [];
  }
  return list.map((m) => ({
    name: m.name || "",
    phone: m.phone || "",
    bloodGroup: (m.bloodGroup || "") as BloodGroup | "",
    panchayath: m.panchayath || "",
    unitName: m.unitName || "",
    position: m.position || HIGHER_COMMITTEE_POSITIONS[0],
  }));
}

function OfficerPhotoPicker({
  label,
  value,
  onChange,
  requiredPhoto,
}: {
  label: string;
  value: OfficerDraft;
  onChange: (next: OfficerDraft) => void;
  requiredPhoto?: boolean;
}) {
  const preview = value.photoDataUrl || value.photoSrc;
  const inputId = React.useId();
  const [rawPhotoSrc, setRawPhotoSrc] = React.useState<string | null>(null);
  const [cropSrc, setCropSrc] = React.useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const items = await filesToUploadQueue(files);
    if (items[0]) {
      setRawPhotoSrc(items[0].dataUrl);
      setCropSrc(items[0].dataUrl);
    }
    e.target.value = "";
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        {preview ? (
          <img
            src={preview}
            alt={label}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <Camera className="h-5 w-5" />
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <Label
            htmlFor={inputId}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Camera className="h-3.5 w-3.5 text-[#056037]" />
            <span>{preview ? "Change Photo" : "Upload Photo"}</span>
            {requiredPhoto && !preview && (
              <span className="text-rose-600">*</span>
            )}
          </Label>
          {preview && (
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => setCropSrc(rawPhotoSrc || preview)}
              className="rounded-full border-slate-300 bg-white text-[11px] font-semibold text-slate-700 hover:text-[#056037]"
            >
              <Crop className="h-3 w-3" />
              <span>Crop</span>
            </Button>
          )}
        </div>
        <input
          id={inputId}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFileChange}
          className="sr-only"
        />
        <p className="mt-1 text-[11px] text-slate-500">
          Opens interactive crop box to frame headshot
        </p>
      </div>

      <PhotoCropModal
        src={cropSrc}
        onCancel={() => setCropSrc(null)}
        onApply={(croppedDataUrl) => {
          onChange({ ...value, photoDataUrl: croppedDataUrl });
          setCropSrc(null);
        }}
      />
    </div>
  );
}

export function OrgCommitteeForm({
  scopeTitle,
  subtitle,
  initialCommittee,
  submitLabel = "Save Committee Details",
  saving = false,
  showUnitField = true,
  fixedPanchayathName,
  panchayathOptions = [],
  unitSuggestions = [],
  showDistrictWorkingMembers = false,
  onCancel,
  onSubmit,
}: OrgCommitteeFormProps) {
  const panDatalistId = React.useId();
  const unitDatalistId = React.useId();
  const [president, setPresident] = React.useState<OfficerDraft>(() =>
    toInitialOfficer(initialCommittee?.president),
  );
  const [generalSecretary, setGeneralSecretary] =
    React.useState<OfficerDraft>(() =>
      toInitialOfficer(initialCommittee?.generalSecretary),
    );
  const [treasurer, setTreasurer] = React.useState<OfficerDraft>(() =>
    toInitialOfficer(initialCommittee?.treasurer),
  );
  const [vicePresidents, setVicePresidents] = React.useState<
    SecondaryOfficerDraft[]
  >(() => toSecondaryList(initialCommittee?.vicePresidents));
  const [jointSecretaries, setJointSecretaries] = React.useState<
    SecondaryOfficerDraft[]
  >(() => toSecondaryList(initialCommittee?.jointSecretaries));
  const [districtWorkingMembers, setDistrictWorkingMembers] = React.useState<
    DistrictWorkingNomineeDraft[]
  >(() => toWorkingNomineeList(initialCommittee?.districtWorkingMembers));
  const [localError, setLocalError] = React.useState("");

  React.useEffect(() => {
    if (!initialCommittee) return;
    setPresident(toInitialOfficer(initialCommittee.president));
    setGeneralSecretary(toInitialOfficer(initialCommittee.generalSecretary));
    setTreasurer(toInitialOfficer(initialCommittee.treasurer));
    setVicePresidents(toSecondaryList(initialCommittee.vicePresidents));
    setJointSecretaries(toSecondaryList(initialCommittee.jointSecretaries));
    setDistrictWorkingMembers(
      toWorkingNomineeList(initialCommittee.districtWorkingMembers),
    );
  }, [initialCommittee]);

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLocalError("");

    const primaryList: Array<{ label: string; data: OfficerDraft }> = [
      { label: "President", data: president },
      { label: "General Secretary", data: generalSecretary },
      { label: "Treasurer", data: treasurer },
    ];
    for (const item of primaryList) {
      if (!item.data.name.trim() || !item.data.phone.trim()) {
        setLocalError(`${item.label} requires full name and phone number.`);
        return;
      }
      if (!item.data.photoDataUrl && !item.data.photoSrc) {
        setLocalError(`Please upload a photo for ${item.label}.`);
        return;
      }
    }

    const activeNominees = districtWorkingMembers.filter(
      (m) => m.name.trim().length > 0,
    );
    for (const nominee of activeNominees) {
      if (!nominee.unitName.trim()) {
        setLocalError(
          `Please enter the Unit Name for ${nominee.name.trim()} (${nominee.position}).`,
        );
        return;
      }
    }

    const applyFixedPan = <T extends { panchayath?: string }>(item: T): T =>
      fixedPanchayathName
        ? { ...item, panchayath: fixedPanchayathName }
        : item;

    await onSubmit({
      president: applyFixedPan(president),
      generalSecretary: applyFixedPan(generalSecretary),
      treasurer: applyFixedPan(treasurer),
      vicePresidents: vicePresidents
        .filter((v) => v.name.trim().length > 0)
        .map(applyFixedPan),
      jointSecretaries: jointSecretaries
        .filter((j) => j.name.trim().length > 0)
        .map(applyFixedPan),
      districtWorkingMembers: showDistrictWorkingMembers
        ? activeNominees
        : undefined,
    });
  }

  const primarySlots: Array<{
    key: "pres" | "sec" | "treas";
    title: string;
    value: OfficerDraft;
    setValue: React.Dispatch<React.SetStateAction<OfficerDraft>>;
  }> = [
    { key: "pres", title: "President", value: president, setValue: setPresident },
    {
      key: "sec",
      title: "General Secretary",
      value: generalSecretary,
      setValue: setGeneralSecretary,
    },
    { key: "treas", title: "Treasurer", value: treasurer, setValue: setTreasurer },
  ];

  const secondaryGroups: Array<{
    title: string;
    noun: string;
    items: SecondaryOfficerDraft[];
    setItems: React.Dispatch<React.SetStateAction<SecondaryOfficerDraft[]>>;
  }> = [
    {
      title: "Vice Presidents",
      noun: "Vice President",
      items: vicePresidents,
      setItems: setVicePresidents,
    },
    {
      title: "Joint Secretaries",
      noun: "Joint Secretary",
      items: jointSecretaries,
      setItems: setJointSecretaries,
    },
  ];

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[#111827]">
          {scopeTitle}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>

      {panchayathOptions.length > 0 && (
        <datalist id={panDatalistId}>
          {panchayathOptions.map((pan) => (
            <option key={pan} value={pan} />
          ))}
        </datalist>
      )}
      {unitSuggestions.length > 0 && (
        <datalist id={unitDatalistId}>
          {unitSuggestions.map((unit) => (
            <option key={unit} value={unit} />
          ))}
        </datalist>
      )}

      {localError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
          {localError}
        </div>
      )}

      {/* Core Office Bearers: President, General Secretary, Treasurer */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {primarySlots.map((slot) => (
          <Card
            key={slot.key}
            className="gap-3.5 rounded-2xl border-slate-200 bg-slate-50/70 p-4 shadow-none"
          >
            <div className="flex items-center justify-between">
              <Badge className="bg-[#056037] text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#056037]">
                {slot.title}
              </Badge>
              <span className="font-mono text-[10px] text-slate-400">
                Photo Required
              </span>
            </div>

            <OfficerPhotoPicker
              label={slot.title}
              value={slot.value}
              requiredPhoto
              onChange={(next) => slot.setValue(next)}
            />

            <div className="space-y-2.5">
              <div>
                <Label className="mb-1 block text-[11px] font-semibold text-slate-600">
                  Full Name *
                </Label>
                <Input
                  type="text"
                  required
                  value={slot.value.name}
                  onChange={(e) =>
                    slot.setValue((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={`${slot.title} name`}
                  className="h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="mb-1 block text-[11px] font-semibold text-slate-600">
                    Phone No. *
                  </Label>
                  <Input
                    type="tel"
                    required
                    value={slot.value.phone}
                    onChange={(e) =>
                      slot.setValue((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+91 98470..."
                    className="h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <Label className="mb-1 block text-[11px] font-semibold text-slate-600">
                    Blood Group (Optional)
                  </Label>
                  <select
                    value={slot.value.bloodGroup}
                    onChange={(e) =>
                      slot.setValue((prev) => ({
                        ...prev,
                        bloodGroup: e.target.value as BloodGroup | "",
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                  >
                    <option value="">Not specified</option>
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label className="mb-1 block text-[11px] font-semibold text-slate-600">
                  Email ID
                </Label>
                <Input
                  type="email"
                  value={slot.value.email}
                  onChange={(e) =>
                    slot.setValue((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="leader@example.com"
                  className="h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>

              {showUnitField && (
                <div
                  className={`grid gap-2 ${fixedPanchayathName ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}
                >
                  {!fixedPanchayathName && (
                    <div>
                      <Label className="mb-1 block text-[11px] font-semibold text-slate-600">
                        Panchayath / Municipality
                      </Label>
                      <Input
                        type="text"
                        list={panchayathOptions.length > 0 ? panDatalistId : undefined}
                        value={slot.value.panchayath || ""}
                        onChange={(e) =>
                          slot.setValue((prev) => ({
                            ...prev,
                            panchayath: e.target.value,
                          }))
                        }
                        placeholder="Local body name"
                        className="h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  )}
                  <div>
                    <Label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      Unit Name
                    </Label>
                    <Input
                      type="text"
                      list={unitSuggestions.length > 0 ? unitDatalistId : undefined}
                      value={slot.value.unitName}
                      onChange={(e) =>
                        slot.setValue((prev) => ({
                          ...prev,
                          unitName: e.target.value,
                        }))
                      }
                      placeholder="Home / Campus unit name"
                      className="h-auto rounded-xl border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Vice Presidents & Joint Secretaries */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {secondaryGroups.map((group) => (
          <Card
            key={group.title}
            className="gap-3 rounded-2xl border-slate-200 bg-white p-4 shadow-none"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-[#056037]" />
                <h3 className="font-display text-base font-bold text-[#111827]">
                  {group.title}
                </h3>
              </div>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() =>
                  group.setItems((prev) => [
                    ...prev,
                    {
                      name: "",
                      phone: "",
                      bloodGroup: "",
                      panchayath: fixedPanchayathName || "",
                      unitName: "",
                    },
                  ])
                }
                className="rounded-full"
              >
                <Plus className="h-3 w-3" />
                <span>Add {group.noun}</span>
              </Button>
            </div>

            <div className="space-y-2.5">
              {group.items.map((item, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5"
                >
                  <div className="grid grid-cols-12 items-center gap-2">
                    <Input
                      type="text"
                      value={item.name}
                      onChange={(e) =>
                        group.setItems((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx ? { ...row, name: e.target.value } : row,
                          ),
                        )
                      }
                      placeholder={`${group.noun} ${idx + 1} name`}
                      className="col-span-12 h-auto rounded-lg border-slate-300 bg-white px-2.5 py-2 text-xs sm:col-span-5 sm:py-1.5"
                    />
                    <Input
                      type="tel"
                      value={item.phone}
                      onChange={(e) =>
                        group.setItems((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx ? { ...row, phone: e.target.value } : row,
                          ),
                        )
                      }
                      placeholder="Phone (optional)"
                      className="col-span-6 h-auto rounded-lg border-slate-300 bg-white px-2.5 py-2 text-xs sm:col-span-4 sm:py-1.5"
                    />
                    <select
                      value={item.bloodGroup}
                      onChange={(e) =>
                        group.setItems((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx
                              ? {
                                  ...row,
                                  bloodGroup: e.target.value as BloodGroup | "",
                                }
                              : row,
                          ),
                        )
                      }
                      className="col-span-4 rounded-lg border border-slate-300 bg-white px-1.5 py-2 text-[11px] sm:col-span-2 sm:py-1.5"
                      title="Blood Group (optional)"
                    >
                      <option value="">Blood</option>
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                    <div className="col-span-2 flex justify-end sm:col-span-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        disabled={group.items.length <= 1}
                        onClick={() =>
                          group.setItems((prev) =>
                            prev.filter((_, rIdx) => rIdx !== idx),
                          )
                        }
                        className="text-slate-400 hover:text-rose-600"
                        aria-label="Remove row"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                  {showUnitField && (
                    <div
                      className={`grid gap-2 ${fixedPanchayathName ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}
                    >
                      {!fixedPanchayathName && (
                        <Input
                          type="text"
                          list={panchayathOptions.length > 0 ? panDatalistId : undefined}
                          value={item.panchayath || ""}
                          onChange={(e) =>
                            group.setItems((prev) =>
                              prev.map((row, rIdx) =>
                                rIdx === idx
                                  ? { ...row, panchayath: e.target.value }
                                  : row,
                              ),
                            )
                          }
                          placeholder="Panchayath / Municipality (optional)"
                          className="h-auto rounded-lg border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      )}
                      <Input
                        type="text"
                        list={unitSuggestions.length > 0 ? unitDatalistId : undefined}
                        value={item.unitName}
                        onChange={(e) =>
                          group.setItems((prev) =>
                            prev.map((row, rIdx) =>
                              rIdx === idx
                                ? { ...row, unitName: e.target.value }
                                : row,
                            ),
                          )
                        }
                        placeholder="Unit name (auto-listed under constituency & local body)"
                        className="h-auto rounded-lg border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* District Working Committee & Higher Position Members from this Constituency */}
      {showDistrictWorkingMembers && (
        <Card className="gap-3.5 rounded-2xl border-emerald-200/80 bg-emerald-50/35 p-4 shadow-none sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#056037]" />
                <h3 className="font-display text-base font-bold text-[#111827]">
                  District Working Committee &amp; Higher Committee Members
                </h3>
              </div>
              <p className="text-xs text-slate-600">
                List members from this constituency serving in District Working Committee, State Committee, Sub-committees, or Wings along with their Unit Name.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() =>
                setDistrictWorkingMembers((prev) => [
                  ...prev,
                  {
                    name: "",
                    phone: "",
                    bloodGroup: "",
                    panchayath: "",
                    unitName: "",
                    position: HIGHER_COMMITTEE_POSITIONS[0],
                  },
                ])
              }
              className="rounded-full border-emerald-300 bg-white font-semibold text-[#056037] hover:bg-emerald-50"
            >
              <Plus className="h-3 w-3" />
              <span>Add Working / State Member</span>
            </Button>
          </div>

          {districtWorkingMembers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-emerald-200 bg-white/70 px-4 py-5 text-center text-xs text-slate-500">
              No District Working Committee or higher position members added yet. Click &ldquo;Add Working / State Member&rdquo; if applicable.
            </div>
          ) : (
            <div className="space-y-2.5">
              {districtWorkingMembers.map((nom, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-xl border border-emerald-200/70 bg-white p-3"
                >
                  <div className="grid grid-cols-12 items-center gap-2">
                    <Input
                      type="text"
                      value={nom.name}
                      onChange={(e) =>
                        setDistrictWorkingMembers((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx ? { ...row, name: e.target.value } : row,
                          ),
                        )
                      }
                      placeholder="Member Full Name *"
                      className="col-span-12 h-auto rounded-lg border-slate-300 px-2.5 py-2 text-xs sm:col-span-4"
                    />
                    <select
                      value={nom.position}
                      onChange={(e) =>
                        setDistrictWorkingMembers((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx
                              ? { ...row, position: e.target.value }
                              : row,
                          ),
                        )
                      }
                      aria-label="Committee position"
                      className="col-span-10 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-[#111827] sm:col-span-4"
                    >
                      {HIGHER_COMMITTEE_POSITIONS.map((pos) => (
                        <option key={pos} value={pos}>
                          {pos}
                        </option>
                      ))}
                    </select>
                    <Input
                      type="tel"
                      value={nom.phone}
                      onChange={(e) =>
                        setDistrictWorkingMembers((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx ? { ...row, phone: e.target.value } : row,
                          ),
                        )
                      }
                      placeholder="Phone (optional)"
                      className="col-span-6 h-auto rounded-lg border-slate-300 px-2.5 py-2 text-xs sm:col-span-3"
                    />
                    <div className="col-span-2 flex justify-end sm:col-span-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() =>
                          setDistrictWorkingMembers((prev) =>
                            prev.filter((_, rIdx) => rIdx !== idx),
                          )
                        }
                        className="text-slate-400 hover:text-rose-600"
                        aria-label="Remove working committee member"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-2">
                    <Input
                      type="text"
                      list={panchayathOptions.length > 0 ? panDatalistId : undefined}
                      value={nom.panchayath}
                      onChange={(e) =>
                        setDistrictWorkingMembers((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx
                              ? { ...row, panchayath: e.target.value }
                              : row,
                          ),
                        )
                      }
                      placeholder="Panchayath / Municipality"
                      className="col-span-12 h-auto rounded-lg border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-5"
                    />
                    <Input
                      type="text"
                      required={nom.name.trim().length > 0}
                      list={unitSuggestions.length > 0 ? unitDatalistId : undefined}
                      value={nom.unitName}
                      onChange={(e) =>
                        setDistrictWorkingMembers((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx
                              ? { ...row, unitName: e.target.value }
                              : row,
                          ),
                        )
                      }
                      placeholder="Unit Name * (required)"
                      className="col-span-8 h-auto rounded-lg border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-5"
                    />
                    <select
                      value={nom.bloodGroup}
                      onChange={(e) =>
                        setDistrictWorkingMembers((prev) =>
                          prev.map((row, rIdx) =>
                            rIdx === idx
                              ? {
                                  ...row,
                                  bloodGroup: e.target.value as BloodGroup | "",
                                }
                              : row,
                          ),
                        )
                      }
                      className="col-span-4 rounded-lg border border-slate-300 bg-white px-1.5 py-1.5 text-[11px] sm:col-span-2"
                      title="Blood Group (optional)"
                    >
                      <option value="">Blood</option>
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2.5">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            disabled={saving}
            onClick={onCancel}
            className="h-auto w-full rounded-full border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          loading={saving}
          disabled={saving}
          className="h-auto w-full rounded-full bg-[#056037] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#044d2c] sm:w-auto"
        >
          {saving ? "Saving Committee..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

/**
 * Clean read-only view of an organization's saved committee office bearers,
 * unlocked into editing only when the user clicks the Edit button.
 */
export function OrgCommitteeViewer({
  scopeTitle,
  subtitle,
  committee,
  onEdit,
}: {
  scopeTitle: string;
  subtitle?: string;
  committee?: OrgCommitteeData;
  onEdit: () => void;
}) {
  const coreSlots = [
    { role: "President", member: committee?.president },
    { role: "General Secretary", member: committee?.generalSecretary },
    { role: "Treasurer", member: committee?.treasurer },
  ];

  const secondarySections = [
    { title: "Vice Presidents", members: committee?.vicePresidents || [] },
    { title: "Joint Secretaries", members: committee?.jointSecretaries || [] },
  ];

  const handleDownloadCommitteeCsv = () => {
    if (!committee) return;
    const rows: Array<Array<unknown>> = [
      [
        "President",
        committee.president.name,
        committee.president.phone || "",
        committee.president.email || "",
        committee.president.bloodGroup || "",
        committee.president.panchayath || "",
        committee.president.unitName || "",
      ],
      [
        "General Secretary",
        committee.generalSecretary.name,
        committee.generalSecretary.phone || "",
        committee.generalSecretary.email || "",
        committee.generalSecretary.bloodGroup || "",
        committee.generalSecretary.panchayath || "",
        committee.generalSecretary.unitName || "",
      ],
      [
        "Treasurer",
        committee.treasurer.name,
        committee.treasurer.phone || "",
        committee.treasurer.email || "",
        committee.treasurer.bloodGroup || "",
        committee.treasurer.panchayath || "",
        committee.treasurer.unitName || "",
      ],
      ...committee.vicePresidents.map((m) => [
        "Vice President",
        m.name,
        m.phone || "",
        "",
        m.bloodGroup || "",
        m.panchayath || "",
        m.unitName || "",
      ]),
      ...committee.jointSecretaries.map((m) => [
        "Joint Secretary",
        m.name,
        m.phone || "",
        "",
        m.bloodGroup || "",
        m.panchayath || "",
        m.unitName || "",
      ]),
      ...(committee.districtWorkingMembers ?? []).map((m) => [
        m.position || "District Working Committee Member",
        m.name,
        m.phone || "",
        "",
        m.bloodGroup || "",
        m.panchayath || "",
        m.unitName || "",
      ]),
    ];
    downloadCsvFile(
      `${slugifyFilename(scopeTitle, "committee")}-roster.csv`,
      ["Position", "Name", "Phone", "Email", "Blood Group", "Panchayath / Local Body", "Unit Name"],
      rows,
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            {scopeTitle}
          </h2>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {committee && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadCommitteeCsv}
              className="rounded-full border-slate-300 bg-white text-xs font-bold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CSV</span>
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onEdit}
            className="rounded-full border-slate-300 bg-white text-xs font-bold text-[#111827] hover:border-[#056037] hover:text-[#056037]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit Committee</span>
          </Button>
        </div>
      </div>

      {!committee ? (
        <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-500">
          No committee details saved yet. Click Edit Committee to add office bearers.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {coreSlots.map((slot) => (
              <Card
                key={slot.role}
                className="flex-row items-center gap-3.5 rounded-2xl border-slate-200/80 bg-slate-50/60 p-3.5 shadow-none sm:flex-col sm:items-start sm:p-4"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:h-20 sm:w-20">
                  {slot.member?.photoSrc ? (
                    <img
                      src={slot.member.photoSrc}
                      alt={slot.member.name || slot.role}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-300">
                      <Camera className="h-5 w-5" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <Badge className="bg-[#056037] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white hover:bg-[#056037]">
                    {slot.role}
                  </Badge>
                  <p className="truncate font-display text-sm font-bold text-[#111827] sm:text-base">
                    {slot.member?.name || "—"}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    {slot.member?.phone && (
                      <a
                        href={`tel:${slot.member.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium hover:text-[#056037]"
                      >
                        <Phone className="h-3 w-3 text-[#056037]" />
                        <span>{slot.member.phone}</span>
                      </a>
                    )}
                    {slot.member?.bloodGroup && (
                      <Badge className="bg-rose-100 px-1.5 py-0 font-mono text-[10px] font-bold text-rose-700 hover:bg-rose-100">
                        <Droplet className="h-2.5 w-2.5" />
                        {slot.member.bloodGroup}
                      </Badge>
                    )}
                  </div>
                  {slot.member?.email && (
                    <a
                      href={`mailto:${slot.member.email}`}
                      className="inline-flex max-w-full items-center gap-1 truncate font-mono text-[11px] text-[#1d56d4] hover:underline"
                    >
                      <Mail className="h-3 w-3 shrink-0" />
                      <span className="truncate">{slot.member.email}</span>
                    </a>
                  )}
                  {slot.member?.unitName && (
                    <p className="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-500">
                      <MapPin className="h-3 w-3 shrink-0 text-[#056037]" />
                      <span className="truncate">
                        {slot.member.unitName}
                        {slot.member.panchayath ? ` · ${slot.member.panchayath}` : ""}
                      </span>
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
            {secondarySections.map((group) => (
              <Card
                key={group.title}
                className="gap-2.5 rounded-2xl border-slate-200/80 bg-white p-4 shadow-none"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#111827] sm:text-base">
                    {group.title}
                  </h3>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {group.members.length}
                  </Badge>
                </div>

                {group.members.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No {group.title.toLowerCase()} added.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {group.members.map((m, idx) => (
                      <div
                        key={`${m.name}-${idx}`}
                        className="flex items-center justify-between gap-2 py-2 text-xs first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#111827]">
                            {m.name}
                          </p>
                          {(m.unitName || m.phone) && (
                            <p className="truncate font-mono text-[11px] text-slate-500">
                              {[m.unitName, m.panchayath, m.phone]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          )}
                        </div>
                        {m.bloodGroup ? (
                          <Badge className="shrink-0 bg-rose-100 px-1.5 py-0 font-mono text-[10px] font-bold text-rose-700 hover:bg-rose-100">
                            {m.bloodGroup}
                          </Badge>
                        ) : null}
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>

          {(committee.districtWorkingMembers?.length ?? 0) > 0 && (
            <Card className="gap-3 rounded-2xl border-emerald-200/70 bg-emerald-50/30 p-4 shadow-none">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#111827] sm:text-base">
                  <ShieldCheck className="h-4 w-4 text-[#056037]" />
                  <span>
                    District Working Committee &amp; Higher Committee Members
                  </span>
                </h3>
                <Badge className="bg-[#056037] font-mono text-[10px] text-white hover:bg-[#056037]">
                  {committee.districtWorkingMembers!.length}
                </Badge>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {committee.districtWorkingMembers!.map((nom, idx) => (
                  <div
                    key={`${nom.name}-${idx}`}
                    className="flex items-start justify-between gap-2 rounded-xl border border-emerald-200/80 bg-white p-3 text-xs"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <Badge className="bg-emerald-50 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#056037] hover:bg-emerald-50">
                        {nom.position}
                      </Badge>
                      <p className="truncate font-semibold text-[#111827]">
                        {nom.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-500">
                        Unit: {nom.unitName}
                        {nom.panchayath ? ` · ${nom.panchayath}` : ""}
                        {nom.phone ? ` · ${nom.phone}` : ""}
                      </p>
                    </div>
                    {nom.bloodGroup ? (
                      <Badge className="shrink-0 bg-rose-100 px-1.5 py-0 font-mono text-[10px] font-bold text-rose-700 hover:bg-rose-100">
                        {nom.bloodGroup}
                      </Badge>
                    ) : null}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

/**
 * Shared Credential Sheet Card for displaying freshly generated or reset portal
 * usernames and passwords with one-click Copy and CSV download.
 */
export function CredentialsTableCard({
  title,
  credentials,
  portalUrlHint,
  onDismiss,
}: {
  title: string;
  credentials: GeneratedCredentialRow[];
  portalUrlHint: string;
  onDismiss?: () => void;
}) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [copiedAll, setCopiedAll] = React.useState(false);

  if (credentials.length === 0) return null;

  function buildPlainText() {
    return credentials
      .map(
        (c) =>
          `${c.panchayathName || c.constituencyName} | Username: ${c.username} | Password: ${c.password} | Portal: ${portalUrlHint}`,
      )
      .join("\n");
  }

  function handleCopyAll() {
    navigator.clipboard.writeText(buildPlainText());
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  }

  function handleDownloadCsv() {
    downloadCsvFile(
      `msf-credentials-${Date.now()}.csv`,
      ["Scope", "Constituency", "Type", "Username", "Password", "Portal"],
      credentials.map((c) => [
        c.panchayathName || c.constituencyName,
        c.constituencyName,
        c.panchayathKind || "Constituency",
        c.username,
        c.password,
        portalUrlHint,
      ]),
    );
  }

  return (
    <Card className="gap-4 rounded-3xl border-emerald-200 bg-emerald-50/70 p-5 shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#056037]" />
            <h3 className="font-display text-base font-bold text-[#056037]">
              {title}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-emerald-900/80">
            Save or export these passwords now — for security, passwords are hashed and cannot be viewed again after leaving this screen (you can always reset any password).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyAll}
            className="rounded-full bg-white text-xs font-semibold"
          >
            {copiedAll ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedAll ? "Copied All" : "Copy All"}</span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleDownloadCsv}
            className="rounded-full bg-[#056037] text-xs font-semibold text-white hover:bg-[#044d2c]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CSV</span>
          </Button>
          {onDismiss && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              className="rounded-full text-xs text-slate-600"
            >
              Hide
            </Button>
          )}
        </div>
      </div>

      {/* Minimal Mobile Credential Cards */}
      <div className="space-y-2.5 sm:hidden">
        {credentials.map((cred) => (
          <div
            key={cred.accountId}
            className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white p-3.5"
          >
            <div className="min-w-0 space-y-0.5 text-xs">
              <p className="truncate font-bold text-[#111827]">
                {cred.panchayathName || cred.constituencyName}
              </p>
              <p className="font-mono text-[11px] text-slate-600">
                <span className="font-bold text-[#056037]">{cred.username}</span>{" "}
                · {cred.password}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => {
                navigator.clipboard.writeText(
                  `Username: ${cred.username}\nPassword: ${cred.password}\nPortal: ${portalUrlHint}`,
                );
                setCopiedId(cred.accountId);
                setTimeout(() => setCopiedId(null), 1600);
              }}
              className="shrink-0 rounded-full"
            >
              {copiedId === cred.accountId ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copiedId === cred.accountId ? "Copied" : "Copy"}</span>
            </Button>
          </div>
        ))}
      </div>

      {/* Desktop Credentials Table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200 bg-white sm:block">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[10px] uppercase text-slate-500">
            <tr>
              <th className="px-3.5 py-2.5">Scope</th>
              <th className="px-3.5 py-2.5">Username</th>
              <th className="px-3.5 py-2.5">Password</th>
              <th className="px-3.5 py-2.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {credentials.map((cred) => (
              <tr key={cred.accountId}>
                <td className="px-3.5 py-2.5 font-semibold text-[#111827]">
                  {cred.panchayathName || cred.constituencyName}
                  {cred.panchayathKind && (
                    <span className="ml-1.5 text-[10px] font-normal text-slate-500">
                      ({cred.panchayathKind})
                    </span>
                  )}
                </td>
                <td className="px-3.5 py-2.5 font-mono font-bold text-[#056037]">
                  {cred.username}
                </td>
                <td className="px-3.5 py-2.5 font-mono font-semibold text-slate-800">
                  {cred.password}
                </td>
                <td className="px-3.5 py-2.5 text-right">
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `Username: ${cred.username}\nPassword: ${cred.password}\nPortal: ${portalUrlHint}`,
                      );
                      setCopiedId(cred.accountId);
                      setTimeout(() => setCopiedId(null), 1600);
                    }}
                    className="rounded-full"
                  >
                    {copiedId === cred.accountId ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedId === cred.accountId ? "Copied" : "Copy"}</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
