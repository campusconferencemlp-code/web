(()=>{"use strict";module.exports=["[project]/app/committee/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CommitteePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$droplet$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Droplet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/droplet.mjs [app-ssr] (ecmascript) <export default as Droplet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.mjs [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.mjs [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/msf-emblem.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/msf-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site-header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site-footer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$join$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/join-modal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const BLOOD_GROUPS = [
    "All",
    "O+",
    "A+",
    "B+",
    "AB+",
    "O-",
    "A-",
    "B-",
    "AB-"
];
const ZONES = [
    "All",
    "North",
    "Central",
    "Coastal",
    "East"
];
function initialsOf(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p)=>p[0]?.toUpperCase() ?? "").join("");
}
function PortraitAvatar({ name, accentColor, size = "lg" }) {
    const dims = size === "lg" ? "h-18 w-18 rounded-2xl text-lg" : "h-12 w-12 rounded-xl text-sm";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "img",
        "aria-label": `Portrait avatar of ${name}`,
        style: {
            background: `linear-gradient(135deg, ${accentColor}, #0b101b)`
        },
        className: `relative flex shrink-0 items-center justify-center overflow-hidden font-display font-bold text-white shadow-sm ring-2 ring-white/20 ${dims}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                "aria-hidden": "true",
                viewBox: "0 0 64 64",
                className: "absolute inset-0 h-full w-full opacity-20",
                fill: "currentColor",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "32",
                        cy: "23",
                        r: "11"
                    }, void 0, false, {
                        fileName: "[project]/app/committee/page.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 58c2-11 10-17 20-17s18 6 20 17"
                    }, void 0, false, {
                        fileName: "[project]/app/committee/page.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative z-10",
                children: initialsOf(name)
            }, void 0, false, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/committee/page.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
function CommitteePage() {
    const [joinOpen, setJoinOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [joinConstituency, setJoinConstituency] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("Malappuram");
    const [searchQuery, setSearchQuery] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("");
    const [bloodFilter, setBloodFilter] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("All");
    const [zoneFilter, setZoneFilter] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("All");
    const q = searchQuery.trim().toLowerCase();
    const filteredDistrict = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"](()=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DISTRICT_COMMITTEE"].filter((m)=>{
            if (bloodFilter !== "All" && m.bloodGroup !== bloodFilter) return false;
            if (q && !m.name.toLowerCase().includes(q) && !m.role.toLowerCase().includes(q) && !m.constituency.toLowerCase().includes(q) && !m.phone.toLowerCase().includes(q)) {
                return false;
            }
            return true;
        });
    }, [
        bloodFilter,
        q
    ]);
    const filteredConstituencies = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"](()=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONSTITUENCY_COMMITTEES"].filter((group)=>{
            if (zoneFilter !== "All" && group.zone !== zoneFilter) return false;
            if (bloodFilter !== "All") {
                const hasMatch = group.officers.some((o)=>o.bloodGroup === bloodFilter);
                if (!hasMatch) return false;
            }
            if (q) {
                const matchGroup = group.name.toLowerCase().includes(q);
                const matchOfficer = group.officers.some((o)=>o.name.toLowerCase().includes(q) || o.role.toLowerCase().includes(q) || o.phone.toLowerCase().includes(q));
                if (!matchGroup && !matchOfficer) return false;
            }
            return true;
        });
    }, [
        zoneFilter,
        bloodFilter,
        q
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SiteHeader"], {
                onOpenJoin: ()=>setJoinOpen(true)
            }, void 0, false, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b border-white/10 bg-[#0b101b] px-5 py-14 text-white sm:px-8 lg:py-18",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-7xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f5cf00]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/app/committee/page.tsx",
                                    lineNumber: 132,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Leadership & Emergency Blood Roster"
                                }, void 0, false, {
                                    fileName: "[project]/app/committee/page.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/committee/page.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "mt-3 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl",
                            children: "District & Constituency Committees"
                        }, void 0, false, {
                            fileName: "[project]/app/committee/page.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base",
                            children: "Direct directory of MSF Malappuram District Committee office bearers and all 16 Assembly Constituency Presidents, Secretaries, and Treasurers — complete with contact numbers and blood group filters."
                        }, void 0, false, {
                            fileName: "[project]/app/committee/page.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-8 flex flex-col gap-4 rounded-3xl border border-white/15 bg-white/5 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative w-full lg:max-w-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/60",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/app/committee/page.tsx",
                                            lineNumber: 145,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "search",
                                            value: searchQuery,
                                            onChange: (e)=>setSearchQuery(e.target.value),
                                            placeholder: "Search leader name, constituency, phone...",
                                            "aria-label": "Search committee members",
                                            className: "w-full rounded-full border border-white/20 bg-black/35 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#f5cf00]"
                                        }, void 0, false, {
                                            fileName: "[project]/app/committee/page.tsx",
                                            lineNumber: 149,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/committee/page.tsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mr-1 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-white/70",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$droplet$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Droplet$3e$__["Droplet"], {
                                                    className: "h-3.5 w-3.5 text-rose-400",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/committee/page.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 17
                                                }, this),
                                                "Blood Group:"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/committee/page.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, this),
                                        BLOOD_GROUPS.map((bg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-pressed": bloodFilter === bg,
                                                onClick: ()=>setBloodFilter(bg),
                                                className: `rounded-full px-3 py-1 font-mono text-xs font-semibold transition ${bloodFilter === bg ? "bg-[#f5cf00] text-[#0d1117]" : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/15"}`,
                                                children: bg
                                            }, bg, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 165,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/committee/page.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/committee/page.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/committee/page.tsx",
                    lineNumber: 130,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "mx-auto max-w-7xl space-y-18 px-5 py-14 sm:px-8 lg:py-18",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        "aria-labelledby": "district-committee-heading",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-8 flex flex-wrap items-end justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                                children: "Executive Office Bearers"
                                            }, void 0, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 189,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                id: "district-committee-heading",
                                                className: "mt-1.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl",
                                                children: "Full District Committee"
                                            }, void 0, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 192,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/committee/page.tsx",
                                        lineNumber: 188,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-xs text-[var(--ink-secondary)]",
                                        children: [
                                            "Showing ",
                                            filteredDistrict.length,
                                            " of ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DISTRICT_COMMITTEE"].length,
                                            " members"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/committee/page.tsx",
                                        lineNumber: 199,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/committee/page.tsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            filteredDistrict.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-8 text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-semibold",
                                    children: "No district committee member matches the current search or blood group filter."
                                }, void 0, false, {
                                    fileName: "[project]/app/committee/page.tsx",
                                    lineNumber: 206,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/committee/page.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
                                children: filteredDistrict.map((member)=>{
                                    const telHref = `tel:${member.phone.replace(/\s+/g, "")}`;
                                    const waDigits = member.phone.replace(/\D/g, "");
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "msf-card flex flex-col justify-between rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-5 shadow-xs transition hover:border-[var(--brand-emerald)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PortraitAvatar, {
                                                        name: member.name,
                                                        accentColor: member.accentColor,
                                                        size: "lg"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 221,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "min-w-0 flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-start justify-between gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--brand-emerald)]",
                                                                        children: member.constituency
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 229,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "inline-flex items-center gap-1 rounded-full bg-rose-500/12 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-700 dark:text-rose-300",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$droplet$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Droplet$3e$__["Droplet"], {
                                                                                className: "h-3 w-3",
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/committee/page.tsx",
                                                                                lineNumber: 233,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            member.bloodGroup
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 232,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 228,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mt-2 truncate text-xl font-bold tracking-tight",
                                                                children: member.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 238,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-medium text-[var(--ink-secondary)]",
                                                                children: member.role
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 241,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: telHref,
                                                                className: "mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--brand-emerald)]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                                        className: "h-3.5 w-3.5",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 249,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: member.phone
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 250,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 245,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 227,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 220,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-5 flex items-center justify-between gap-2 border-t border-[var(--surface-border)] pt-3.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-[11px] text-[var(--ink-secondary)]",
                                                        children: "Connect"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: telHref,
                                                                "aria-label": `Call ${member.name}`,
                                                                className: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink-secondary)] transition hover:border-[var(--brand-emerald)] hover:text-[var(--brand-emerald)]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/committee/page.tsx",
                                                                    lineNumber: 266,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 261,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: `https://wa.me/${waDigits}`,
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                "aria-label": `WhatsApp ${member.name}`,
                                                                className: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink-secondary)] transition hover:border-emerald-600 hover:text-emerald-600",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                                    className: "h-3.5 w-3.5",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/committee/page.tsx",
                                                                    lineNumber: 275,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 268,
                                                                columnNumber: 25
                                                            }, this),
                                                            member.instagram && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: member.instagram,
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                "aria-label": `Instagram of ${member.name}`,
                                                                className: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink-secondary)] transition hover:border-pink-600 hover:text-pink-600",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["InstagramIcon"], {
                                                                    className: "h-3.5 w-3.5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/committee/page.tsx",
                                                                    lineNumber: 285,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 278,
                                                                columnNumber: 27
                                                            }, this),
                                                            member.facebook && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: member.facebook,
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                "aria-label": `Facebook of ${member.name}`,
                                                                className: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink-secondary)] transition hover:border-blue-600 hover:text-blue-600",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FacebookIcon"], {
                                                                    className: "h-3.5 w-3.5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/committee/page.tsx",
                                                                    lineNumber: 296,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 289,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 260,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 256,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, member.id, true, {
                                        fileName: "[project]/app/committee/page.tsx",
                                        lineNumber: 216,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/committee/page.tsx",
                                lineNumber: 211,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/committee/page.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        "aria-labelledby": "constituency-committee-heading",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                                children: "16 Assembly Constituencies"
                                            }, void 0, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 312,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                id: "constituency-committee-heading",
                                                className: "mt-1.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl",
                                                children: "Constituency Committee Office Bearers"
                                            }, void 0, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 315,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm text-[var(--ink-secondary)]",
                                                children: "President, Secretary, and Treasurer directory across every assembly constituency in Malappuram district."
                                            }, void 0, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/committee/page.tsx",
                                        lineNumber: 311,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-2",
                                        role: "group",
                                        "aria-label": "Filter by zone",
                                        children: ZONES.map((z)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-pressed": zoneFilter === z,
                                                onClick: ()=>setZoneFilter(z),
                                                className: `rounded-full px-4 py-1.5 text-xs font-semibold transition ${zoneFilter === z ? "bg-[var(--brand-emerald)] text-white" : "border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"}`,
                                                children: [
                                                    z,
                                                    " Zone"
                                                ]
                                            }, z, true, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 328,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/committee/page.tsx",
                                        lineNumber: 326,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/committee/page.tsx",
                                lineNumber: 310,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
                                children: filteredConstituencies.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        "aria-label": `${group.name} Constituency Committee`,
                                        className: "msf-card rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--surface-border)] pb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-emerald)]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                                        className: "h-3.5 w-3.5",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 355,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    group.zone,
                                                                    " Zone"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 354,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mt-0.5 text-2xl font-bold tracking-tight",
                                                                children: [
                                                                    group.name,
                                                                    " Constituency"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 358,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 353,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>{
                                                            setJoinConstituency(group.name);
                                                            setJoinOpen(true);
                                                        },
                                                        className: "rounded-full bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-emerald)] transition hover:bg-[var(--brand-emerald)] hover:text-white",
                                                        children: [
                                                            "Join ",
                                                            group.name
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 363,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 352,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: group.officers.filter((o)=>bloodFilter === "All" || o.bloodGroup === bloodFilter).map((officer)=>{
                                                    const telHref = `tel:${officer.phone.replace(/\s+/g, "")}`;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-3.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PortraitAvatar, {
                                                                        name: officer.name,
                                                                        accentColor: officer.accentColor,
                                                                        size: "sm"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 388,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "inline-block rounded bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--brand-emerald)]",
                                                                                children: officer.role
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/committee/page.tsx",
                                                                                lineNumber: 394,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "mt-0.5 font-display text-base font-bold",
                                                                                children: officer.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/committee/page.tsx",
                                                                                lineNumber: 397,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 393,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 387,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap items-center gap-2.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                        href: telHref,
                                                                        className: "inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-3 py-1 font-mono text-xs font-medium hover:border-[var(--brand-emerald)]",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                                                className: "h-3 w-3",
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/committee/page.tsx",
                                                                                lineNumber: 408,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: officer.phone
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/committee/page.tsx",
                                                                                lineNumber: 409,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 404,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "inline-flex items-center gap-1 rounded-full bg-rose-500/12 px-2.5 py-1 font-mono text-xs font-bold text-rose-700 dark:text-rose-300",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$droplet$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Droplet$3e$__["Droplet"], {
                                                                                className: "h-3 w-3",
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/committee/page.tsx",
                                                                                lineNumber: 412,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            officer.bloodGroup
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/committee/page.tsx",
                                                                        lineNumber: 411,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/committee/page.tsx",
                                                                lineNumber: 403,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, officer.id, true, {
                                                        fileName: "[project]/app/committee/page.tsx",
                                                        lineNumber: 383,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/app/committee/page.tsx",
                                                lineNumber: 375,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, group.id, true, {
                                        fileName: "[project]/app/committee/page.tsx",
                                        lineNumber: 347,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/committee/page.tsx",
                                lineNumber: 345,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/committee/page.tsx",
                        lineNumber: 309,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2d$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SiteFooter"], {}, void 0, false, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 426,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$join$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JoinModal"], {
                open: joinOpen,
                onClose: ()=>setJoinOpen(false),
                defaultConstituency: joinConstituency
            }, void 0, false, {
                fileName: "[project]/app/committee/page.tsx",
                lineNumber: 428,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/committee/page.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
}),"[project]/components/join-modal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "JoinModal",
    ()=>JoinModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/msf-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function JoinModal({ open, onClose, defaultConstituency = "Malappuram", defaultWing = "College Unit" }) {
    const dialogRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const formRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const titleId = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"]();
    const [constituency, setConstituency] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](defaultConstituency);
    const [wing, setWing] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](defaultWing);
    const [receipt, setReceipt] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](null);
    const [liveAnnouncement, setLiveAnnouncement] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("");
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        setConstituency(defaultConstituency);
    }, [
        defaultConstituency
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        setWing(defaultWing);
    }, [
        defaultWing
    ]);
    // Open/close native <dialog> via showModal() / close()
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            setReceipt(null);
            formRef.current?.reset();
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [
        open
    ]);
    // Handle native close + reset returnValue + closedby="any" fallback
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const dialog = dialogRef.current;
        if (!dialog) return;
        const handleClose = ()=>{
            dialog.returnValue = "";
            onClose();
        };
        dialog.addEventListener("close", handleClose);
        // Mandatory fallback for browsers without native dialog.closedBy (e.g. Safari)
        let cleanupOutside;
        if (!("closedBy" in HTMLDialogElement.prototype)) {
            let pressedOutside = false;
            const isOutside = (e)=>{
                const r = dialog.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            const onPointerDown = (e)=>{
                pressedOutside = isOutside(e);
            };
            const onPointerUp = (e)=>{
                if (pressedOutside && isOutside(e)) dialog.close();
                pressedOutside = false;
            };
            dialog.addEventListener("pointerdown", onPointerDown);
            dialog.addEventListener("pointerup", onPointerUp);
            cleanupOutside = ()=>{
                dialog.removeEventListener("pointerdown", onPointerDown);
                dialog.removeEventListener("pointerup", onPointerUp);
            };
        }
        return ()=>{
            dialog.removeEventListener("close", handleClose);
            cleanupOutside?.();
        };
    }, [
        onClose
    ]);
    // Sync ARIA invalid/describedby state after interaction (matching :user-invalid)
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const form = formRef.current;
        if (!form) return;
        const dirtyState = new WeakMap();
        const supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
        let announceTimer;
        const linkError = (el, shown)=>{
            const errorId = el.dataset.error;
            if (!errorId) return;
            const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id)=>id && id !== errorId);
            if (shown) ids.push(errorId);
            if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
            else el.removeAttribute("aria-describedby");
        };
        const syncControl = (control, shouldAnnounce)=>{
            const valid = control.validity.valid;
            if (!supportsUserInvalid) {
                control.classList.toggle("user-invalid-fallback", !valid);
                control.classList.toggle("user-valid-fallback", valid);
            }
            control.setAttribute("aria-invalid", valid ? "false" : "true");
            linkError(control, !valid);
            if (!valid && shouldAnnounce && control.dataset.error) {
                const errorEl = document.getElementById(control.dataset.error);
                const msg = errorEl?.textContent?.trim();
                if (msg) {
                    clearTimeout(announceTimer);
                    setLiveAnnouncement("");
                    announceTimer = setTimeout(()=>setLiveAnnouncement(msg), 350);
                }
            } else if (valid) {
                setLiveAnnouncement("");
            }
        };
        form.querySelectorAll("input, select").forEach((el)=>{
            el.setAttribute("aria-invalid", "false");
            linkError(el, false);
        });
        const onBlur = (e)=>{
            const target = e.target;
            if (!target.matches?.("input, select")) return;
            const st = dirtyState.get(target) || {
                hasInteracted: false,
                hasBlurred: false
            };
            st.hasBlurred = true;
            dirtyState.set(target, st);
            if (st.hasInteracted) syncControl(target, true);
        };
        const onInputOrChange = (e)=>{
            const target = e.target;
            if (!target.matches?.("input, select")) return;
            const st = dirtyState.get(target) || {
                hasInteracted: false,
                hasBlurred: false
            };
            st.hasInteracted = true;
            dirtyState.set(target, st);
            if (st.hasBlurred || e.type === "change") {
                syncControl(target, e.type === "change");
            }
        };
        const onInvalid = (e)=>{
            const target = e.target;
            if (!target.matches?.("input, select")) return;
            dirtyState.set(target, {
                hasInteracted: true,
                hasBlurred: true
            });
            syncControl(target, false);
        };
        form.addEventListener("blur", onBlur, true);
        form.addEventListener("input", onInputOrChange);
        form.addEventListener("change", onInputOrChange);
        form.addEventListener("invalid", onInvalid, true);
        return ()=>{
            clearTimeout(announceTimer);
            form.removeEventListener("blur", onBlur, true);
            form.removeEventListener("input", onInputOrChange);
            form.removeEventListener("change", onInputOrChange);
            form.removeEventListener("invalid", onInvalid, true);
        };
    }, [
        receipt
    ]);
    const handleSubmit = (e)=>{
        e.preventDefault();
        const form = e.currentTarget;
        if (!form.checkValidity()) {
            const firstInvalid = form.querySelector(":invalid") ?? undefined;
            firstInvalid?.focus();
            return;
        }
        const fd = new FormData(form);
        const name = String(fd.get("fullName") || "").trim();
        const campus = String(fd.get("campus") || "").trim();
        const selConstituency = String(fd.get("constituency") || constituency);
        const selWing = String(fd.get("wing") || wing);
        const code = Math.floor(1000 + Math.random() * 9000);
        setReceipt({
            name,
            campus,
            constituency: selConstituency,
            wing: selWing,
            referenceId: `MSF-MLP-${code}`
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-live": "polite",
                className: "visually-hidden",
                children: liveAnnouncement
            }, void 0, false, {
                fileName: "[project]/components/join-modal.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialogRef,
                ...{
                    closedby: "any"
                },
                "aria-labelledby": titleId,
                className: "w-full rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-0 text-[var(--ink-primary)] shadow-2xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start justify-between gap-4 border-b border-[var(--surface-border)] px-6 py-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                        children: "MSF Malappuram District Committee"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        id: titleId,
                                        className: "mt-1 text-xl font-bold tracking-tight",
                                        children: receipt ? "Enrollment Request Recorded" : "Join a Campus or Constituency Unit"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 252,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 248,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                method: "dialog",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    "aria-label": "Close membership dialog",
                                    className: "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink-secondary)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 265,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/join-modal.tsx",
                                    lineNumber: 260,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 259,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/join-modal.tsx",
                        lineNumber: 247,
                        columnNumber: 9
                    }, this),
                    receipt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-5 p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start gap-3.5 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-muted)] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                        className: "mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-emerald)]",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 273,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-1 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-semibold",
                                                children: [
                                                    "Welcome, ",
                                                    receipt.name,
                                                    ". Your unit inquiry is ready."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 278,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[var(--ink-secondary)]",
                                                children: [
                                                    "The ",
                                                    receipt.constituency,
                                                    " committee coordinator for",
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-medium text-[var(--ink-primary)]",
                                                        children: receipt.wing
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "will connect with your unit at ",
                                                    receipt.campus,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 281,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 277,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 272,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "grid grid-cols-2 gap-3 rounded-2xl border border-[var(--surface-border)] p-4 text-xs",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-[var(--ink-secondary)]",
                                                children: "Reference ID"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 293,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "mt-0.5 font-mono font-semibold",
                                                children: receipt.referenceId
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 294,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 292,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-[var(--ink-secondary)]",
                                                children: "Constituency"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 299,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "mt-0.5 font-semibold",
                                                children: receipt.constituency
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 300,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 298,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 291,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-end gap-3 pt-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    method: "dialog",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "rounded-xl bg-[var(--brand-emerald)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-emerald-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                        children: "Done"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 306,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/join-modal.tsx",
                                    lineNumber: 305,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 304,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/join-modal.tsx",
                        lineNumber: 271,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        ref: formRef,
                        onSubmit: handleSubmit,
                        noValidate: true,
                        className: "space-y-4 p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "msf-full-name",
                                        className: "block text-sm font-semibold",
                                        children: "Student Full Name"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 323,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        id: "msf-name-hint",
                                        className: "mt-0.5 block text-xs text-[var(--ink-secondary)]",
                                        children: "Enter at least 2 characters as on campus ID."
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 329,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "msf-full-name",
                                        name: "fullName",
                                        type: "text",
                                        required: true,
                                        minLength: 2,
                                        autoFocus: true,
                                        autoComplete: "name",
                                        "aria-describedby": "msf-name-hint",
                                        "data-error": "msf-name-error",
                                        placeholder: "e.g., Muhammed Fasil P.",
                                        className: "msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 335,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        id: "msf-name-error",
                                        className: "msf-error-msg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                className: "h-4 w-4 shrink-0",
                                                role: "img",
                                                "aria-label": "Error"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 349,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Please enter your full name (minimum 2 characters)."
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 354,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 348,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 322,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "msf-email",
                                                className: "block text-sm font-semibold",
                                                children: "Email Address"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 360,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                id: "msf-email-hint",
                                                className: "mt-0.5 block text-xs text-[var(--ink-secondary)]",
                                                children: "Format: student@domain.com"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 366,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "msf-email",
                                                name: "email",
                                                type: "email",
                                                required: true,
                                                autoComplete: "email",
                                                "aria-describedby": "msf-email-hint",
                                                "data-error": "msf-email-error",
                                                placeholder: "you@campus.edu.in",
                                                className: "msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 372,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                id: "msf-email-error",
                                                className: "msf-error-msg",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                        className: "h-4 w-4 shrink-0",
                                                        role: "img",
                                                        "aria-label": "Error"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 384,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Enter an email address in the format you@domain.com."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 389,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 383,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 359,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "msf-constituency",
                                                className: "block text-sm font-semibold",
                                                children: "Constituency"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 394,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-0.5 block text-xs text-[var(--ink-secondary)]",
                                                children: "Select Malappuram block"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 400,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                id: "msf-constituency",
                                                name: "constituency",
                                                required: true,
                                                value: constituency,
                                                onChange: (e)=>setConstituency(e.target.value),
                                                className: "msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONSTITUENCY_COMMITTEES"].map((unit)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: unit.name,
                                                        children: [
                                                            unit.name,
                                                            " (",
                                                            unit.zone,
                                                            ")"
                                                        ]
                                                    }, unit.id, true, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 412,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 403,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 393,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 358,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "msf-campus",
                                                className: "block text-sm font-semibold",
                                                children: "College or School Name"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 422,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                id: "msf-campus-hint",
                                                className: "mt-0.5 block text-xs text-[var(--ink-secondary)]",
                                                children: "Your current campus or HSS"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 428,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "msf-campus",
                                                name: "campus",
                                                type: "text",
                                                required: true,
                                                minLength: 3,
                                                "aria-describedby": "msf-campus-hint",
                                                "data-error": "msf-campus-error",
                                                placeholder: "e.g., PSMO College Tirurangadi",
                                                className: "msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 434,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                id: "msf-campus-error",
                                                className: "msf-error-msg",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                        className: "h-4 w-4 shrink-0",
                                                        role: "img",
                                                        "aria-label": "Error"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 446,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Enter the name of your school or college."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 451,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 445,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 421,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "msf-wing",
                                                className: "block text-sm font-semibold",
                                                children: "Preferred Wing"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 456,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-0.5 block text-xs text-[var(--ink-secondary)]",
                                                children: "Student wing or desk"
                                            }, void 0, false, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 462,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                id: "msf-wing",
                                                name: "wing",
                                                value: wing,
                                                onChange: (e)=>setWing(e.target.value),
                                                className: "msf-input mt-1.5 w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "College Unit",
                                                        children: "College & University Unit"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 472,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "Haritha Wing",
                                                        children: "Haritha (Women's Wing)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 473,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "Higher Secondary",
                                                        children: "School & +2 Unit"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 474,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "Vidya Helpdesk",
                                                        children: "Vidya Academic Helpdesk"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/join-modal.tsx",
                                                        lineNumber: 475,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/join-modal.tsx",
                                                lineNumber: 465,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 455,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 420,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center justify-end gap-3 border-t border-[var(--surface-border)] pt-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>dialogRef.current?.requestClose(),
                                        className: "rounded-xl border border-[var(--surface-border)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                        children: "Cancel"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 481,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "rounded-xl bg-[var(--brand-emerald)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-emerald-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                        children: "Submit Unit Request"
                                    }, void 0, false, {
                                        fileName: "[project]/components/join-modal.tsx",
                                        lineNumber: 488,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/join-modal.tsx",
                                lineNumber: 480,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/join-modal.tsx",
                        lineNumber: 316,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/join-modal.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/join-modal.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
}),"[project]/components/msf-emblem.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FacebookIcon",
    ()=>FacebookIcon,
    "InstagramIcon",
    ()=>InstagramIcon,
    "MsfEmblem",
    ()=>MsfEmblem,
    "MsfPrismMark",
    ()=>MsfPrismMark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function MsfPrismMark({ className = "h-7 w-auto" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 110 38",
        className: className,
        fill: "none",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 31L22 8c2.6-4.2 8.7-4.2 11.3 0L46 29a5.5 5.5 0 0 1-4.7 8.4H12.7A5.5 5.5 0 0 1 8 31Z",
                fill: "#0ea5e9"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M34 31L48 8c2.6-4.2 8.7-4.2 11.3 0L72 29a5.5 5.5 0 0 1-4.7 8.4H38.7A5.5 5.5 0 0 1 34 31Z",
                fill: "#10b981",
                fillOpacity: "0.92"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 13.5l11 6.5-11 6.5V13.5Z",
                fill: "#f5cf00"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M62 31L76 8c2.6-4.2 8.7-4.2 11.3 0L100 29a5.5 5.5 0 0 1-4.7 8.4H66.7A5.5 5.5 0 0 1 62 31Z",
                fill: "#6366f1",
                fillOpacity: "0.82"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "84",
                cy: "21",
                r: "4.5",
                fill: "#f5cf00"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/msf-emblem.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
function MsfEmblem({ className = "h-9 w-9", decorative = true }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 48 48",
        className: className,
        fill: "none",
        "aria-hidden": decorative ? "true" : undefined,
        role: decorative ? undefined : "img",
        "aria-label": decorative ? undefined : "MSF Malappuram Emblem",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "2",
                y: "2",
                width: "44",
                height: "44",
                rx: "12",
                fill: "currentColor",
                fillOpacity: "0.12",
                stroke: "currentColor",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M27.5 11.2a11.8 11.8 0 1 0 9.1 17.5A9.4 9.4 0 0 1 27.5 11.2Z",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32.4 13.8l1.1 2.4 2.6.4-1.9 1.8.4 2.6-2.2-1.2-2.3 1.2.5-2.6-1.9-1.8 2.6-.4 1.1-2.4Z",
                fill: "#f5cf00"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M11 33.5c4.2-2 8.6-2 13 0 4.4-2 8.8-2 13 0",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/msf-emblem.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
function InstagramIcon({ className = "h-4 w-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "20",
                height: "20",
                x: "2",
                y: "2",
                rx: "5",
                ry: "5"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "17.5",
                x2: "17.51",
                y1: "6.5",
                y2: "6.5"
            }, void 0, false, {
                fileName: "[project]/components/msf-emblem.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/msf-emblem.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
function FacebookIcon({ className = "h-4 w-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
        }, void 0, false, {
            fileName: "[project]/components/msf-emblem.tsx",
            lineNumber: 119,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/msf-emblem.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
}),"[project]/components/site-footer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteFooter",
    ()=>SiteFooter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/msf-emblem.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/msf-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$join$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/join-modal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function SiteFooter() {
    const [joinOpen, setJoinOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [defaultWing, setDefaultWing] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("College Unit");
    const openModal = (wing)=>{
        setDefaultWing(wing);
        setJoinOpen(true);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "bg-[#161616] text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full bg-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/images/malappuram-panorama.png",
                                alt: "Illustrated panorama of Malappuram and Kerala heritage landmarks including Pookkottur Gate, coastal bridge, riverfront, and football",
                                loading: "lazy",
                                className: "block h-auto w-full select-none"
                            }, void 0, false, {
                                fileName: "[project]/components/site-footer.tsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                className: "pointer-events-none absolute inset-x-0 bottom-0 h-[15%] min-h-6 max-h-20",
                                style: {
                                    background: "linear-gradient(to bottom, rgba(22, 22, 22, 0) 0%, rgba(22, 22, 22, 0.55) 55%, #161616 100%)"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/site-footer.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site-footer.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto max-w-7xl px-5 pt-10 pb-8 sm:px-8 lg:pt-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-10 flex flex-wrap items-center justify-end gap-3 text-xs sm:text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white/80",
                                        children: "Need help? Please contact"
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-footer.tsx",
                                        lineNumber: 42,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>openModal("Vidya Helpdesk"),
                                        className: "rounded-full bg-[#f5cf00] px-4 py-1.5 text-xs font-bold text-[#111111] transition hover:bg-[#ffe033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                                        children: "Support"
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-footer.tsx",
                                        lineNumber: 43,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/site-footer.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/",
                                                className: "inline-flex flex-col items-start gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-3.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MsfEmblem"], {
                                                                className: "h-12 w-12 text-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 61,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-display text-5xl leading-none font-black tracking-[-0.04em] text-white sm:text-6xl",
                                                                children: "MSF"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 62,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/site-footer.tsx",
                                                        lineNumber: 60,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-display text-[11px] font-medium uppercase tracking-[0.22em] text-white/85",
                                                        children: "Malappuram District Committee"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/site-footer.tsx",
                                                        lineNumber: 66,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 56,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                                className: "my-7 border-white/25"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 71,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-display text-2xl leading-snug font-bold tracking-tight text-white sm:text-[1.7rem]",
                                                children: [
                                                    "Unit Campaign 2026",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                        fileName: "[project]/components/site-footer.tsx",
                                                        lineNumber: 75,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Down Hill, Malappuram"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 73,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                                className: "my-7 border-white/25"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 79,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>openModal("College Unit"),
                                                className: "inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/45 px-9 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-[#161616] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]",
                                                children: "Register Now"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 81,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/site-footer.tsx",
                                        lineNumber: 55,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-7 lg:pl-12",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-display text-2xl font-bold tracking-tight text-white sm:text-[1.85rem]",
                                                children: "Muslim Students Federation"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 92,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-8 space-y-6 text-sm leading-relaxed font-medium text-white/90 sm:text-base",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("address", {
                                                        className: "not-italic",
                                                        children: [
                                                            "MSF Malappuram District Committee Office,",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 99,
                                                                columnNumber: 19
                                                            }, this),
                                                            "Down Hill, Malappuram - 676519, Kerala, India"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/site-footer.tsx",
                                                        lineNumber: 97,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-mono text-sm tracking-wide sm:text-base",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: "tel:+919847021001",
                                                                className: "transition hover:text-[#f5cf00]",
                                                                children: "+91 98470 21001"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 104,
                                                                columnNumber: 19
                                                            }, this),
                                                            ", ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: "tel:+919847021002",
                                                                className: "transition hover:text-[#f5cf00]",
                                                                children: "+91 98470 21002"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 111,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/site-footer.tsx",
                                                        lineNumber: 103,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-mono text-sm tracking-wide sm:text-base",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                    href: "tel:+919847021003",
                                                                    className: "transition hover:text-[#f5cf00]",
                                                                    children: "+91 98470 21003"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/site-footer.tsx",
                                                                    lineNumber: 121,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 120,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                    href: "mailto:office@msfmalappuram.org",
                                                                    className: "transition hover:text-[#f5cf00]",
                                                                    children: "office@msfmalappuram.org"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/site-footer.tsx",
                                                                    lineNumber: 129,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/site-footer.tsx",
                                                                lineNumber: 128,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/site-footer.tsx",
                                                        lineNumber: 119,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 96,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/site-footer.tsx",
                                        lineNumber: 91,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/site-footer.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row sm:items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                        "aria-label": "Footer navigation",
                                        className: "flex flex-wrap items-center gap-x-6 gap-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/",
                                                className: "transition hover:text-white",
                                                children: "Home"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 147,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/committee",
                                                className: "transition hover:text-white",
                                                children: "Committee"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 150,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/events",
                                                className: "transition hover:text-white",
                                                children: "Events"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 153,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/gallery",
                                                className: "transition hover:text-white",
                                                children: "Gallery"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 156,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/units",
                                                className: "transition hover:text-white",
                                                children: "Units"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 159,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INSTAGRAM_URL"],
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "transition hover:text-white",
                                                children: "Instagram"
                                            }, void 0, false, {
                                                fileName: "[project]/components/site-footer.tsx",
                                                lineNumber: 162,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/site-footer.tsx",
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white/70",
                                        children: "MSF Malappuram · Learn · Struggle · Serve"
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-footer.tsx",
                                        lineNumber: 172,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/site-footer.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site-footer.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site-footer.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$join$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JoinModal"], {
                open: joinOpen,
                onClose: ()=>setJoinOpen(false),
                defaultWing: defaultWing
            }, void 0, false, {
                fileName: "[project]/components/site-footer.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site-footer.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),"[project]/components/site-header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/msf-emblem.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const PRIMARY_ROUTES = [
    {
        href: "/",
        label: "Home"
    },
    {
        href: "/committee",
        label: "Committee"
    },
    {
        href: "/events",
        label: "Events"
    },
    {
        href: "/gallery",
        label: "Gallery"
    },
    {
        href: "/units",
        label: "Units"
    }
];
function SiteHeader({ onOpenJoin, overlay = false }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const [theme, setTheme] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("light");
    const [drawerOpen, setDrawerOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const saved = window.localStorage.getItem("msf-theme");
        const initial = saved === "dark" ? "dark" : "light";
        setTheme(initial);
        document.documentElement.dataset.theme = initial;
    }, []);
    const toggleTheme = ()=>{
        const next = theme === "light" ? "dark" : "light";
        setTheme(next);
        document.documentElement.dataset.theme = next;
        window.localStorage.setItem("msf-theme", next);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `relative z-30 border-b border-white/10 ${overlay ? "bg-[#0b101b]/75" : "bg-[#0b101b]"} text-white backdrop-blur-md`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "inline-flex flex-col items-start gap-1 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MsfPrismMark"], {
                                        className: "h-7 w-auto"
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-header.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display text-sm font-bold tracking-tight text-white sm:text-base",
                                        children: "MSF Malappuram"
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-header.tsx",
                                        lineNumber: 54,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/site-header.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[8px] font-semibold uppercase tracking-[0.24em] text-white/70",
                                children: "Learn · Struggle · Serve"
                            }, void 0, false, {
                                fileName: "[project]/components/site-header.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site-header.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Primary",
                        className: "hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-1 backdrop-blur-md lg:flex",
                        children: PRIMARY_ROUTES.map((item)=>{
                            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                "aria-current": active ? "page" : undefined,
                                className: `rounded-full px-4 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00] ${active ? "bg-white/15 text-[#f5cf00] underline decoration-2 underline-offset-4" : "text-white/85 hover:bg-white/10 hover:text-white"}`,
                                children: item.label
                            }, item.href, false, {
                                fileName: "[project]/components/site-header.tsx",
                                lineNumber: 74,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/site-header.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: toggleTheme,
                                "aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
                                className: "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                children: theme === "dark" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/site-header.tsx",
                                    lineNumber: 101,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/site-header.tsx",
                                    lineNumber: 103,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/site-header.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setDrawerOpen((prev)=>!prev),
                                "aria-expanded": drawerOpen,
                                "aria-controls": "msf-nav-drawer",
                                className: "inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/35 py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white transition hover:border-white/45 hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Menu"
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-header.tsx",
                                        lineNumber: 114,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f5cf00] text-[#0d1117]",
                                        children: drawerOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-3.5 w-3.5",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/site-header.tsx",
                                            lineNumber: 117,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                            className: "h-3.5 w-3.5",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/site-header.tsx",
                                            lineNumber: 119,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/site-header.tsx",
                                        lineNumber: 115,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/site-header.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site-header.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site-header.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            drawerOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "msf-nav-drawer",
                className: "border-t border-white/10 bg-[#0d1422]/95 px-5 py-5 backdrop-blur-lg sm:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Quick pages",
                            className: "flex flex-wrap items-center gap-2",
                            children: PRIMARY_ROUTES.map((item)=>{
                                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    "aria-current": active ? "page" : undefined,
                                    onClick: ()=>setDrawerOpen(false),
                                    className: `rounded-full border px-4 py-2 text-xs font-medium transition ${active ? "border-[#f5cf00] bg-[#f5cf00]/15 text-[#f5cf00]" : "border-white/15 bg-white/5 text-white/90 hover:bg-white/15"}`,
                                    children: item.label
                                }, item.href, false, {
                                    fileName: "[project]/components/site-header.tsx",
                                    lineNumber: 143,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/site-header.tsx",
                            lineNumber: 133,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                setDrawerOpen(false);
                                onOpenJoin();
                            },
                            className: "inline-flex items-center justify-center gap-2 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] transition hover:bg-[#ffe033]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Join MSF Unit"
                                }, void 0, false, {
                                    fileName: "[project]/components/site-header.tsx",
                                    lineNumber: 168,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    className: "h-3.5 w-3.5",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/site-header.tsx",
                                    lineNumber: 169,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/site-header.tsx",
                            lineNumber: 160,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/site-header.tsx",
                    lineNumber: 132,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/site-header.tsx",
                lineNumber: 128,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site-header.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),"[project]/data/msf-data.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CONSTITUENCY_COMMITTEES",
    ()=>CONSTITUENCY_COMMITTEES,
    "DISTRICT_COMMITTEE",
    ()=>DISTRICT_COMMITTEE,
    "DISTRICT_METRICS",
    ()=>DISTRICT_METRICS,
    "EVENTS_DATA",
    ()=>EVENTS_DATA,
    "GALLERY_PHOTOS",
    ()=>GALLERY_PHOTOS,
    "INITIAL_UNIT_CONFERENCES",
    ()=>INITIAL_UNIT_CONFERENCES,
    "INSTAGRAM_HANDLE",
    ()=>INSTAGRAM_HANDLE,
    "INSTAGRAM_POSTS",
    ()=>INSTAGRAM_POSTS,
    "INSTAGRAM_URL",
    ()=>INSTAGRAM_URL,
    "NEWS_ARTICLES",
    ()=>NEWS_ARTICLES,
    "QUICK_STRIP_ITEMS",
    ()=>QUICK_STRIP_ITEMS,
    "UNIT_CAMPAIGN_TOTAL_TARGET",
    ()=>UNIT_CAMPAIGN_TOTAL_TARGET,
    "WING_PROGRAMS",
    ()=>WING_PROGRAMS
]);
const QUICK_STRIP_ITEMS = [
    {
        id: "committee",
        title: "Committee",
        subtitle: "District & 16 constituency leaders",
        href: "/committee"
    },
    {
        id: "events",
        title: "Events",
        subtitle: "Reports, photos & programmes",
        href: "/events"
    },
    {
        id: "units",
        title: "Unit Campaign",
        subtitle: "Live statistics & conferences",
        href: "/units"
    }
];
const EVENTS_DATA = [
    {
        id: "vidya-conclave",
        tag: "Featured Event",
        category: "Academic",
        title: "CAMPUS CONCLAVE",
        subtitle: "FYUGP syllabus orientation, union mentorship, and higher-education policy dialogue across Malappuram campuses.",
        date: "November 2026",
        venue: "Malappuram Town Hall",
        attendance: "650+ Student Delegates",
        imageSrc: "/images/prog-seminar.jpg",
        imageAlt: "College students participating in a district academic seminar inside an auditorium",
        wing: "College Unit",
        report: {
            overview: "More than 650 union office-bearers and undergraduate representatives from colleges affiliated to the University of Calicut convened at Malappuram Town Hall to draft the FYUGP student support charter and campus democratic calendar.",
            outcomes: [
                "Adopted the 10-point FYUGP Credit & Elective Clarity Resolution",
                "Launched constituency-wise college union mentoring pairs",
                "Constituted a fast-track examination revaluation helpdesk"
            ],
            coordinator: "Malappuram District Secretariat"
        },
        photos: [
            {
                id: "vc-1",
                src: "/images/prog-seminar.jpg",
                alt: "Main hall plenary session at Campus Conclave Malappuram",
                caption: "Opening plenary addressing FYUGP curriculum transition"
            },
            {
                id: "vc-2",
                src: "/images/hero-auditorium.jpg",
                alt: "Students seated inside stepped auditorium during convention",
                caption: "Campus delegates from 58 colleges in attendance"
            },
            {
                id: "vc-3",
                src: "/images/unit-conference.jpg",
                alt: "Student speakers on dais during panel session",
                caption: "Panel dialogue with university syndicate & academic mentors"
            }
        ]
    },
    {
        id: "malappuram-summit",
        tag: "Flagship Summit",
        category: "Convention",
        title: "VIDYA SUMMIT",
        subtitle: "Scholarships desk, career clinic for Plus Two and UG scholars, and Prof. C.H. Muhammed Koya lecture.",
        date: "October 2026",
        venue: "Tirur & Manjeri Zones",
        attendance: "1,100+ Students",
        imageSrc: "/images/prog-summit.jpg",
        imageAlt: "Emerald and golden yellow editorial graphic poster celebrating the Vidya Educational Summit",
        wing: "Vidya Helpdesk",
        report: {
            overview: "Vidya Summit brought together higher secondary toppers, Plus One aspirants, and CUET/KEAM mentors for two days of intensive academic pathway counseling, scholarship verification clinics, and Prof. C.H. memorial talks.",
            outcomes: [
                "Verified scholarship documents for 480+ minority merit applicants",
                "Distributed Plus One & degree admission prospectuses across 16 blocks",
                "Trained 90 peer career counselors for taluk helpdesks"
            ],
            coordinator: "Vidya Academic Cell, MSF Malappuram"
        },
        photos: [
            {
                id: "vs-1",
                src: "/images/prog-summit.jpg",
                alt: "Vidya Summit official district visual motif",
                caption: "Vidya Summit 2026 Identity Poster"
            },
            {
                id: "vs-2",
                src: "/images/hero-auditorium.jpg",
                alt: "Full auditorium during memorial lecture",
                caption: "Prof. C.H. Muhammed Koya Educational Lecture"
            },
            {
                id: "vs-3",
                src: "/images/prog-seminar.jpg",
                alt: "Counseling workshop session",
                caption: "CUET & Degree option-filing workshop"
            }
        ]
    },
    {
        id: "sahapadi-drive",
        tag: "Social Solidarity",
        category: "Solidarity",
        title: "SAHAPADI KIT",
        subtitle: "Student-led distribution of textbooks, backpacks, and hostel support kits across all 16 constituencies.",
        date: "September 2026",
        venue: "16 Constituency Chapters",
        attendance: "320 Volunteers",
        imageSrc: "/images/prog-sahapadi.jpg",
        imageAlt: "Student volunteers organizing backpacks and textbook study kits for distribution",
        wing: "College Unit",
        report: {
            overview: "Through peer-funded contributions from college campuses and alumni chapters, Sahapadi delivered curated study kits, scientific calculators, and hostel essentials directly to deserving students before semester examinations.",
            outcomes: [
                "1,450+ backpack and textbook bundles distributed district-wide",
                "18 neighborhood student reading corners restocked with reference books",
                "Zero-plastic eco packaging adopted by all 16 constituency teams"
            ],
            coordinator: "Sahapadi Relief Desk"
        },
        photos: [
            {
                id: "sk-1",
                src: "/images/prog-sahapadi.jpg",
                alt: "Volunteers packing backpacks and notebooks",
                caption: "District sorting hub preparing study kits"
            },
            {
                id: "sk-2",
                src: "/images/unit-conference.jpg",
                alt: "Unit committee members handing over kits",
                caption: "Constituency dispatch handover ceremony"
            }
        ]
    },
    {
        id: "haritha-academy",
        tag: "Women's Wing",
        category: "Haritha",
        title: "HARITHA ACADEMY",
        subtitle: "Women student leadership labs, constitutional literacy clinics, and safe hostel charter reviews.",
        date: "August 2026",
        venue: "Perinthalmanna & Kottakkal",
        attendance: "420+ Delegates",
        imageSrc: "/images/haritha-summit.jpg",
        imageAlt: "Young college women leaders seated at the Haritha campus leadership academy",
        wing: "Haritha Wing",
        report: {
            overview: "Hosted by Haritha Malappuram District Committee, the two-day academy focused on student union representation for young women, campus grievance mechanisms, and digital media storytelling.",
            outcomes: [
                "Published the Safe Campus & Night Hostel Infrastructure Audit report",
                "Certified 64 campus Haritha coordinators across Malappuram",
                "Initiated monthly women writers' and speakers' collective"
            ],
            coordinator: "Haritha District Committee"
        },
        photos: [
            {
                id: "ha-1",
                src: "/images/haritha-summit.jpg",
                alt: "Haritha leadership delegates in discussion",
                caption: "Women student union delegates at Perinthalmanna"
            },
            {
                id: "ha-2",
                src: "/images/prog-seminar.jpg",
                alt: "Interactive workshop hall",
                caption: "Legal & constitutional literacy session"
            }
        ]
    },
    {
        id: "ignite-circle",
        tag: "Unit Leadership",
        category: "Convention",
        title: "IGNITE MEET",
        subtitle: "Grassroots unit leadership camp building campus organizers for the upcoming 250-unit campaign.",
        date: "July 2026",
        venue: "Tirurangadi & Kondotty",
        attendance: "500+ Unit Office Bearers",
        imageSrc: "/images/unit-conference.jpg",
        imageAlt: "Unit leaders addressing students at a local MSF Malappuram conference",
        wing: "College Unit",
        report: {
            overview: "Serving as the preparatory workshop for the Malappuram Unit Campaign 2026, Ignite brought together panchayat and college organizers to standardize digital membership rolls and campus unit charters.",
            outcomes: [
                "Mapped 250 target units across colleges, +2 schools, and wards",
                "Released the digital Unit Conference Reporting Handbook",
                "Established rapid blood-donor coordination rosters in every block"
            ],
            coordinator: "Unit Campaign Steering Cell"
        },
        photos: [
            {
                id: "ig-1",
                src: "/images/unit-conference.jpg",
                alt: "Unit leaders seated on stage with microphones",
                caption: "Tirurangadi leadership orientation dais"
            },
            {
                id: "ig-2",
                src: "/images/hero-auditorium.jpg",
                alt: "Audience of unit delegates",
                caption: "Delegate assembly from North & Coastal zones"
            }
        ]
    }
];
const INSTAGRAM_HANDLE = "@msf_malappuram_dc_official";
const INSTAGRAM_URL = "https://www.instagram.com/msf_malappuram_dc_official/";
const INSTAGRAM_POSTS = [
    {
        id: "ig-post-1",
        handle: INSTAGRAM_HANDLE,
        timestamp: "2d ago",
        caption: "Unit Campaign 2026 kicks off across all 16 constituencies! Every college and Plus Two campus is gearing up for unit conferences. #MSFMalappuram #LearnStruggleServe",
        location: "Malappuram District",
        likes: "1.4k likes",
        imageSrc: "/images/unit-conference.jpg",
        imageAlt: "MSF Malappuram unit conference announcement photo",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-2",
        handle: INSTAGRAM_HANDLE,
        timestamp: "5d ago",
        caption: "Snapshots from the Haritha District Leadership Academy — empowering women voices on campuses from Perinthalmanna to Ponnani. #HarithaMalappuram",
        location: "Perinthalmanna",
        likes: "1.9k likes",
        imageSrc: "/images/haritha-summit.jpg",
        imageAlt: "Haritha Malappuram women students leadership meet",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-3",
        handle: INSTAGRAM_HANDLE,
        timestamp: "1w ago",
        caption: "Sahapadi Study Kit batches are ready for dispatch across our coastal and eastern zones. Solidarity begins inside our classrooms.",
        location: "Down Hill, Malappuram",
        likes: "2.2k likes",
        imageSrc: "/images/prog-sahapadi.jpg",
        imageAlt: "Volunteers packing Sahapadi school backpacks and study kits",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-4",
        handle: INSTAGRAM_HANDLE,
        timestamp: "2w ago",
        caption: "Packed auditorium at the Campus Conclave! Meaningful discussions on FYUGP four-year degree structure and student union rights.",
        location: "Malappuram Town Hall",
        likes: "1.7k likes",
        imageSrc: "/images/hero-auditorium.jpg",
        imageAlt: "Full auditorium at the MSF Malappuram Campus Conclave",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-5",
        handle: INSTAGRAM_HANDLE,
        timestamp: "3w ago",
        caption: "Vidya Helpdesk is open for Plus One supplementary allotment & Calicut University admission support across all block centres.",
        location: "Calicut University Belt",
        likes: "1.1k likes",
        imageSrc: "/images/prog-summit.jpg",
        imageAlt: "Vidya Educational Summit poster visual",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-6",
        handle: INSTAGRAM_HANDLE,
        timestamp: "1mo ago",
        caption: "Academic seminar and mock parliamentary debate series hosted by Tirur & Tanur campus chapters.",
        location: "Tirur",
        likes: "980 likes",
        imageSrc: "/images/prog-seminar.jpg",
        imageAlt: "Students attending seminar in Tirur",
        url: INSTAGRAM_URL
    }
];
const NEWS_ARTICLES = [
    {
        id: "plus-one-seat-parity",
        category: "Education Policy",
        date: "Dec 2026",
        readTime: "4 min read",
        author: "MSF Policy Desk",
        title: "Malappuram Demands Permanent Plus One Batch Expansion Ahead of Next Cycle",
        excerpt: "Fresh district-level seat audit urges permanent Humanities, Commerce, and Science batches across high-demand panchayats.",
        body: [
            "The MSF Malappuram District Committee has submitted a comprehensive block-wise seat deficit dossier highlighting the yearly gap between SSLC qualifiers and regular Plus One seats across the district.",
            "With over 78,000 students passing SSLC annually in Malappuram, temporary marginal seat increases continue to overcrowd classrooms without expanding laboratory or faculty allocations.",
            "Our 16 constituency committees have mapped high-pressure schools in Kondotty, Tirurangadi, Vengara, and Eranad to press for permanent sanctioning before the next single-window allotment opens."
        ],
        imageSrc: "/images/hero-auditorium.jpg",
        imageAlt: "Students gathered at an MSF educational rights convention"
    },
    {
        id: "fyugp-charter",
        category: "Calicut University",
        date: "Nov 2026",
        readTime: "3 min read",
        author: "Campus Syndicate Watch",
        title: "Four-Year Degree Transition: MSF Releases Student Credit & Revaluation Guide",
        excerpt: "Handbook clarifies major/minor switching windows, internal mark grievance redressal, and Honours research eligibility.",
        body: [
            "Following feedback from undergraduate first- and second-year batches at PSMO, EMEA, NSS Manjeri, and Government College Malappuram, MSF has published a concise bilingual FYUGP reference guide.",
            "Campus units are hosting afternoon helpdesks ahead of semester registration to ensure students do not lose credit flexibility due to timetable clashes or delayed portal updates."
        ],
        imageSrc: "/images/prog-seminar.jpg",
        imageAlt: "College students during FYUGP orientation session"
    },
    {
        id: "haritha-hostel-audit",
        category: "Haritha Initiative",
        date: "Nov 2026",
        readTime: "5 min read",
        author: "Haritha Editorial Collective",
        title: "Haritha Completes Safe Transit & Women's Hostel Survey Across 18 Campuses",
        excerpt: "Findings spotlight evening KSRTC bus timing alignments, lighted campus walkways, and hostel reading-room expansion.",
        body: [
            "Volunteers from Haritha Malappuram surveyed over 1,200 women hostel residents and daily commuters across aided and government colleges in the district.",
            "The committee will present constituency-wise transit requests to local municipalities and RTAs to extend evening bus feeder schedules matching late library and laboratory hours."
        ],
        imageSrc: "/images/haritha-summit.jpg",
        imageAlt: "Women students at Haritha Malappuram campus meet"
    },
    {
        id: "unit-campaign-launch",
        category: "Organization",
        date: "Dec 2026",
        readTime: "3 min read",
        author: "District Secretariat",
        title: "Unit Campaign 2026 Targets 250 Chartered Units Before February District Meet",
        excerpt: "Digital conference tracking launches to document grass-roots unit elections, student blood-group rosters, and campus charters.",
        body: [
            "The upcoming Malappuram District Unit Campaign aims to strengthen democratic student leadership across every high school, Plus Two hub, Arts & Science college, and local ward committee.",
            "Live statistics on the Units page track completed unit conferences and newly elected committees in real time toward the 250-unit milestone."
        ],
        imageSrc: "/images/unit-conference.jpg",
        imageAlt: "Leaders speaking at an MSF Malappuram unit conference"
    }
];
const DISTRICT_METRICS = [
    {
        label: "Assembly Constituencies",
        value: "16",
        detail: "Full district network"
    },
    {
        label: "Active Units Formed",
        value: "148",
        detail: "Towards 250 unit target"
    },
    {
        label: "Haritha Chapters",
        value: "64",
        detail: "Women's student wing"
    },
    {
        label: "Student Blood Donors",
        value: "2,400+",
        detail: "Verified youth roster"
    }
];
const WING_PROGRAMS = [
    {
        id: "campus",
        label: "College & University",
        badge: "Higher Education",
        headline: "Active union representation from Tenhipalam to Ponnani",
        summary: "Supporting arts, science, engineering, medical, and Arabic college unions across Malappuram and the University of Calicut jurisdiction.",
        points: [
            "FYUGP four-year degree syllabus orientation & credit-transfer clinics",
            "Fast-track examination revaluation & mark-list grievance redressal",
            "Inter-collegiate literary, debate, and cultural conclave series"
        ],
        metricLabel: "Campus Unions",
        metricValue: "58 Colleges"
    },
    {
        id: "haritha",
        label: "Haritha Wing",
        badge: "Women's Collective",
        headline: "Leading women student voices with confidence and clarity",
        summary: "Haritha Malappuram empowers young women in campuses through civic leadership workshops, health & legal literacy, and safe-campus campaigns.",
        points: [
            "Constituency-level women leadership academies and public speaking labs",
            "Women's hostel infrastructure, transport safety & hygiene audits",
            "Scholarships and fellowship counseling for first-generation graduates"
        ],
        metricLabel: "Women Leaders",
        metricValue: "64 Chapters"
    },
    {
        id: "plus-two",
        label: "School & +2 Wing",
        badge: "Foundation Units",
        headline: "Standing beside high school and Plus Two students every academic year",
        summary: "Grassroots school committees helping teenagers navigate Plus One allotments, board exam prep, and creative school Parliament elections.",
        points: [
            "Single-window Plus One allotment desks in every panchayat & municipality",
            "Free question-bank distribution and SSLC / +2 model exam camps",
            "Campus green clubs and substance-free youth awareness drives"
        ],
        metricLabel: "School Units",
        metricValue: "85+ Schools"
    },
    {
        id: "relief",
        label: "Sahapadi Care",
        badge: "Social Solidarity",
        headline: "Student-led solidarity for textbooks, hostels & blood donation",
        summary: "Following the service ethos of Prof. C.H. Muhammed Koya, MSF Malappuram mobilizes peers for study kits, emergency blood groups, and relief.",
        points: [
            "Annual Sahapadi textbook and digital device bank for deserving learners",
            "Verified district blood-group directory across all committee officers",
            "Flood and monsoon school-readiness restoration brigades"
        ],
        metricLabel: "Annual Reach",
        metricValue: "100% Volunteer"
    }
];
const DISTRICT_COMMITTEE = [
    {
        id: "dc-1",
        name: "Muhammed Suhail T.P.",
        role: "District President",
        constituency: "Malappuram",
        phone: "+91 98470 21001",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#056037"
    },
    {
        id: "dc-2",
        name: "Shameem Rahman K.",
        role: "District General Secretary",
        constituency: "Manjeri",
        phone: "+91 98470 21002",
        bloodGroup: "A+",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#0e7490"
    },
    {
        id: "dc-3",
        name: "Nihal Razak M.",
        role: "District Treasurer",
        constituency: "Tirur",
        phone: "+91 98470 21003",
        bloodGroup: "B+",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#b45309"
    },
    {
        id: "dc-4",
        name: "Aysha Fidha V.",
        role: "Haritha District President",
        constituency: "Perinthalmanna",
        phone: "+91 98470 21004",
        bloodGroup: "AB+",
        instagram: INSTAGRAM_URL,
        accentColor: "#7c3aed"
    },
    {
        id: "dc-5",
        name: "Rifana Sherin P.",
        role: "Haritha General Secretary",
        constituency: "Kottakkal",
        phone: "+91 98470 21005",
        bloodGroup: "O-",
        instagram: INSTAGRAM_URL,
        accentColor: "#be185d"
    },
    {
        id: "dc-6",
        name: "Salmanul Faris C.K.",
        role: "Senior Vice President",
        constituency: "Kondotty",
        phone: "+91 98470 21006",
        bloodGroup: "A+",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#047857"
    },
    {
        id: "dc-7",
        name: "Jasil Ahamed K.T.",
        role: "Vice President (Campuses)",
        constituency: "Tirurangadi",
        phone: "+91 98470 21007",
        bloodGroup: "B+",
        instagram: INSTAGRAM_URL,
        accentColor: "#1d4ed8"
    },
    {
        id: "dc-8",
        name: "Basith Ali P.",
        role: "Vice President (HSS Wing)",
        constituency: "Nilambur",
        phone: "+91 98470 21008",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        accentColor: "#0f766e"
    },
    {
        id: "dc-9",
        name: "Anshid Hashim M.",
        role: "District Secretary (Units)",
        constituency: "Vallikkunnu",
        phone: "+91 98470 21009",
        bloodGroup: "AB-",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#056037"
    },
    {
        id: "dc-10",
        name: "Fasilul Haque V.P.",
        role: "District Secretary (Vidya Cell)",
        constituency: "Vengara",
        phone: "+91 98470 21010",
        bloodGroup: "A-",
        instagram: INSTAGRAM_URL,
        accentColor: "#4338ca"
    },
    {
        id: "dc-11",
        name: "Safwan Ameen T.",
        role: "District Secretary (Media)",
        constituency: "Ponnani",
        phone: "+91 98470 21011",
        bloodGroup: "B-",
        instagram: INSTAGRAM_URL,
        accentColor: "#0369a1"
    },
    {
        id: "dc-12",
        name: "Rashid Koya M.",
        role: "District Secretary (Sahapadi)",
        constituency: "Eranad",
        phone: "+91 98470 21012",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        accentColor: "#047857"
    }
];
const CONSTITUENCY_SPECS = [
    {
        id: "malappuram",
        name: "Malappuram",
        zone: "Central",
        charteredUnits: 14,
        targetUnits: 20,
        president: [
            "Ashiq Muhammed K.",
            "O+"
        ],
        secretary: [
            "Hisham Rahman P.",
            "A+"
        ],
        treasurer: [
            "Nabeel V.T.",
            "B+"
        ]
    },
    {
        id: "manjeri",
        name: "Manjeri",
        zone: "Central",
        charteredUnits: 12,
        targetUnits: 18,
        president: [
            "Yaseen Arafath M.",
            "B+"
        ],
        secretary: [
            "Shamil K.P.",
            "O+"
        ],
        treasurer: [
            "Ameer Suhail T.",
            "AB+"
        ]
    },
    {
        id: "perinthalmanna",
        name: "Perinthalmanna",
        zone: "East",
        charteredUnits: 11,
        targetUnits: 18,
        president: [
            "Dilshad Ali P.",
            "A+"
        ],
        secretary: [
            "Mubashir C.",
            "O-"
        ],
        treasurer: [
            "Fayis Rahman K.",
            "B+"
        ]
    },
    {
        id: "tirur",
        name: "Tirur",
        zone: "Coastal",
        charteredUnits: 13,
        targetUnits: 20,
        president: [
            "Savad K.V.",
            "O+"
        ],
        secretary: [
            "Ramees Ali M.",
            "A+"
        ],
        treasurer: [
            "Junaid P.",
            "B-"
        ]
    },
    {
        id: "kondotty",
        name: "Kondotty",
        zone: "North",
        charteredUnits: 10,
        targetUnits: 16,
        president: [
            "Shuhaib C.K.",
            "AB+"
        ],
        secretary: [
            "Arshad T.P.",
            "O+"
        ],
        treasurer: [
            "Sinan K.",
            "A+"
        ]
    },
    {
        id: "nilambur",
        name: "Nilambur",
        zone: "East",
        charteredUnits: 9,
        targetUnits: 15,
        president: [
            "Safeer Babu P.",
            "B+"
        ],
        secretary: [
            "Niyas M.K.",
            "O+"
        ],
        treasurer: [
            "Adil Shah V.",
            "A-"
        ]
    },
    {
        id: "kottakkal",
        name: "Kottakkal",
        zone: "Central",
        charteredUnits: 9,
        targetUnits: 15,
        president: [
            "Mirsad V.P.",
            "O+"
        ],
        secretary: [
            "Hashir Ali K.",
            "B+"
        ],
        treasurer: [
            "Thoufeeq M.",
            "A+"
        ]
    },
    {
        id: "ponnani",
        name: "Ponnani",
        zone: "Coastal",
        charteredUnits: 10,
        targetUnits: 16,
        president: [
            "Shafeeq P.K.",
            "A+"
        ],
        secretary: [
            "Irfan Sadiq T.",
            "O+"
        ],
        treasurer: [
            "Ansil M.",
            "AB+"
        ]
    },
    {
        id: "tirurangadi",
        name: "Tirurangadi",
        zone: "Coastal",
        charteredUnits: 11,
        targetUnits: 16,
        president: [
            "Naufal V.K.",
            "O-"
        ],
        secretary: [
            "Midlaj P.",
            "B+"
        ],
        treasurer: [
            "Salman C.",
            "A+"
        ]
    },
    {
        id: "vengara",
        name: "Vengara",
        zone: "Central",
        charteredUnits: 8,
        targetUnits: 14,
        president: [
            "Jaseel K.",
            "B+"
        ],
        secretary: [
            "Fawaz T.M.",
            "O+"
        ],
        treasurer: [
            "Riyas V.",
            "A+"
        ]
    },
    {
        id: "tanur",
        name: "Tanur",
        zone: "Coastal",
        charteredUnits: 7,
        targetUnits: 14,
        president: [
            "Afsal P.T.",
            "O+"
        ],
        secretary: [
            "Shibili K.",
            "A-"
        ],
        treasurer: [
            "Hadiya N.P.",
            "B+"
        ]
    },
    {
        id: "wandoor",
        name: "Wandoor",
        zone: "East",
        charteredUnits: 8,
        targetUnits: 14,
        president: [
            "Mashhood M.",
            "A+"
        ],
        secretary: [
            "Sahad C.P.",
            "O+"
        ],
        treasurer: [
            "Aslam K.T.",
            "B+"
        ]
    },
    {
        id: "eranad",
        name: "Eranad",
        zone: "North",
        charteredUnits: 8,
        targetUnits: 14,
        president: [
            "Ziyad T.",
            "O+"
        ],
        secretary: [
            "Mushfiq P.",
            "B+"
        ],
        treasurer: [
            "Noushad V.",
            "AB-"
        ]
    },
    {
        id: "vallikkunnu",
        name: "Vallikkunnu",
        zone: "North",
        charteredUnits: 8,
        targetUnits: 14,
        president: [
            "Ajmal Roshan K.",
            "B+"
        ],
        secretary: [
            "Sabith M.",
            "A+"
        ],
        treasurer: [
            "Shafeek C.",
            "O+"
        ]
    },
    {
        id: "mankada",
        name: "Mankada",
        zone: "Central",
        charteredUnits: 5,
        targetUnits: 13,
        president: [
            "Fasil K.M.",
            "A+"
        ],
        secretary: [
            "Unais P.",
            "O+"
        ],
        treasurer: [
            "Raziq T.",
            "B+"
        ]
    },
    {
        id: "thavanur",
        name: "Thavanur",
        zone: "Coastal",
        charteredUnits: 5,
        targetUnits: 13,
        president: [
            "Ashmil V.",
            "O+"
        ],
        secretary: [
            "Sajid M.P.",
            "B-"
        ],
        treasurer: [
            "Nihad K.",
            "A+"
        ]
    }
];
const CONSTITUENCY_COMMITTEES = CONSTITUENCY_SPECS.map((c, idx)=>({
        id: c.id,
        name: c.name,
        zone: c.zone,
        charteredUnits: c.charteredUnits,
        targetUnits: c.targetUnits,
        officers: [
            {
                id: `${c.id}-pres`,
                name: c.president[0],
                role: "President",
                phone: `+91 98471 ${String(101 + idx * 3).padStart(5, "0")}`,
                bloodGroup: c.president[1],
                instagram: INSTAGRAM_URL,
                accentColor: "#056037"
            },
            {
                id: `${c.id}-sec`,
                name: c.secretary[0],
                role: "Secretary",
                phone: `+91 98471 ${String(102 + idx * 3).padStart(5, "0")}`,
                bloodGroup: c.secretary[1],
                instagram: INSTAGRAM_URL,
                accentColor: "#0e7490"
            },
            {
                id: `${c.id}-trs`,
                name: c.treasurer[0],
                role: "Treasurer",
                phone: `+91 98471 ${String(103 + idx * 3).padStart(5, "0")}`,
                bloodGroup: c.treasurer[1],
                instagram: INSTAGRAM_URL,
                accentColor: "#b45309"
            }
        ]
    }));
const GALLERY_PHOTOS = [
    {
        id: "gal-1",
        title: "District Campus Conclave Auditorium",
        album: "Conventions",
        location: "Malappuram Town Hall",
        date: "Nov 2026",
        src: "/images/hero-auditorium.jpg",
        alt: "Hundreds of college delegates seated in stepped burgundy auditorium rows"
    },
    {
        id: "gal-2",
        title: "Haritha Women's Leadership Meet",
        album: "Haritha",
        location: "Perinthalmanna",
        date: "Aug 2026",
        src: "/images/haritha-summit.jpg",
        alt: "Haritha Malappuram young women student leaders in convention hall"
    },
    {
        id: "gal-3",
        title: "Unit Campaign Steering Conference",
        album: "Units",
        location: "Tirurangadi",
        date: "Dec 2026",
        src: "/images/unit-conference.jpg",
        alt: "Student speakers on stage addressing a constituency unit conference"
    },
    {
        id: "gal-4",
        title: "Sahapadi Textbook & Backpack Drive",
        album: "Sahapadi",
        location: "Down Hill, Malappuram",
        date: "Sep 2026",
        src: "/images/prog-sahapadi.jpg",
        alt: "Student volunteers stacking backpacks and notebook bundles"
    },
    {
        id: "gal-5",
        title: "FYUGP Academic Seminar Hall",
        album: "Campuses",
        location: "Tirur",
        date: "Nov 2026",
        src: "/images/prog-seminar.jpg",
        alt: "Students watching academic orientation presentation inside college hall"
    },
    {
        id: "gal-6",
        title: "Vidya Summit Visual Identity",
        album: "Conventions",
        location: "District Summit Series",
        date: "Oct 2026",
        src: "/images/prog-summit.jpg",
        alt: "Emerald and golden yellow Swiss-grid educational summit artwork"
    }
];
const UNIT_CAMPAIGN_TOTAL_TARGET = 250;
const INITIAL_UNIT_CONFERENCES = [
    {
        id: "uc-1",
        unitName: "PSMO College Campus Unit",
        constituency: "Tirurangadi",
        zone: "Coastal",
        wing: "College",
        date: "12 Dec 2026",
        delegates: 185,
        president: "Salman Faris P.",
        secretary: "Hana Fathima V.",
        photoSrc: "/images/unit-conference.jpg",
        photoAlt: "PSMO College campus unit conference dais and audience"
    },
    {
        id: "uc-2",
        unitName: "EMEA College Kondotty Unit",
        constituency: "Kondotty",
        zone: "North",
        wing: "College",
        date: "10 Dec 2026",
        delegates: 160,
        president: "Riyas C.K.",
        secretary: "Fathima Nida T.",
        photoSrc: "/images/prog-seminar.jpg",
        photoAlt: "EMEA College student leaders gathered in lecture hall"
    },
    {
        id: "uc-3",
        unitName: "PTM Govt College Haritha & MSF Unit",
        constituency: "Perinthalmanna",
        zone: "East",
        wing: "Haritha",
        date: "08 Dec 2026",
        delegates: 140,
        president: "Nafeesa Sherin K.",
        secretary: "Ameena K.P.",
        photoSrc: "/images/haritha-summit.jpg",
        photoAlt: "Haritha and MSF college delegates at Perinthalmanna unit meet"
    },
    {
        id: "uc-4",
        unitName: "Govt Boys & Girls HSS Malappuram Cluster",
        constituency: "Malappuram",
        zone: "Central",
        wing: "Higher Secondary",
        date: "06 Dec 2026",
        delegates: 115,
        president: "Ameen Suhail P.",
        secretary: "Fasil V.T.",
        photoSrc: "/images/hero-auditorium.jpg",
        photoAlt: "Higher secondary school students seated during cluster conference"
    },
    {
        id: "uc-5",
        unitName: "MES Ponnani Campus Chapter",
        constituency: "Ponnani",
        zone: "Coastal",
        wing: "College",
        date: "04 Dec 2026",
        delegates: 150,
        president: "Junaid P.K.",
        secretary: [
            "Shafeeq",
            "Rahman"
        ].join(" "),
        photoSrc: "/images/unit-conference.jpg",
        photoAlt: "MES Ponnani student conference stage"
    },
    {
        id: "uc-6",
        unitName: "Amalgamated College Nilambur Unit",
        constituency: "Nilambur",
        zone: "East",
        wing: "College",
        date: "02 Dec 2026",
        delegates: 120,
        president: "Safeer P.",
        secretary: "Nihal T.",
        photoSrc: "/images/prog-sahapadi.jpg",
        photoAlt: "Nilambur unit volunteers after conference kit handover"
    }
];
})];})()

//# sourceMappingURL=_1-xrzpyfp9lmh._.js.map