"use client";

import * as React from "react";
import {
  ArrowRight,
  Download,
  Droplet,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type {
  BloodGroup,
  CommitteeMemberRecord,
} from "@/data/msf-data";
import { downloadCsvFile } from "@/lib/csv-export";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JoinModal } from "@/components/join-modal";
import {
  MemberPortrait,
  MemberProfileModal,
} from "@/components/member-profile-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";

const BLOOD_GROUPS: ("All" | BloodGroup)[] = [
  "All",
  "O+",
  "A+",
  "B+",
  "AB+",
  "O-",
  "A-",
  "B-",
  "AB-",
];

const TICKER_DOT_COLORS = [
  "#0f8a3c",
  "#eab308",
  "#e1341e",
  "#1d56d4",
  "#c026d3",
];

function stampFooterInk(stampColor: string): string {
  return stampColor.toLowerCase() === "#eab308" ? "#141414" : "#ffffff";
}

function committeeRoleRank(role: string): number {
  const r = role.toLowerCase();
  if (/president/.test(r) && !/vice/.test(r)) return 0;
  if (/general\s+secretary/.test(r)) return 1;
  if (/secretary/.test(r) && !/joint/.test(r)) return 1;
  if (/treasurer/.test(r)) return 2;
  if (/vice\s+president/.test(r)) return 3;
  if (/joint\s+secretary/.test(r)) return 4;
  return 5;
}

function StampCard({
  member,
  onSelect,
}: {
  member: CommitteeMemberRecord;
  onSelect: (member: CommitteeMemberRecord) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(member)}
      style={
        {
          "--stamp-color": member.stampColor,
          "--stamp-cut": "#ffffff",
        } as React.CSSProperties
      }
      className="stamp-perforated group flex flex-col text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
    >
      <div className="aspect-[4/4.2] w-full overflow-hidden bg-slate-200">
        <MemberPortrait member={member} />
      </div>

      <div
        style={{ color: stampFooterInk(member.stampColor) }}
        className="pt-2.5 pb-1"
      >
        <p className="truncate font-display text-xs font-extrabold uppercase tracking-wide">
          {member.name}
        </p>
        <p className="truncate font-mono text-[10px] opacity-85">
          {member.role}
        </p>
      </div>
    </button>
  );
}

