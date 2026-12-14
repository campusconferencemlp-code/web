(()=>{"use strict";module.exports=["[project]/components/join-modal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/components/msf-portal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MsfPortal",
    ()=>MsfPortal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$handshake$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartHandshake$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart-handshake.mjs [app-ssr] (ecmascript) <export default as HeartHandshake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/msf-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/msf-emblem.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$join$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/join-modal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const ZONE_FILTERS = [
    "All",
    "North",
    "Central",
    "Coastal",
    "East"
];
const WING_FILTERS = [
    "All",
    "College",
    "Higher Secondary",
    "Haritha"
];
function MsfPortal() {
    const [theme, setTheme] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("light");
    const [menuDrawerOpen, setMenuDrawerOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [modalOpen, setModalOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [modalConstituency, setModalConstituency] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("Malappuram");
    const [modalWing, setModalWing] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("College Unit");
    const [showAllProgrammes, setShowAllProgrammes] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    const [maxScrollPx, setMaxScrollPx] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](0);
    const runwayRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const viewportRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const trackRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const progressBarRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const [activeTabId, setActiveTabId] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"][0].id);
    const [zoneFilter, setZoneFilter] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("All");
    const [wingFilter, setWingFilter] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("All");
    const [query, setQuery] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]("");
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const saved = window.localStorage.getItem("msf-theme");
        const initial = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
        setTheme(initial);
        document.documentElement.dataset.theme = initial;
    }, []);
    const toggleTheme = ()=>{
        const next = theme === "light" ? "dark" : "light";
        setTheme(next);
        document.documentElement.dataset.theme = next;
        window.localStorage.setItem("msf-theme", next);
    };
    const openJoinWith = (constituency = "Malappuram", wing = "College Unit")=>{
        setModalConstituency(constituency);
        setModalWing(wing);
        setModalOpen(true);
        setMenuDrawerOpen(false);
    };
    const scrollCarousel = (dir)=>{
        const runway = runwayRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!runway || !viewport || !track) return;
        const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
        if (maxOffset <= 0) return;
        const runwayTopInDoc = window.scrollY + runway.getBoundingClientRect().top;
        const currentOffset = Math.min(maxOffset, Math.max(0, window.scrollY - runwayTopInDoc));
        const step = Math.max(320, viewport.clientWidth * 0.36);
        const targetOffset = Math.min(maxOffset, Math.max(0, currentOffset + dir * step));
        window.scrollTo({
            top: runwayTopInDoc + targetOffset,
            behavior: "smooth"
        });
    };
    // Sticky page-scroll runway: keeps #programmes pinned while scrolling vertically
    // until all Featured programmes cards finish translating across the viewport.
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const runway = runwayRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (showAllProgrammes || !runway || !viewport || !track) {
            setMaxScrollPx(0);
            if (track) track.style.transform = "";
            if (progressBarRef.current) {
                progressBarRef.current.style.transform = "scaleX(0)";
            }
            return;
        }
        const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
        const slides = Array.from(track.querySelectorAll(".programme-slide"));
        const animations = new Map();
        if (prefersMotion) {
            slides.forEach((slide)=>{
                const anim = slide.animate([
                    {
                        offset: 0,
                        transform: "translateY(26px) rotate(6.5deg) scale(0.94)",
                        opacity: 0.72
                    },
                    {
                        offset: 0.24,
                        transform: "translateY(0px) rotate(0deg) scale(1)",
                        opacity: 1
                    },
                    {
                        offset: 0.76,
                        transform: "translateY(0px) rotate(0deg) scale(1)",
                        opacity: 1
                    },
                    {
                        offset: 1,
                        transform: "translateY(26px) rotate(-6.5deg) scale(0.94)",
                        opacity: 0.72
                    }
                ], {
                    duration: 1,
                    fill: "both"
                });
                anim.pause();
                animations.set(slide, anim);
            });
        }
        let maxOffset = 0;
        let rafId = 0;
        const updateFrame = ()=>{
            rafId = 0;
            const rRect = runway.getBoundingClientRect();
            const progress = maxOffset > 0 ? Math.min(1, Math.max(0, -rRect.top / maxOffset)) : 0;
            track.style.transform = `translate3d(${-progress * maxOffset}px, 0, 0)`;
            if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress)})`;
            }
            if (prefersMotion) {
                const vRect = viewport.getBoundingClientRect();
                slides.forEach((slide)=>{
                    const anim = animations.get(slide);
                    if (!anim) return;
                    const sRect = slide.getBoundingClientRect();
                    const total = vRect.width + sRect.width;
                    if (total <= 0) return;
                    const raw = (vRect.right - sRect.left) / total;
                    anim.currentTime = Math.min(1, Math.max(0, raw));
                });
            }
        };
        const scheduleUpdate = ()=>{
            if (!rafId) rafId = window.requestAnimationFrame(updateFrame);
        };
        const measure = ()=>{
            const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
            maxOffset = nextMax;
            setMaxScrollPx((prev)=>Math.abs(prev - nextMax) > 1 ? nextMax : prev);
            updateFrame();
        };
        const ro = new ResizeObserver(measure);
        ro.observe(viewport);
        ro.observe(track);
        measure();
        window.addEventListener("scroll", scheduleUpdate, {
            passive: true
        });
        window.addEventListener("resize", measure, {
            passive: true
        });
        return ()=>{
            if (rafId) window.cancelAnimationFrame(rafId);
            ro.disconnect();
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", measure);
            animations.forEach((anim)=>anim.cancel());
        };
    }, [
        showAllProgrammes
    ]);
    const filteredUnits = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"](()=>{
        const q = query.trim().toLowerCase();
        return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONSTITUENCY_UNITS"].filter((unit)=>{
            if (zoneFilter !== "All" && unit.zone !== zoneFilter) return false;
            if (wingFilter !== "All" && unit.activeWing !== wingFilter) return false;
            if (q && !unit.name.toLowerCase().includes(q) && !unit.highlights.toLowerCase().includes(q)) {
                return false;
            }
            return true;
        });
    }, [
        zoneFilter,
        wingFilter,
        query
    ]);
    const activeWing = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"].find((item)=>item.id === activeTabId) ?? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"][0];
    const handleTabKeyDown = (e, idx)=>{
        if (e.key === "ArrowRight") {
            e.preventDefault();
            const next = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"][(idx + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"].length];
            setActiveTabId(next.id);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            const prev = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"][(idx - 1 + __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"].length];
            setActiveTabId(prev.id);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-dvh bg-[var(--surface-bg)] text-[var(--ink-primary)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "#main-content",
                className: "visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#f5cf00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0d1117]",
                children: "Skip to main content"
            }, void 0, false, {
                fileName: "[project]/components/msf-portal.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative bg-[#0a0f18] text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "relative z-30 border-b border-white/10 bg-[#0b101b]/75 backdrop-blur-md",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#",
                                        className: "inline-flex flex-col items-start gap-1 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5cf00]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MsfPrismMark"], {
                                                        className: "h-7 w-auto"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 284,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-bold tracking-tight text-white sm:text-base",
                                                        children: "MSF Malappuram"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 285,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 283,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[8px] font-semibold uppercase tracking-[0.24em] text-white/70",
                                                children: "Learn · Struggle · Serve"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 289,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 279,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                        "aria-label": "Primary",
                                        className: "hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-1 backdrop-blur-md md:flex",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#about",
                                                className: "rounded-full px-4 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                                children: "About"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 299,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#programmes",
                                                className: "rounded-full px-4 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                                children: "Programmes"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 305,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#events",
                                                className: "rounded-full px-4 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                                children: "Events"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 311,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>openJoinWith(),
                                                className: "rounded-full px-4 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                                children: "Membership"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 317,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 295,
                                        columnNumber: 13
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
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                                    className: "h-4 w-4",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 339,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 328,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setMenuDrawerOpen((prev)=>!prev),
                                                "aria-expanded": menuDrawerOpen,
                                                "aria-controls": "msf-quick-menu",
                                                className: "inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/35 py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white transition hover:border-white/45 hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Menu"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 350,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f5cf00] text-[#0d1117]",
                                                        children: menuDrawerOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                            className: "h-3.5 w-3.5",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 353,
                                                            columnNumber: 21
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                                            className: "h-3.5 w-3.5",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 355,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 351,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 343,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 327,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 277,
                                columnNumber: 11
                            }, this),
                            menuDrawerOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: "msf-quick-menu",
                                className: "border-t border-white/10 bg-[#0d1422]/95 px-5 py-5 backdrop-blur-lg sm:px-8",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                            "aria-label": "Quick directory",
                                            className: "flex flex-wrap items-center gap-2",
                                            children: [
                                                {
                                                    label: "About MSF Malappuram",
                                                    href: "#about"
                                                },
                                                {
                                                    label: "Featured Programmes",
                                                    href: "#programmes"
                                                },
                                                {
                                                    label: "Campus Wings & Haritha",
                                                    href: "#wings"
                                                },
                                                {
                                                    label: "16 Constituencies",
                                                    href: "#units"
                                                },
                                                {
                                                    label: "District Events",
                                                    href: "#events"
                                                }
                                            ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: item.href,
                                                    onClick: ()=>setMenuDrawerOpen(false),
                                                    className: "rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition hover:bg-white/15",
                                                    children: item.label
                                                }, item.href, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 380,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 369,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>openJoinWith(),
                                            className: "inline-flex items-center justify-center gap-2 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] transition hover:bg-[#ffe033]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Join MSF Unit"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 396,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                    className: "h-3.5 w-3.5",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 397,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 391,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 368,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 364,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 276,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "relative flex min-h-[540px] items-center overflow-hidden sm:min-h-[600px] lg:min-h-[640px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/images/hero-auditorium.jpg",
                                alt: "Students gathered inside an auditorium at an MSF Malappuram leadership convention",
                                fetchPriority: "high",
                                className: "absolute inset-0 h-full w-full object-cover object-center"
                            }, void 0, false, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 406,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                className: "absolute inset-0",
                                style: {
                                    background: "linear-gradient(90deg, rgba(9, 13, 21, 0.90) 0%, rgba(9, 13, 21, 0.72) 48%, rgba(9, 13, 21, 0.30) 100%)"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 414,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-24",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "reveal-rise max-w-2xl",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "inline-flex items-center gap-3 text-xs font-semibold tracking-wide text-white/90 sm:text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-block h-[2px] w-5 bg-[#f5cf00]"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 426,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "MSF Malappuram"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 427,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 425,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "mt-4 text-5xl leading-[0.98] font-extrabold tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.25rem] xl:text-[5.75rem]",
                                            children: [
                                                "Learn. Struggle.",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-1.5 block text-[#f5cf00]",
                                                    children: "Serve."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 432,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 430,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-[17px]",
                                            children: "MSF Malappuram brings students together across 16 constituencies to learn, lead, and serve. Explore campus units, scholarship support, Haritha leadership, and student-led programmes."
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 435,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-8 flex flex-wrap items-center gap-3.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "#programmes",
                                                    className: "inline-flex items-center gap-2 rounded-full bg-[#f5cf00] px-6 py-3 text-xs font-bold text-[#0d1117] shadow-lg transition hover:bg-[#ffe033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Explore programmes"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 446,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 447,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 442,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "#about",
                                                    className: "inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5cf00] sm:text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "About us"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 454,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 455,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 450,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 441,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 424,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 423,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 405,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/msf-portal.tsx",
                lineNumber: 274,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                id: "main-content",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        "aria-label": "Quick navigation",
                        className: "border-b border-[var(--surface-border)] bg-[var(--surface-card)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[var(--surface-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QUICK_STRIP_ITEMS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: item.href,
                                    className: "group flex items-center justify-between px-6 py-7 transition hover:bg-[var(--surface-muted)] sm:px-8 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ring-focus)]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-display block text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl",
                                                    children: item.title
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 477,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-0.5 block text-xs text-[var(--ink-secondary)]",
                                                    children: item.subtitle
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 480,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 476,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                            className: "h-4 w-4 shrink-0 text-[var(--accent-link)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 484,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, item.id, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 471,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/msf-portal.tsx",
                            lineNumber: 469,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 465,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "programmes",
                        ref: runwayRef,
                        style: {
                            height: !showAllProgrammes && maxScrollPx > 0 ? `calc(100dvh + ${Math.round(maxScrollPx)}px)` : undefined
                        },
                        className: "relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: !showAllProgrammes && maxScrollPx > 0 ? "sticky top-0 flex min-h-dvh flex-col justify-center overflow-x-clip py-12" : "py-16 lg:py-20",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto w-full max-w-7xl px-5 sm:px-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-7 flex flex-wrap items-center justify-between gap-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-4xl font-extrabold tracking-[-0.035em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.75rem]",
                                                children: "Featured programmes"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 514,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setShowAllProgrammes((prev)=>!prev),
                                                        className: "inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs transition hover:border-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: showAllProgrammes ? "carousel view" : "view all programmes"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                lineNumber: 524,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                className: "h-3.5 w-3.5",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                lineNumber: 527,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 519,
                                                        columnNumber: 19
                                                    }, this),
                                                    !showAllProgrammes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>scrollCarousel(-1),
                                                                "aria-label": "Previous programmes",
                                                                className: "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                                    className: "h-4 w-4",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 538,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                lineNumber: 532,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>scrollCarousel(1),
                                                                "aria-label": "Next programmes",
                                                                className: "inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f172a] text-white transition hover:bg-[#1e293b] dark:bg-[#f5cf00] dark:text-[#0d1117] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    className: "h-4 w-4",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 546,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                lineNumber: 540,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 531,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 518,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 513,
                                        columnNumber: 15
                                    }, this),
                                    !showAllProgrammes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "aria-hidden": "true",
                                        className: "mb-3 h-[2px] w-full overflow-hidden rounded-full bg-[var(--surface-border)]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            ref: progressBarRef,
                                            className: "h-full w-full origin-left bg-[var(--brand-emerald)] transition-transform duration-75",
                                            style: {
                                                transform: "scaleX(0.06)"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 558,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 554,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: viewportRef,
                                        className: showAllProgrammes ? "" : "-my-6 overflow-x-clip py-8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            ref: trackRef,
                                            className: showAllProgrammes ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" : "flex gap-6 will-change-transform",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FEATURED_PROGRAMMES"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                                    className: `msf-card flex flex-col overflow-hidden rounded-[24px] border border-[var(--surface-border)] bg-[var(--surface-card)] p-3.5 shadow-xs ${showAllProgrammes ? "transition hover:-translate-y-0.5 hover:shadow-md" : "programme-slide w-[78%] shrink-0 sm:w-[44%] lg:w-[30.5%]"}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[var(--surface-muted)]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: item.imageSrc,
                                                                    alt: item.imageAlt,
                                                                    loading: "lazy",
                                                                    className: "h-full w-full object-cover"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 588,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "absolute top-3 left-3 rounded-full bg-[#0b101b]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5cf00] backdrop-blur-sm",
                                                                    children: item.tag
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 594,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 587,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-start justify-between gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                    className: "text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]",
                                                                                    children: item.title
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                                    lineNumber: 602,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]",
                                                                                    children: item.subtitle
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                                    lineNumber: 605,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/msf-portal.tsx",
                                                                            lineNumber: 601,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>openJoinWith("Malappuram", item.wing),
                                                                            "aria-label": `Join ${item.title}`,
                                                                            className: "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eff4ff] text-[#1d63dc] transition hover:bg-[#dbeafe] dark:bg-[#1e293b] dark:text-[#60a5fa] dark:hover:bg-[#334155] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                                className: "h-4 w-4",
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                                lineNumber: 616,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/msf-portal.tsx",
                                                                            lineNumber: 610,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 600,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "mt-4 flex items-center justify-between border-t border-[var(--surface-border)] pt-3 text-[11px] font-mono text-[var(--ink-secondary)]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: item.date
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/msf-portal.tsx",
                                                                            lineNumber: 621,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: item.venue
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/msf-portal.tsx",
                                                                            lineNumber: 622,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 620,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 599,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, item.id, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 579,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 570,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 566,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 512,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/msf-portal.tsx",
                            lineNumber: 505,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 494,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "about",
                        className: "border-y border-[var(--surface-border)] bg-[var(--surface-card)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 items-end gap-8 lg:grid-cols-12",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-7",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                                    children: "About MSF Malappuram"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 641,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl",
                                                    children: "Standing with every student across Malappuram's schools, colleges & universities."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 644,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 640,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-5",
                                            children: "Inspired by the educational renaissance championed by Prof. C.H. Muhammed Koya, MSF Malappuram works for Plus One seat parity, transparent Calicut University governance, and women's campus representation through Haritha."
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 648,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 639,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-10 grid grid-cols-2 divide-y divide-[var(--surface-border)] rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] sm:grid-cols-4 sm:divide-x sm:divide-y-0",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DISTRICT_METRICS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-mono text-2xl font-bold tracking-tight text-[var(--brand-emerald)] sm:text-3xl",
                                                    children: item.value
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 656,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 text-sm font-semibold",
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 659,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-[var(--ink-secondary)]",
                                                    children: item.detail
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 660,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, item.label, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 655,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 653,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/msf-portal.tsx",
                            lineNumber: 638,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 634,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "wings",
                        className: "mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-8 max-w-2xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                        children: "Campus Wing & Haritha"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 675,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl",
                                        children: "Organized student collectives across every campus"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 678,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 674,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "tablist",
                                "aria-label": "MSF Malappuram Wings",
                                className: "flex flex-wrap gap-2 pb-6",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WING_PROGRAMS"].map((wing, idx)=>{
                                    const selected = wing.id === activeTabId;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        id: `tab-${wing.id}`,
                                        role: "tab",
                                        type: "button",
                                        "aria-selected": selected,
                                        "aria-controls": `panel-${wing.id}`,
                                        tabIndex: selected ? 0 : -1,
                                        onClick: ()=>setActiveTabId(wing.id),
                                        onKeyDown: (e)=>handleTabKeyDown(e, idx),
                                        className: `rounded-full px-5 py-2.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] sm:text-sm ${selected ? "bg-[#0f172a] text-white dark:bg-[#f5cf00] dark:text-[#0d1117]" : "border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"}`,
                                        children: wing.label
                                    }, wing.id, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 691,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 683,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: `panel-${activeWing.id}`,
                                role: "tabpanel",
                                "aria-labelledby": `tab-${activeWing.id}`,
                                className: "msf-card grid grid-cols-1 gap-8 rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs sm:p-8 lg:grid-cols-12",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4 lg:col-span-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center rounded-full bg-[var(--brand-gold-soft)] px-3 py-1 font-mono text-xs font-semibold text-[#7a5b00] dark:text-[#f5cf00]",
                                                children: activeWing.badge
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 720,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-2xl font-bold tracking-tight sm:text-3xl",
                                                children: activeWing.headline
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 723,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base",
                                                children: activeWing.summary
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 726,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pt-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>openJoinWith("Malappuram", activeWing.id === "haritha" ? "Haritha Wing" : activeWing.id === "plus-two" ? "Higher Secondary" : "College Unit"),
                                                    className: "inline-flex items-center gap-2 rounded-full bg-[#f5cf00] px-5 py-2.5 text-xs font-bold text-[#0d1117] transition hover:bg-[#ffe033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] sm:text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                "Connect with ",
                                                                activeWing.label
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 744,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 745,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 730,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 729,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 719,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col justify-between gap-5 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-5 lg:col-span-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3",
                                                children: activeWing.points.map((pt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-3 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "aria-hidden": "true",
                                                                className: "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-emerald)]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                lineNumber: 754,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[var(--ink-primary)]",
                                                                children: pt
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/msf-portal.tsx",
                                                                lineNumber: 758,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, pt, true, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 753,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 751,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between border-t border-[var(--surface-border)] pt-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-medium text-[var(--ink-secondary)]",
                                                        children: activeWing.metricLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 764,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-lg font-bold text-[var(--brand-emerald)]",
                                                        children: activeWing.metricValue
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 767,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 763,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 750,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 713,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 670,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "units",
                        className: "border-t border-[var(--surface-border)] bg-[var(--surface-card)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                                    children: "District Directory"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 783,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl",
                                                    children: "16 Assembly Constituency Committees"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 786,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-2 max-w-2xl text-sm text-[var(--ink-secondary)]",
                                                    children: "Locate your constituency unit across North, Central, Coastal, and East Malappuram to request student membership."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 789,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 782,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full lg:w-72",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: "unit-search",
                                                    className: "visually-hidden",
                                                    children: "Search Malappuram constituencies or colleges"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 795,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                            className: "pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-secondary)]",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 799,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            id: "unit-search",
                                                            type: "search",
                                                            value: query,
                                                            onChange: (e)=>setQuery(e.target.value),
                                                            placeholder: "Search town or college...",
                                                            className: "w-full rounded-full border border-[var(--surface-border)] bg-[var(--surface-bg)] py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[var(--brand-emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 803,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 798,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 794,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 781,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-7 flex flex-wrap items-center justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center gap-2",
                                            role: "group",
                                            "aria-label": "Filter by zone",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mr-1 font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)]",
                                                    children: "Zone:"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 821,
                                                    columnNumber: 17
                                                }, this),
                                                ZONE_FILTERS.map((zone)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        "aria-pressed": zoneFilter === zone,
                                                        onClick: ()=>setZoneFilter(zone),
                                                        className: `rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] ${zoneFilter === zone ? "bg-[var(--brand-emerald)] text-white" : "border border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"}`,
                                                        children: zone
                                                    }, zone, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 825,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 816,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center gap-2",
                                            role: "group",
                                            "aria-label": "Filter by wing",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mr-1 font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)]",
                                                    children: "Focus:"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 846,
                                                    columnNumber: 17
                                                }, this),
                                                WING_FILTERS.map((wing)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        "aria-pressed": wingFilter === wing,
                                                        onClick: ()=>setWingFilter(wing),
                                                        className: `rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] ${wingFilter === wing ? "bg-[#0f172a] text-white dark:bg-[#f5cf00] dark:text-[#0d1117]" : "border border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"}`,
                                                        children: wing
                                                    }, wing, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 850,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 841,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 815,
                                    columnNumber: 13
                                }, this),
                                filteredUnits.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-3xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-bg)] p-10 text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-base font-semibold",
                                            children: [
                                                "No constituency matches “",
                                                query,
                                                "”"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 869,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>{
                                                setQuery("");
                                                setZoneFilter("All");
                                                setWingFilter("All");
                                            },
                                            className: "mt-4 rounded-full border border-[var(--surface-border)] px-4 py-2 text-xs font-semibold hover:bg-[var(--surface-muted)]",
                                            children: "Reset filters"
                                        }, void 0, false, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 872,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 868,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
                                    children: filteredUnits.map((unit)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                            className: "msf-card flex flex-col justify-between rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-5 transition hover:border-[var(--brand-emerald)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-emerald)]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                                            className: "h-3.5 w-3.5",
                                                                            "aria-hidden": "true"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/msf-portal.tsx",
                                                                            lineNumber: 894,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        unit.zone,
                                                                        " Zone"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 893,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "rounded-full bg-[var(--surface-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]",
                                                                    children: [
                                                                        unit.campuses,
                                                                        " units"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 897,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 892,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "mt-2.5 text-lg font-bold tracking-tight",
                                                            children: unit.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 901,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]",
                                                            children: unit.highlights
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 904,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 891,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-5 flex items-center justify-between border-t border-[var(--surface-border)] pt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[11px] font-medium text-[var(--ink-secondary)]",
                                                            children: unit.activeWing
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 910,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>openJoinWith(unit.name, unit.activeWing === "Haritha" ? "Haritha Wing" : unit.activeWing === "Higher Secondary" ? "Higher Secondary" : "College Unit"),
                                                            className: "inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-emerald)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Connect"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 927,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                    className: "h-3 w-3",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/msf-portal.tsx",
                                                                    lineNumber: 928,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 913,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 909,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, unit.id, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 887,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/msf-portal.tsx",
                                    lineNumber: 885,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/msf-portal.tsx",
                            lineNumber: 780,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 776,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "events",
                        className: "mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-emerald)]",
                                                children: "Events & Advisories"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 945,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "mt-2 text-4xl font-bold tracking-[-0.03em] sm:text-5xl",
                                                children: "Recent district announcements"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 948,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 944,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                className: "h-4 w-4 text-[var(--brand-emerald)]",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 953,
                                                columnNumber: 15
                                            }, this),
                                            "MSF Malappuram District Secretariat"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 952,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 943,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-5 md:grid-cols-2",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BULLETINS"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "msf-card flex flex-col justify-between rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-2.5 text-xs",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "rounded-full bg-[var(--brand-emerald)] px-3 py-0.5 font-semibold text-white",
                                                            children: item.category
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 969,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-mono text-[var(--ink-secondary)]",
                                                            children: item.date
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/msf-portal.tsx",
                                                            lineNumber: 972,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 968,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "mt-3 text-xl font-bold tracking-tight",
                                                    children: item.title
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 976,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]",
                                                    children: item.summary
                                                }, void 0, false, {
                                                    fileName: "[project]/components/msf-portal.tsx",
                                                    lineNumber: 979,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/msf-portal.tsx",
                                            lineNumber: 967,
                                            columnNumber: 17
                                        }, this)
                                    }, item.id, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 963,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 961,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0b1220] p-8 text-white shadow-xl sm:flex-row sm:items-center sm:p-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "max-w-xl space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#f5cf00]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$handshake$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartHandshake$3e$__["HeartHandshake"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/msf-portal.tsx",
                                                        lineNumber: 991,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Membership & Units"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 990,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-3xl font-bold tracking-[-0.02em] sm:text-4xl",
                                                children: "Be part of MSF Malappuram on your campus"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 994,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm leading-relaxed text-white/80",
                                                children: "Register with your assembly constituency committee for campus union mentorship, Haritha leadership tracks, and Vidya academic helpdesks."
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 997,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 989,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>openJoinWith("Malappuram", "College Unit"),
                                        className: "inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f5cf00] px-6 py-3.5 text-sm font-bold text-[#0d1117] transition hover:bg-[#ffe033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                className: "h-4 w-4",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 1006,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Apply for Membership"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 1007,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1001,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 988,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 939,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/msf-portal.tsx",
                lineNumber: 463,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "border-t border-[var(--surface-border)] bg-white text-[#101828]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 pt-12 pb-4 sm:px-8 md:flex-row md:items-end",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3.5 text-[#056037]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$msf$2d$emblem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MsfEmblem"], {
                                        className: "h-10 w-10 shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1017,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-display text-base font-bold text-[#101828]",
                                                children: "Muslim Students Federation — Malappuram District Committee"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 1019,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-[#475467]",
                                                children: "Down Hill, Malappuram, Kerala 676519 · Learn · Struggle · Serve"
                                            }, void 0, false, {
                                                fileName: "[project]/components/msf-portal.tsx",
                                                lineNumber: 1022,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1018,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 1016,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-5 text-xs font-semibold text-[#344054]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#about",
                                        className: "hover:text-[#056037]",
                                        children: "About"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1029,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#programmes",
                                        className: "hover:text-[#056037]",
                                        children: "Programmes"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1032,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#wings",
                                        className: "hover:text-[#056037]",
                                        children: "Campus Wing"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1035,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#units",
                                        className: "hover:text-[#056037]",
                                        children: "Constituencies"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1038,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#events",
                                        className: "hover:text-[#056037]",
                                        children: "Events"
                                    }, void 0, false, {
                                        fileName: "[project]/components/msf-portal.tsx",
                                        lineNumber: 1041,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/msf-portal.tsx",
                                lineNumber: 1028,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 1015,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/images/malappuram-panorama.png",
                            alt: "Illustrated panorama of Malappuram and Kerala heritage landmarks including Pookkottur Gate, coastal bridge, riverfront, and football",
                            loading: "lazy",
                            className: "block h-auto max-h-[420px] w-full object-cover object-bottom select-none"
                        }, void 0, false, {
                            fileName: "[project]/components/msf-portal.tsx",
                            lineNumber: 1048,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 1047,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#044729] px-5 py-3 text-center font-mono text-[11px] tracking-wider text-white/90 sm:px-8",
                        children: "MSF MALAPPURAM · STUDENT SOLIDARITY ACROSS ALL 16 ASSEMBLY CONSTITUENCIES"
                    }, void 0, false, {
                        fileName: "[project]/components/msf-portal.tsx",
                        lineNumber: 1056,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/msf-portal.tsx",
                lineNumber: 1014,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$join$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JoinModal"], {
                open: modalOpen,
                onClose: ()=>setModalOpen(false),
                defaultConstituency: modalConstituency,
                defaultWing: modalWing
            }, void 0, false, {
                fileName: "[project]/components/msf-portal.tsx",
                lineNumber: 1061,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/msf-portal.tsx",
        lineNumber: 264,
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

//# sourceMappingURL=_0w7a3jnfe9eqa._.js.map