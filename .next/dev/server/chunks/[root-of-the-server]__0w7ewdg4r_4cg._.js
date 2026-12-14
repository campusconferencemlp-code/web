module.exports=[(()=>{"use strict";return["[project]/app/api/committee/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/msf-data.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/committee-store.ts [app-route] (ecmascript)");
;
;
;
async function GET() {
    const members = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readCommitteeMembers"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        members
    });
}
async function POST(request) {
    try {
        const body = await request.json();
        const name = String(body.name || "").trim();
        const role = String(body.role || "Committee Member").trim();
        const constituency = String(body.constituency || "Malappuram").trim();
        if (!name) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Member name is required"
            }, {
                status: 400
            });
        }
        const members = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readCommitteeMembers"])();
        const id = `custom-${Date.now()}`;
        const level = body.level === "district" ? "district" : "constituency";
        const matchedConst = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CONSTITUENCY_COMMITTEES"].find((c)=>c.name === constituency);
        let photoSrc = body.photoSrc?.trim() || undefined;
        if (body.photoDataUrl) {
            try {
                photoSrc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveUploadedPhoto"])(id, body.photoDataUrl);
            } catch  {
                photoSrc = body.photoDataUrl;
            }
        }
        const created = {
            id,
            name,
            role,
            level,
            constituency,
            zone: level === "district" ? "District" : matchedConst?.zone ?? "Central",
            phone: String(body.phone || "+91 98470 00000").trim(),
            bloodGroup: body.bloodGroup || "O+",
            email: String(body.email || "").trim() || `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@msfmalappuram.org`,
            instagram: String(body.instagram || "").trim() || "https://www.instagram.com/msf_malappuram_dc_official/",
            facebook: String(body.facebook || "").trim() || "https://facebook.com/msfmalappuram",
            photoSrc,
            stampColor: body.stampColor || __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STAMP_PALETTE"][members.length % __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STAMP_PALETTE"].length],
            qrCodeId: `MSF-MLP-${level === "district" ? "DC" : "AC"}-${String(members.length + 1).padStart(3, "0")}`
        };
        const next = [
            created,
            ...members
        ];
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeCommitteeMembers"])(next);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            member: created,
            members: next
        }, {
            status: 201
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unable to save committee member"
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        const body = await request.json();
        const id = String(body.id || "").trim();
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Member id is required"
            }, {
                status: 400
            });
        }
        const members = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readCommitteeMembers"])();
        const idx = members.findIndex((m)=>m.id === id);
        if (idx < 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Member not found"
            }, {
                status: 404
            });
        }
        const existing = members[idx];
        let photoSrc = body.photoSrc !== undefined ? body.photoSrc.trim() || undefined : existing.photoSrc;
        if (body.photoDataUrl) {
            try {
                photoSrc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveUploadedPhoto"])(id, body.photoDataUrl);
            } catch  {
                photoSrc = body.photoDataUrl;
            }
        }
        const constituency = body.constituency?.trim() || existing.constituency;
        const level = body.level || existing.level;
        const matchedConst = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CONSTITUENCY_COMMITTEES"].find((c)=>c.name === constituency);
        const updated = {
            ...existing,
            name: body.name?.trim() || existing.name,
            role: body.role?.trim() || existing.role,
            level,
            constituency,
            zone: level === "district" ? "District" : matchedConst?.zone ?? existing.zone,
            phone: body.phone?.trim() || existing.phone,
            bloodGroup: body.bloodGroup || existing.bloodGroup,
            email: body.email?.trim() || existing.email,
            instagram: body.instagram?.trim() || existing.instagram,
            facebook: body.facebook?.trim() || existing.facebook,
            stampColor: body.stampColor || existing.stampColor,
            photoSrc
        };
        const next = [
            ...members
        ];
        next[idx] = updated;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeCommitteeMembers"])(next);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            member: updated,
            members: next
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unable to update member"
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        if (searchParams.get("action") === "reset") {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeCommitteeMembers"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_COMMITTEE_MEMBERS"]);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                members: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_COMMITTEE_MEMBERS"]
            });
        }
        const id = searchParams.get("id");
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Member id is required"
            }, {
                status: 400
            });
        }
        const members = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readCommitteeMembers"])();
        const next = members.filter((m)=>m.id !== id);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$committee$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeCommitteeMembers"])(next);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            members: next
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unable to delete member"
        }, {
            status: 500
        });
    }
}
}),"[project]/data/msf-data.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CONSTITUENCY_COMMITTEES",
    ()=>CONSTITUENCY_COMMITTEES,
    "DEFAULT_COMMITTEE_MEMBERS",
    ()=>DEFAULT_COMMITTEE_MEMBERS,
    "DISTRICT_ARCHIVE_LEADERS",
    ()=>DISTRICT_ARCHIVE_LEADERS,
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
    "STAMP_PALETTE",
    ()=>STAMP_PALETTE,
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
        timestamp: "12 December 2026",
        caption: "Student Unity & Educational Rights Convention — MSF Malappuram District Unit Campaign 2026.",
        location: "Malappuram District",
        likes: "2.1k likes",
        imageSrc: "/images/ig-poster-1.jpg",
        imageAlt: "MSF Malappuram Student Unity and Educational Rights poster",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-2",
        handle: INSTAGRAM_HANDLE,
        timestamp: "04 December 2026",
        caption: "Campus Solidarity Forum: standing together for fair examinations and student dignity across Malappuram.",
        location: "Perinthalmanna",
        likes: "1.9k likes",
        imageSrc: "/images/ig-poster-2.jpg",
        imageAlt: "Royal blue campus solidarity poster for MSF Malappuram",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-3",
        handle: INSTAGRAM_HANDLE,
        timestamp: "22 November 2026",
        caption: "Welcome to Campus · Vidya Academic Orientation & Plus One Admissions Desk across 16 constituencies.",
        location: "Malappuram",
        likes: "1.7k likes",
        imageSrc: "/images/ig-poster-3.jpg",
        imageAlt: "Bright coral illustrated campus welcome poster",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-4",
        handle: INSTAGRAM_HANDLE,
        timestamp: "09 October 2026",
        caption: "MSF Campus Express District Finale & Honours Felicitation Conclave.",
        location: "Manjeri & Tirur",
        likes: "2.4k likes",
        imageSrc: "/images/prog-summit.jpg",
        imageAlt: "Vidya Summit emerald and gold graphic poster",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-5",
        handle: INSTAGRAM_HANDLE,
        timestamp: "18 September 2026",
        caption: "Youth Literary & Cultural Fest — celebrating creative campus voices across Calicut University belt.",
        location: "Down Hill, Malappuram",
        likes: "1.5k likes",
        imageSrc: "/images/ig-poster-4.jpg",
        imageAlt: "Deep charcoal golden crescent youth festival poster",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-6",
        handle: INSTAGRAM_HANDLE,
        timestamp: "03 September 2026",
        caption: "Standing united for campus safety, student dignity, and Haritha leadership across Malappuram.",
        location: "Tirurangadi",
        likes: "2.8k likes",
        imageSrc: "/images/haritha-summit.jpg",
        imageAlt: "Haritha leadership convention delegates",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-7",
        handle: INSTAGRAM_HANDLE,
        timestamp: "22 July 2026",
        caption: "Unit Conference Series kicking off across arts, science, and higher secondary units.",
        location: "Kondotty",
        likes: "1.3k likes",
        imageSrc: "/images/unit-conference.jpg",
        imageAlt: "Unit conference stage and student audience",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-8",
        handle: INSTAGRAM_HANDLE,
        timestamp: "18 July 2026",
        caption: "Sahapadi Textbook & Backpack Distribution Campaign — peer solidarity in action.",
        location: "Ponnani & Nilambur",
        likes: "1.8k likes",
        imageSrc: "/images/prog-sahapadi.jpg",
        imageAlt: "Volunteers handing over Sahapadi backpacks and books",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-9",
        handle: INSTAGRAM_HANDLE,
        timestamp: "01 June 2026",
        caption: "District Campus Conclave auditorium session addressing four-year degree transitions.",
        location: "Malappuram Town Hall",
        likes: "1.6k likes",
        imageSrc: "/images/hero-auditorium.jpg",
        imageAlt: "Students gathered inside auditorium",
        url: INSTAGRAM_URL
    },
    {
        id: "ig-post-10",
        handle: INSTAGRAM_HANDLE,
        timestamp: "26 May 2026",
        caption: "Higher Education Policy Seminar & Student Union Representatives Training.",
        location: "Kottakkal",
        likes: "1.2k likes",
        imageSrc: "/images/prog-seminar.jpg",
        imageAlt: "Academic seminar inside college hall",
        url: INSTAGRAM_URL
    }
];
const RAW_NEWS_ARTICLES = [
    {
        id: "thehindu-campus-express",
        publisherId: "thehindu",
        publisherName: "The Hindu",
        date: "08 Oct 2026",
        publishedAt: "2026-10-08T21:20:17+05:30",
        url: "https://www.thehindu.com/news/national/kerala/msf-campus-express-campaign-to-conclude-on-oct-9/article71560543.ece",
        title: "MSF ‘Campus Express’ campaign to conclude on Oct. 9",
        excerpt: "The MSF Campus Express outreach toured colleges across Malappuram including Mankada, Perinthalmanna, Tirurkad, and Ramapuram before concluding on October 9.",
        imageSrc: "/images/news/hindu-campus-express.jpg",
        imageAlt: "MSF Campus Express outreach photograph from The Hindu"
    },
    {
        id: "onmanorama-onam-cyber-action",
        publisherId: "onmanorama",
        publisherName: "Onmanorama",
        date: "03 Sep 2026",
        publishedAt: "2026-09-03T17:35:31+05:30",
        url: "https://www.onmanorama.com/news/kerala/2026/09/03/morphed-images-of-female-students-from-onam-event-surface-in-malappuram-msf-seeks-police-action.html",
        title: "Morphed images of female students from Onam event surface in Malappuram; MSF seeks police action",
        excerpt: "MSF Malappuram approached the District Police Chief seeking urgent cybercrime investigation and strict action against circulation of morphed photos of college women.",
        imageSrc: "/images/news/onmanorama-msf.jpg",
        imageAlt: "MSF banner photo used in Onmanorama report on Malappuram police action"
    },
    {
        id: "nie-staff-resolution",
        publisherId: "newindianexpress",
        publisherName: "The New Indian Express",
        date: "06 Jul 2026",
        publishedAt: "2026-07-06T02:33:31Z",
        url: "https://www.newindianexpress.com/states/kerala/2026/Jul/06/msf-resolution-targets-league-ministers-over-staff-appointments",
        title: "MSF resolution targets League ministers over staff appointments",
        excerpt: "The MSF Malappuram district committee adopted a resolution urging transparency and recognition of grassroots student activists in ministerial personal staff appointments.",
        imageSrc: "/images/news/nie-staff.jpg",
        imageAlt: "MSF speaker addressing a meeting reported by The New Indian Express"
    },
    {
        id: "thehindu-plus-one-batches",
        publisherId: "thehindu",
        publisherName: "The Hindu",
        date: "20 Jun 2024",
        publishedAt: "2024-06-20T20:20:27+05:30",
        url: "https://www.thehindu.com/news/national/kerala/msf-protest-for-additional-plus-one-batches-in-malappuram-continues/article68312855.ece",
        title: "MSF protest for additional Plus One batches in Malappuram continues",
        excerpt: "Student agitations in Malappuram pressed for permanent additional Plus One batches across Science, Commerce, and Humanities to resolve the district's annual seat shortage.",
        imageSrc: "/images/news/hindu-plus-one.jpg",
        imageAlt: "MSF protest for additional Plus One batches in Malappuram reported by The Hindu"
    }
];
const NEWS_ARTICLES = [
    ...RAW_NEWS_ARTICLES
].sort((a, b)=>Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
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
    // 1. President, General Secretary, Treasurer (3)
    {
        id: "dc-1",
        name: "Muhammed Suhail T.P.",
        role: "District President",
        constituency: "Malappuram",
        phone: "+91 98470 21001",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#0f8a3c"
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
        accentColor: "#d92d20"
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
        accentColor: "#1d56d4"
    },
    // 2. Vice Presidents (10)
    {
        id: "vp-1",
        name: "Salmanul Faris C.K.",
        role: "District Vice President",
        constituency: "Kondotty",
        phone: "+91 98470 21004",
        bloodGroup: "A+",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#0f8a3c"
    },
    {
        id: "vp-2",
        name: "Aysha Fidha V.",
        role: "District Vice President",
        constituency: "Perinthalmanna",
        phone: "+91 98470 21005",
        bloodGroup: "AB+",
        instagram: INSTAGRAM_URL,
        accentColor: "#6d28d9"
    },
    {
        id: "vp-3",
        name: "Jasil Ahamed K.T.",
        role: "District Vice President",
        constituency: "Tirurangadi",
        phone: "+91 98470 21006",
        bloodGroup: "B+",
        instagram: INSTAGRAM_URL,
        accentColor: "#1d56d4"
    },
    {
        id: "vp-4",
        name: "Basith Ali P.",
        role: "District Vice President",
        constituency: "Nilambur",
        phone: "+91 98470 21007",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        accentColor: "#eab308"
    },
    {
        id: "vp-5",
        name: "Rifana Sherin P.",
        role: "District Vice President",
        constituency: "Kottakkal",
        phone: "+91 98470 21008",
        bloodGroup: "O-",
        instagram: INSTAGRAM_URL,
        accentColor: "#c026d3"
    },
    {
        id: "vp-6",
        name: "Mubashir Rahman C.",
        role: "District Vice President",
        constituency: "Ponnani",
        phone: "+91 98470 21009",
        bloodGroup: "A+",
        instagram: INSTAGRAM_URL,
        accentColor: "#ea580c"
    },
    {
        id: "vp-7",
        name: "Hisham Naufal V.",
        role: "District Vice President",
        constituency: "Vengara",
        phone: "+91 98470 21010",
        bloodGroup: "B-",
        instagram: INSTAGRAM_URL,
        accentColor: "#d92d20"
    },
    {
        id: "vp-8",
        name: "Shuhaib K.P.",
        role: "District Vice President",
        constituency: "Tanur",
        phone: "+91 98470 21011",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        accentColor: "#0f8a3c"
    },
    {
        id: "vp-9",
        name: "Nashidul Haq T.",
        role: "District Vice President",
        constituency: "Wandoor",
        phone: "+91 98470 21012",
        bloodGroup: "AB-",
        instagram: INSTAGRAM_URL,
        accentColor: "#1d56d4"
    },
    {
        id: "vp-10",
        name: "Shafeeq Babu M.",
        role: "District Vice President",
        constituency: "Eranad",
        phone: "+91 98470 21013",
        bloodGroup: "A-",
        instagram: INSTAGRAM_URL,
        accentColor: "#6d28d9"
    },
    // 3. Joint Secretaries (9)
    {
        id: "js-1",
        name: "Anshid Hashim M.",
        role: "District Joint Secretary",
        constituency: "Vallikkunnu",
        phone: "+91 98470 21014",
        bloodGroup: "AB-",
        instagram: INSTAGRAM_URL,
        facebook: "https://facebook.com",
        accentColor: "#0f8a3c"
    },
    {
        id: "js-2",
        name: "Fasilul Haque V.P.",
        role: "District Joint Secretary",
        constituency: "Vengara",
        phone: "+91 98470 21015",
        bloodGroup: "A-",
        instagram: INSTAGRAM_URL,
        accentColor: "#1d56d4"
    },
    {
        id: "js-3",
        name: "Safwan Ameen T.",
        role: "District Joint Secretary",
        constituency: "Ponnani",
        phone: "+91 98470 21016",
        bloodGroup: "B-",
        instagram: INSTAGRAM_URL,
        accentColor: "#eab308"
    },
    {
        id: "js-4",
        name: "Rashid Koya M.",
        role: "District Joint Secretary",
        constituency: "Eranad",
        phone: "+91 98470 21017",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        accentColor: "#d92d20"
    },
    {
        id: "js-5",
        name: "Hana Fathima C.",
        role: "District Joint Secretary",
        constituency: "Mankada",
        phone: "+91 98470 21018",
        bloodGroup: "A+",
        instagram: INSTAGRAM_URL,
        accentColor: "#c026d3"
    },
    {
        id: "js-6",
        name: "Unais Thangal P.",
        role: "District Joint Secretary",
        constituency: "Thavanur",
        phone: "+91 98470 21019",
        bloodGroup: "B+",
        instagram: INSTAGRAM_URL,
        accentColor: "#ea580c"
    },
    {
        id: "js-7",
        name: "Ramees P.K.",
        role: "District Joint Secretary",
        constituency: "Malappuram",
        phone: "+91 98470 21020",
        bloodGroup: "O-",
        instagram: INSTAGRAM_URL,
        accentColor: "#0f8a3c"
    },
    {
        id: "js-8",
        name: "Midlaj K.T.",
        role: "District Joint Secretary",
        constituency: "Tirur",
        phone: "+91 98470 21021",
        bloodGroup: "A+",
        instagram: INSTAGRAM_URL,
        accentColor: "#6d28d9"
    },
    {
        id: "js-9",
        name: "Afsal Sadiq M.",
        role: "District Joint Secretary",
        constituency: "Manjeri",
        phone: "+91 98470 21022",
        bloodGroup: "O+",
        instagram: INSTAGRAM_URL,
        accentColor: "#1d56d4"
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
const DISTRICT_ARCHIVE_LEADERS = [
    {
        id: "leader-ch-muhammed-koya",
        name: "CH Muhammed Koya",
        duration: "1927–1983",
        photoSrc: "/images/leaders/ch-muhammed-koya.jpg"
    },
    {
        id: "leader-muhammad-ali-shihab",
        name: "Panakkad Sayed Muhammad Ali Shihab Thangal",
        duration: "1936–2009",
        photoSrc: "/images/leaders/shihab-thangal.jpg"
    },
    {
        id: "leader-hyder-ali-shihab",
        name: "Panakkad Sayed Hyder Ali Shihab Thangal",
        duration: "1947–2022",
        photoSrc: "/images/leaders/hyderali-thangal.jpg"
    },
    {
        id: "leader-seethi-sahib",
        name: "K. M. Seethi Sahib",
        duration: "1899–1961",
        photoSrc: "/images/leaders/seethi-sahib.jpg"
    },
    {
        id: "leader-e-ahammed",
        name: "E Ahammed",
        duration: "1938–2017",
        photoSrc: "/images/leaders/e-ahammed.jpg"
    }
];
const STAMP_PALETTE = [
    "#0f8a3c",
    "#d92d20",
    "#1d56d4",
    "#eab308",
    "#c026d3",
    "#6d28d9",
    "#ea580c"
];
function slugifyEmailName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "");
}
const DEFAULT_COMMITTEE_MEMBERS = [
    ...DISTRICT_COMMITTEE.map((m, i)=>({
            id: m.id,
            name: m.name,
            role: m.role,
            level: "district",
            constituency: m.constituency,
            zone: "District",
            phone: m.phone,
            bloodGroup: m.bloodGroup,
            email: `${slugifyEmailName(m.name)}@msfmalappuram.org`,
            instagram: m.instagram ?? INSTAGRAM_URL,
            facebook: m.facebook ?? "https://facebook.com/msfmalappuram",
            photoSrc: undefined,
            stampColor: STAMP_PALETTE[i % STAMP_PALETTE.length],
            qrCodeId: `MSF-MLP-DC-${String(i + 1).padStart(3, "0")}`
        })),
    ...CONSTITUENCY_COMMITTEES.flatMap((group, gIdx)=>group.officers.map((officer, oIdx)=>({
                id: officer.id,
                name: officer.name,
                role: `${group.name} ${officer.role}`,
                level: "constituency",
                constituency: group.name,
                zone: group.zone,
                phone: officer.phone,
                bloodGroup: officer.bloodGroup,
                email: `${slugifyEmailName(officer.name)}@msfmalappuram.org`,
                instagram: officer.instagram ?? INSTAGRAM_URL,
                facebook: "https://facebook.com/msfmalappuram",
                photoSrc: undefined,
                stampColor: STAMP_PALETTE[(gIdx * 3 + oIdx + 2) % STAMP_PALETTE.length],
                qrCodeId: `MSF-MLP-${group.id.slice(0, 3).toUpperCase()}-${String(oIdx + 1).padStart(2, "0")}`
            })))
];
}),"[project]/lib/committee-store.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "readCommitteeMembers",
    ()=>readCommitteeMembers,
    "saveUploadedPhoto",
    ()=>saveUploadedPhoto,
    "writeCommitteeMembers",
    ()=>writeCommitteeMembers
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/msf-data.ts [app-route] (ecmascript)");
;
;
;
const STORE_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data", "committee-store.json");
const UPLOAD_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", "uploads", "committee");
async function readCommitteeMembers() {
    try {
        const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].readFile(STORE_PATH, "utf-8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch  {
    // Store not created yet; initialize lazily
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$msf$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_COMMITTEE_MEMBERS"];
}
async function writeCommitteeMembers(members) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(STORE_PATH), {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(STORE_PATH, JSON.stringify(members, null, 2), "utf-8");
}
async function saveUploadedPhoto(memberId, dataUrl) {
    const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl);
    if (!match) return dataUrl;
    const ext = match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
    const fileName = `${memberId}-${Date.now()}.${ext}`;
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(UPLOAD_DIR, fileName);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].mkdir(UPLOAD_DIR, {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(filePath, Buffer.from(match[2], "base64"));
    return `/uploads/committee/${fileName}`;
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:fs [external] (node:fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0w7ewdg4r_4cg._.js.map