export function CommitteeClient({
  initialMembers,
}: {
  initialMembers: CommitteeMemberRecord[];
}) {
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [members, setMembers] = React.useState<CommitteeMemberRecord[]>(
    initialMembers,
  );
  const [selectedMember, setSelectedMember] =
    React.useState<CommitteeMemberRecord | null>(null);

  const [searchQuery, setSearchQuery] = React.useState("");
  const [levelFilter, setLevelFilter] = React.useState<
    "all" | "district" | "constituency"
  >("all");
  const [bloodFilter, setBloodFilter] = React.useState<"All" | BloodGroup>(
    "All",
  );

  React.useEffect(() => {
    setMembers(initialMembers);
  }, [initialMembers]);

  const filteredMembers = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((m) => {
      if (levelFilter !== "all" && m.level !== levelFilter) return false;
      if (bloodFilter !== "All" && m.bloodGroup !== bloodFilter) return false;
      if (
        q &&
        !m.name.toLowerCase().includes(q) &&
        !m.constituency.toLowerCase().includes(q) &&
        !m.role.toLowerCase().includes(q) &&
        !m.phone.toLowerCase().includes(q) &&
        !m.bloodGroup.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [members, levelFilter, bloodFilter, searchQuery]);

  // Organized tiers from filtered list (President -> General Secretary -> Treasurer)
  const executiveMembers = React.useMemo(
    () =>
      filteredMembers
        .filter(
          (m) =>
            m.level === "district" &&
            !/vice president/i.test(m.role) &&
            !/joint secretary/i.test(m.role),
        )
        .sort((a, b) => committeeRoleRank(a.role) - committeeRoleRank(b.role)),
    [filteredMembers],
  );

  const vicePresidents = React.useMemo(
    () =>
      filteredMembers.filter(
        (m) => m.level === "district" && /vice president/i.test(m.role),
      ),
    [filteredMembers],
  );

  const jointSecretaries = React.useMemo(
    () =>
      filteredMembers.filter(
        (m) => m.level === "district" && /joint secretary/i.test(m.role),
      ),
    [filteredMembers],
  );

  const constituencyMembers = React.useMemo(
    () =>
      filteredMembers
        .filter((m) => m.level === "constituency")
        .sort((a, b) => {
          const constCmp = a.constituency.localeCompare(b.constituency);
          if (constCmp !== 0) return constCmp;
          return committeeRoleRank(a.role) - committeeRoleRank(b.role);
        }),
    [filteredMembers],
  );

  // Strictly 3 images in the top banner collage (President, General Secretary, Treasurer)
  const bannerImages = React.useMemo(() => {
    const topDistrict = members
      .filter(
        (m) =>
          m.level === "district" &&
          !/vice president/i.test(m.role) &&
          !/joint secretary/i.test(m.role),
      )
      .sort((a, b) => committeeRoleRank(a.role) - committeeRoleRank(b.role));
    const orderedFallback = [...members].sort(
      (a, b) => committeeRoleRank(a.role) - committeeRoleRank(b.role),
    );
    return (topDistrict.length >= 3 ? topDistrict : orderedFallback).slice(0, 3);
  }, [members]);

  const tickerList = React.useMemo(
    () =>
      [...members]
        .sort((a, b) => committeeRoleRank(a.role) - committeeRoleRank(b.role))
        .slice(0, 22),
    [members],
  );

  return (
    <div className="min-h-dvh bg-white text-[#141414]">
      <SiteHeader onOpenJoin={() => setJoinOpen(true)} />

      {/* 1. Editorial Warm-Cream Collage Hero (Strictly 3 Images) */}
      <section className="overflow-x-clip bg-[#faf7ec] px-4 pt-8 pb-12 text-[#141414] sm:px-8 sm:pt-12 sm:pb-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-vaaka text-[2.6rem] leading-[1.12] font-normal tracking-normal text-[#141414] sm:text-6xl lg:text-[4.75rem]">
              <span className="block">എം എസ് എഫ്</span>
              <span className="block">മലപ്പുറം</span>
              <span className="block text-[#056037]">ജില്ലാ കമ്മിറ്റി</span>
            </h1>

            <p className="mt-5 text-base font-semibold text-slate-700 sm:text-lg">
              District executive &amp; 16 assembly constituencies across Malappuram.
            </p>
          </div>

          {/* Right Collage: Strictly 3 Postage-Stamp Images */}
          <div className="relative mx-auto flex w-full max-w-md flex-col items-center justify-center lg:col-span-6 lg:max-w-lg">
            {bannerImages.length === 0 ? (
              <Card className="gap-0 rounded-3xl border-2 border-dashed border-[#141414]/25 bg-white/70 px-8 py-12 text-center shadow-none">
                <p className="font-display text-lg font-extrabold text-[#141414]">
                  Committee Directory Ready
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  District &amp; 16 constituency office bearers directory across Malappuram.
                </p>
              </Card>
            ) : (
              <>
            <div className="flex items-center justify-center gap-4 sm:gap-10">
              {bannerImages[0] && (
                <button
                  type="button"
                  onClick={() => setSelectedMember(bannerImages[0])}
                  style={
                    {
                      "--stamp-color": "#ffffff",
                      "--stamp-cut": "#faf7ec",
                    } as React.CSSProperties
                  }
                  className="stamp-perforated w-28 -rotate-6 text-left shadow-xl transition hover:scale-105 sm:w-44"
                >
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-slate-200">
                    <MemberPortrait member={bannerImages[0]} />
                  </div>
                </button>
              )}

              {bannerImages[1] && (
                <button
                  type="button"
                  onClick={() => setSelectedMember(bannerImages[1])}
                  style={
                    {
                      "--stamp-color": "#ffffff",
                      "--stamp-cut": "#faf7ec",
                    } as React.CSSProperties
                  }
                  className="stamp-perforated w-28 translate-y-3 rotate-6 text-left shadow-xl transition hover:scale-105 sm:w-44 sm:translate-y-4"
                >
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-slate-200">
                    <MemberPortrait member={bannerImages[1]} />
                  </div>
                </button>
              )}
            </div>

            {bannerImages[2] && (
              <div className="-mt-3 sm:-mt-4">
                <button
                  type="button"
                  onClick={() => setSelectedMember(bannerImages[2])}
                  style={
                    {
                      "--stamp-color": "#ffffff",
                      "--stamp-cut": "#faf7ec",
                    } as React.CSSProperties
                  }
                  className="stamp-perforated w-28 -rotate-2 text-left shadow-2xl transition hover:scale-105 sm:w-44"
                >
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-slate-200">
                    <MemberPortrait member={bannerImages[2]} />
                  </div>
                </button>
              </div>
            )}

            {/* Postmark Stamp Overlay Seal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[46%] left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#141414]/45 bg-[#faf7ec]/80 text-center font-mono text-[9px] font-bold uppercase tracking-widest text-[#141414]/75 backdrop-blur-[1px]"
            >
              <span>MSF MLP</span>
              <span className="my-0.5 h-px w-12 bg-[#141414]/35" />
              <span>16 BLOCKS</span>
            </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. Dark Horizontal Scrolling Name Marquee */}
      {tickerList.length > 0 && (
        <div
          aria-label="Committee members ticker"
          className="overflow-hidden bg-[#161616] py-3.5 text-white"
        >
          <div className="animate-marquee flex w-max items-center whitespace-nowrap">
            {[...tickerList, ...tickerList].map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => setSelectedMember(item)}
                className="inline-flex items-center gap-4 px-3 font-display text-xs font-semibold tracking-wide text-white/90 transition hover:text-[#f5cf00] sm:text-sm"
              >
                <span>{item.name}</span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor:
                      TICKER_DOT_COLORS[idx % TICKER_DOT_COLORS.length],
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. White Search Bar + Organized Committee Sections */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="mb-10 flex flex-col gap-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-xl">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Looking for someone? Type a name, constituency or blood group"
                aria-label="Search committee profiles"
                className="h-auto w-full rounded-full border-2 border-[#161616] bg-white py-3 pr-5 pl-11 text-sm text-[#141414] placeholder:text-slate-400 focus-visible:ring-[#056037]/25"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-slate-600">
                <strong className="font-bold text-[#141414]">
                  {filteredMembers.length}
                </strong>{" "}
                of {members.length} leaders
              </span>

              {(() => {
                const activeCount =
                  (levelFilter !== "all" ? 1 : 0) +
                  (bloodFilter !== "All" ? 1 : 0);
                return (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant={activeCount > 0 ? "default" : "outline"}
                        className={`h-auto rounded-full px-4 py-2 text-xs font-bold ${
                          activeCount > 0
                            ? "bg-[#161616] text-white hover:bg-[#161616]/90"
                            : "border-2 border-[#161616] bg-white text-[#141414] hover:bg-slate-50"
                        }`}
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Filters</span>
                        {activeCount > 0 && (
                          <Badge className="ml-0.5 bg-[#fde01c] px-1.5 py-0 font-mono text-[10px] font-extrabold text-[#141414] hover:bg-[#fde01c]">
                            {activeCount}
                          </Badge>
                        )}
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent
                      align="end"
                      className="w-[min(90vw,22rem)] space-y-4 rounded-2xl border-slate-200 bg-white p-4 text-[#141414] shadow-xl"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-extrabold">
                          Filter Committee
                        </span>
                        {activeCount > 0 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={() => {
                              setLevelFilter("all");
                              setBloodFilter("All");
                            }}
                            className="h-auto gap-1 px-2 py-1 text-[11px] font-semibold text-slate-500 hover:text-[#141414]"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                            <span>Reset</span>
                          </Button>
                        )}
                      </div>

                      <div className="space-y-2">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Committee Level
                        </p>
                        <div
                          className="flex flex-wrap gap-1.5"
                          role="group"
                          aria-label="Filter committee level"
                        >
                          {[
                            { key: "all", label: "All Members" },
                            { key: "district", label: "District Committee" },
                            { key: "constituency", label: "16 Constituencies" },
                          ].map((tab) => (
                            <Button
                              key={tab.key}
                              type="button"
                              variant={
                                levelFilter === tab.key ? "default" : "outline"
                              }
                              aria-pressed={levelFilter === tab.key}
                              onClick={() =>
                                setLevelFilter(
                                  tab.key as
                                    | "all"
                                    | "district"
                                    | "constituency",
                                )
                              }
                              className={`h-auto rounded-full px-3 py-1.5 text-xs font-bold ${
                                levelFilter === tab.key
                                  ? "bg-[#161616] text-white hover:bg-[#161616]/90"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:bg-white hover:text-[#141414]"
                              }`}
                            >
                              {tab.label}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <Separator className="bg-slate-100" />

                      <div className="space-y-2">
                        <p className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          <Droplet
                            className="h-3 w-3 text-rose-600"
                            aria-hidden="true"
                          />
                          <span>Blood Group</span>
                        </p>
                        <div
                          className="flex flex-wrap gap-1.5"
                          role="group"
                          aria-label="Filter by blood group"
                        >
                          {BLOOD_GROUPS.map((bg) => (
                            <Button
                              key={bg}
                              type="button"
                              variant={
                                bloodFilter === bg ? "destructive" : "outline"
                              }
                              aria-pressed={bloodFilter === bg}
                              onClick={() => setBloodFilter(bg)}
                              className={`h-auto rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                                bloodFilter === bg
                                  ? "bg-[#e1341e] text-white hover:bg-[#e1341e]/90"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:bg-white"
                              }`}
                            >
                              {bg}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                );
              })()}

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={filteredMembers.length === 0}
                onClick={() =>
                  downloadCsvFile(
                    "msf-malappuram-committee-directory.csv",
                    [
                      "Name",
                      "Role",
                      "Level",
                      "Constituency",
                      "Panchayath",
                      "Unit Name",
                      "Higher Position",
                      "Blood Group",
                      "Phone",
                      "Email",
                      "QR ID",
                    ],
                    filteredMembers.map((m) => [
                      m.name,
                      m.role,
                      m.level,
                      m.constituency,
                      m.panchayath || "",
                      m.unitName || "",
                      m.higherPosition || "",
                      m.bloodGroup || "",
                      m.phone || "",
                      m.email || "",
                      m.qrCodeId,
                    ]),
                  )
                }
                className="h-auto rounded-full border-2 border-[#161616] bg-white px-4 py-2 text-xs font-bold text-[#141414] hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CSV</span>
              </Button>
            </div>
          </div>
        </div>

        {filteredMembers.length === 0 ? (
          <Card className="gap-0 rounded-3xl border-dashed border-slate-300 p-12 text-center shadow-none">
            {members.length === 0 ? (
              <>
                <p className="font-display text-xl font-bold">
                  No committee members added yet.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  District and constituency office-bearer profiles will appear here soon.
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-xl font-bold">
                  No committee member matches your search.
                </p>
                <Button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setLevelFilter("all");
                    setBloodFilter("All");
                  }}
                  className="mx-auto mt-4 h-auto rounded-full bg-[#161616] px-5 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  Reset filters
                </Button>
              </>
            )}
          </Card>
        ) : (
          <div className="space-y-14">
            {/* Section A: President, General Secretary, Treasurer */}
            {executiveMembers.length > 0 && (
              <section aria-labelledby="exec-heading">
                <div className="mb-5 flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <h2
                    id="exec-heading"
                    className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
                  >
                    President, General Secretary &amp; Treasurer
                  </h2>
                  <span className="font-mono text-xs text-slate-500">
                    {executiveMembers.length} office bearers
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {executiveMembers.map((member) => (
                    <StampCard
                      key={member.id}
                      member={member}
                      onSelect={setSelectedMember}
                    />
                  ))}

                  <Card className="col-span-2 justify-between gap-0 rounded-2xl border-transparent bg-[#d92d20] p-6 text-white shadow-sm lg:col-span-3">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
                        MSF Malappuram Secretariat
                      </p>
                      <h3 className="mt-2 font-display text-2xl leading-tight font-extrabold sm:text-3xl">
                        Meet &amp; connect in person.
                      </h3>
                      <p className="mt-1.5 text-xs text-white/85">
                        Tap any stamp card to view full contact, blood group &amp; unique QR ID.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <Button
                        type="button"
                        onClick={() => setJoinOpen(true)}
                        className="h-auto rounded-full bg-white px-4 py-2 text-xs font-bold text-[#141414] hover:bg-white/90"
                      >
                        <span>Register now</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </Card>
                </div>
              </section>
            )}

            {/* Section B: Vice Presidents (10) */}
            {vicePresidents.length > 0 && (
              <section aria-labelledby="vp-heading">
                <div className="mb-5 flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <h2
                    id="vp-heading"
                    className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
                  >
                    Vice Presidents
                  </h2>
                  <span className="font-mono text-xs text-slate-500">
                    {vicePresidents.length} members
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {vicePresidents.map((member) => (
                    <StampCard
                      key={member.id}
                      member={member}
                      onSelect={setSelectedMember}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Section C: Joint Secretaries (9) */}
            {jointSecretaries.length > 0 && (
              <section aria-labelledby="js-heading">
                <div className="mb-5 flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <h2
                    id="js-heading"
                    className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
                  >
                    Joint Secretaries
                  </h2>
                  <span className="font-mono text-xs text-slate-500">
                    {jointSecretaries.length} members
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {jointSecretaries.map((member) => (
                    <StampCard
                      key={member.id}
                      member={member}
                      onSelect={setSelectedMember}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Section D: Constituency Committees (President, Secretary, Treasurer across 16 blocks) */}
            {constituencyMembers.length > 0 && (
              <section aria-labelledby="const-heading">
                <div className="mb-5 flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <h2
                    id="const-heading"
                    className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
                  >
                    16 Constituency Committees
                  </h2>
                  <span className="font-mono text-xs text-slate-500">
                    {constituencyMembers.length} office bearers
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {constituencyMembers.map((member) => (
                    <StampCard
                      key={member.id}
                      member={member}
                      onSelect={setSelectedMember}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <SiteFooter />

      <MemberProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />

      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}
