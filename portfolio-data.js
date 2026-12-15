// Portfolio content. index.html renders everything from this object.
// Any section left empty ([] or omitted) is hidden automatically.
// Text fields accept `inline code` and **bold**.
// PUBLIC version: internal product, repo, class and branch names made generic.
// The full-detail version is ../private/portfolio-data.private.js (do not publish it).
// Sources: resume, engineering portfolio, work log. Updated 2026-12-15.
window.PORTFOLIO = {
  profile: {
    name: "Dirajkumar R",
    initials: "DK",       // shown in the round badge until a photo is added
    title: ".NET Developer · BIM / CAD Geometry (C# / WPF)",
    tagline: "**2+ years of .NET and BIM.** I built the steel-connection engine of a BIM CAD platform: parts that place, orient, cut and re-fit themselves as the 3D model changes. I also lead code reviews and mentor new developers.",
    location: "Chennai, Tamil Nadu, India",
    availability: "Open to relocation: Gulf, UK, Europe and beyond",
    notice: "Available with one-month notice",
    demoUrl: "demo.html",   // interactive 3D connection demo (my own code, not employer code)
    email: "dirajkumarr0@gmail.com",
    phone: "",            // left off the public page on purpose; resume has it
    photo: "",            // put photo.jpg next to index.html and set "photo.jpg"; initials show until then
    resumeUrl: "resume.pdf",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dirajforge" },
      { label: "GitHub", url: "https://github.com/DIRAJKUMAR-R" }
    ]
  },

  stats: [
    { value: "2+", label: "years building BIM software" },
    { value: "6", label: "product subsystems shipped end to end" },
    { value: "500", label: "commits on the connection engine I lead" },
    { value: "89", label: "safety-net tests written before a risky refactor" }
  ],

  about: [
    ".NET developer with 2+ years in BIM software at **RGS Construction Technologies**, Chennai. I joined as an intern in June 2024 and went full-time in May 2025.",
    "I work on the company's **steel-detailing BIM CAD platform** (C#/.NET 8, WPF + VTK), across three repositories: core entities and geometry, the connection engine, and the desktop application.",
    "Since Dec 2025 I have been the main author of the **Fitting / connection engine**. It places clip angles, shear plates, end and base plates and stiffeners onto steel members by mating faces. Each part is then auto-oriented, trimmed to the available face, cut into its parent where needed, validated, and re-computed whenever the model moves.",
    "Before that I shipped the fastener/bolt subsystem, part marking and numbering, the filter system, an internal tool-authoring app, the WPF property-editor framework, modelling tools and 2D drafting dimensions.",
    "I also review code, mentor fresher developers in C#, MVVM and vector maths, and onboard new team members to the architecture. I'm looking for roles at AEC and BIM software companies, in India or abroad."
  ],

  experienceLead: "",
  experience: [
    {
      role: ".NET Developer (full-time)",
      company: "RGS Construction Technologies Pvt Ltd",
      location: "Chennai, Tamil Nadu",
      start: "May 2025",
      end: "Present",
      open: true,
      summary: "A steel-detailing BIM CAD platform (C#/.NET 8, WPF, VTK) in three repositories: core (entities, data, geometry), the connection engine, and the desktop app and workflows.",
      highlights: [
        "Main author of the steel **connection/fitting engine** (about 500 commits across 3 repos): face-mating placement, auto-orientation, CSG cuts, live re-computation.",
        "Designed a **multi-candidate orientation search** (roll about the primary normal, ray-cast to anti-parallel faces, rank by gap then overlap), plus key-press candidate cycling and persisted replay.",
        "Built **formula-driven parametric plates** whose section legs read live member, secondary-member and cope dimensions.",
        "Decoupled the engine into its own module and split a monolithic manager into four single-responsibility services with extension points.",
        "Introduced an **89-case golden-master test net** before a risky refactor; it caught a production coordinate-frame bug.",
        "Root-caused a platform-wide **Undo failure** (spurious undo entries from a missing collection clear), which also removed a 25-second delete.",
        "Shipped the **fastener/bolt subsystem**, **part marking and numbering**, the **filter system** and an internal **tool-authoring app**.",
        "Led a development team: coordinated tasks, ran **code reviews** and enforced SOLID and clean-code standards.",
        "Mentored fresher developers in C#, MVVM, vector maths and BIM workflows, and onboarded new team members.",
        "Used AI-assisted development to speed delivery and generate test cases, raising code coverage.",
        "Wrote a 21-page feature concept document, a SOLID audit with a nine-phase plan, and a recompute performance plan."
      ],
      tech: ["C#", ".NET 8", "WPF", "MVVM", "VTK", "NUnit", "Clipper", "CSG", "JSON / MessagePack", "Git"]
    },
    {
      role: "BIM Software Development Intern",
      company: "RGS Construction Technologies Pvt Ltd",
      location: "Chennai, Tamil Nadu",
      start: "Jun 2024",
      end: "May 2025",
      open: false,
      summary: "Built the platform's drafting, property and modelling foundations in C#, .NET, WPF and MVVM; converted to full-time after 11 months.",
      highlights: [
        "Built **2D drafting entities and dimensions**: arc, polyline, multiline text, leader and grid; aligned, angular, arc-length, radial and linear dimensions.",
        "Built the **WPF property-editor framework**: an attribute-driven grid with about a dozen editor types, job and user preferences, and custom properties.",
        "Shipped **modelling tools**: Offset, Divide, Extend, Break at Segments, Line Cut and Fit Part End.",
        "Applied vector maths for geometric computations and model transformations.",
        "Integrated Entity Framework for data access and persistence."
      ],
      tech: ["C#", ".NET", "WPF", "MVVM", "Entity Framework", "2D geometry"]
    }
  ],

  projectsLead: "My three strongest projects first. Click a card for the problem, what I built and the outcome.",
  projectsInitial: 3,   // cards shown before "Show all projects"
  // Each project may have media: [{ src: "media/file.gif", caption: "..." }] (png, jpg, gif, webp or mp4).
  projects: [
    {
      title: "Fitting / connection engine",
      link: "demo.html", linkLabel: "Try the 3D demo",
      period: "Dec 2025 – Nov 2026",
      featured: true,
      tags: ["Geometry", "Architecture", "Flagship"],
      summary: "Places steel connection parts on members by face mating and keeps them seated, validated and cut as the model changes.",
      problem: "Detailers needed clip angles, shear plates, end/base plates and stiffeners that snap onto members and stay correct when members move, slope, get coped or are mirrored.",
      approach: [
        "Moved the engine into its own module and split the monolithic fitting manager into four single-responsibility services with strategy, rule and renderer extension points.",
        "Six-stage placement pipeline with tri-state validation, central tolerances and a per-recompute issue sink.",
        "Workflows: Smart Fit, fit to face, fit between faces, two-parent brackets with span-follow and measured anchor offsets, library placement.",
        "Hover ghost preview with pair-coloured face outlines; red reserved for invalid faces.",
        "Fit All Intersecting Areas: one fitting per clear pocket where crossing members split a face."
      ],
      outcome: "Used for clip angles, plates, tees, stiffeners and brackets on column and beam parents; about 500 commits across three repos.",
      tech: ["C#", "Linear algebra", "CSG", "Clipper", "VTK", "NUnit"]
    },
    {
      title: "Configured-face orientation search",
      link: "demo.html", linkLabel: "Try the 3D demo",
      featured: true,
      period: "Sep 2026",
      tags: ["Geometry", "Algorithms"],
      summary: "Auto-rotates a re-used fitting so its secondary faces mate with nearby members.",
      problem: "Library fittings re-applied in a new joint came in at the wrong roll, so their secondary faces missed the neighbouring members.",
      approach: [
        "Collect anti-parallel target normals from nearby shapes, excluding the primary parent.",
        "Roll about the primary face normal around the Start–End midpoint; ray-cast each configured face to its target plane.",
        "Rank by tightest gap, then overlap; demote poses whose roll fights the member direction.",
        "Key-press cycling through all viable poses in the ghost, with a status-bar HUD.",
        "A persisted candidate replay keeps the chosen pose when a property edit triggers a recompute."
      ],
      outcome: "Re-applied fittings land in the intended pose, and the user can pick another viable pose with one key.",
      tech: ["Ray–plane intersection", "Rotation matrices", "C#"]
    },
    {
      title: "Golden-master test net",
      featured: true,
      period: "Aug 2026",
      tags: ["Testing", "Architecture"],
      summary: "89 characterization tests froze working behaviour before a risky refactor.",
      problem: "Extending fittings from columns to beams had broken the working column case.",
      approach: [
        "A dedicated test branch with a tiered P0–P3 NUnit suite: end-to-end placement, failure matrix, mirror, library round-trip, clash carving and more.",
        "A member-frame interface as a refactoring seam, routing about 68 extrude-only call sites one at a time."
      ],
      outcome: "Found a production world-vs-local frame bug; the full suite reached 1,379/1,379 green.",
      tech: ["NUnit", "DI", "Refactoring"]
    },
    {
      title: "Parametric framing-scope plates",
      featured: true,
      period: "Oct – Nov 2026",
      tags: ["Geometry", "Parametric"],
      summary: "Section formulas such as primary member height read live joint geometry, so one plate definition fits every joint.",
      problem: "Shear plates had to be redrawn for each member size and cope.",
      approach: [
        "Reserved tokens for the primary and secondary members, top and bottom copes and the clear web, resolved through the existing formula engine.",
        "Bounding-box A/B/C/D sizing, thickness and Start/End offset formulas, and a Map Framing dialog.",
        "Found that Section libraries ignore custom points at render time and swapped plates to a Draw library.",
        "All new code gated behind a feature flag and tagged removable, keeping legacy fittings byte-identical."
      ],
      outcome: "Groundwork for a generic custom shear-connection engine; works on straight, sloped and diagonal members.",
      tech: ["Formula engine", "C#", "WPF"]
    },
    {
      title: "Cuts and CSG for connections",
      period: "Jul – Oct 2026",
      tags: ["Geometry", "CSG"],
      summary: "Recess, parent cut, clash carving and opening projection so parts and members fit physically.",
      problem: "Plates clashed with members, members needed trimming flush to plates, and openings did not pass through parts.",
      approach: [
        "End/base-plate recess with auto Fit-Part-End trim and Size To Parent Section.",
        "Cut Parent To Fitting (BoundingBox / Leg depth by ray).",
        "Remove Fitting Clash carving support members with bounding-box or profile clearance.",
        "Remove Features in Fitting: exact-profile Part-Cut projection of openings and copes.",
        "Flush end caps whose CSG cut provably straddles the body (no vanishing parts)."
      ],
      outcome: "Physically consistent models with cuts that clean up with the part and undo in one step.",
      tech: ["CSG", "Undo", "C#"]
    },
    {
      title: "Fastener / bolt subsystem",
      link: "demo.html", linkLabel: "Try bolts in the 3D demo",
      featured: true,
      period: "Nov 2025 – Apr 2026",
      tags: ["Product feature", "Testing"],
      summary: "Bolts, studs, washers and nuts with holes, rendering, length calculation and workflows.",
      approach: [
        "DTOs, cache service, repository and JSON-schema validated reference tables.",
        "Bolt length by walking adjacent members along the face normal.",
        "Slotted and special holes, plane-constrained move/rotate, settings import/export.",
        "BoltByFace and BoltByPartsAndPoints workflows with ghost preview."
      ],
      outcome: "Full fastener feature with a 7,000-line test suite.",
      tech: ["C#", "JSON Schema", "xUnit/NUnit"]
    },
    {
      title: "Part marking and numbering",
      featured: true,
      period: "Sep – Nov 2025",
      tags: ["Product feature", "Testing"],
      summary: "Mark series, syntax-based re-marking, retain/reuse, clash detection and reports.",
      approach: [
        "Hash-based identity of fabrication-critical properties.",
        "Mark allocator, applicator and builder with full unit tests.",
        "Settings view-model split into per-tab view-models; performance refactor."
      ],
      outcome: "Shop-ready numbering with 12 test suites.",
      tech: ["C#", "MVVM", "Unit testing"]
    },
    {
      title: "BIM filter system",
      link: "demo.html", linkLabel: "Try filters in the 3D demo",
      period: "Aug 2025",
      tags: ["Product feature", "UI"],
      summary: "Rule-based filtering of model elements for selection, view display and theming.",
      problem: "Detailers needed to find and act on subsets of a large steel model by property, not by clicking parts one at a time.",
      approach: [
        "Filter settings window and filter panel for building and saving rules.",
        "Selection filter, view filter and theme filter built on the same rule model.",
        "Persisted filter rules and settings for reuse across jobs."
      ],
      outcome: "One rule engine drives selection, visibility and colouring across the model.",
      tech: ["C#", "WPF", "MVVM", "Entity Framework"]
    },
    {
      title: "Tool-authoring app",
      period: "Jul – Sep 2025",
      tags: ["Product feature", "UI"],
      summary: "An internal app to define tools, menus and groups, plus the MiniPanel tool-input framework.",
      approach: [
        "CRUD and ordering for tool definitions, modules, menu and tool groups.",
        "ToolTip/ScreenTip editor, validation, DI services.",
        "A mini-panel tool-input framework with persisted inputs."
      ],
      tech: ["WPF", "MVVM", "DI"]
    },
    {
      title: "Property system and modelling tools",
      period: "Aug 2024 – Aug 2025",
      tags: ["UI", "Product feature"],
      summary: "WPF property editors, preferences and custom properties; offset, divide, extend, line-cut and dimension tools.",
      approach: [
        "Attribute-driven property grid with a family of WPF editors.",
        "Job/user preferences, custom properties end to end.",
        "Offset, Divide, Extend, LineCut, FitPartEnd; aligned, angular, arc-length and radial dimensions."
      ],
      tech: ["WPF", "C#", "2D geometry"]
    },
    {
      title: "Land-cover and land-use mapping",
      period: "Academic · 5 months",
      role: "VIT",
      tags: ["Machine learning"],
      summary: "Classified satellite imagery of Parvathamalai Hills and the VIT campus into land-cover classes.",
      approach: [
        "Unsupervised clustering with K-Means and supervised classification with SMILE CART.",
        "Preprocessing, feature extraction, training and evaluation to improve accuracy."
      ],
      tech: ["Python", "K-Means", "SMILE CART", "Remote sensing"]
    }
  ],

  caseStudiesLead: "The hardest bugs had misleading symptoms. Each was closed by proving the mechanism.",
  caseStudies: [
    {
      title: "Global Undo did nothing",
      diagram: "sketches/undo.svg",
      symptom: "Undo appeared to do nothing, and deleting took 25 seconds.",
      rootCause: "The marking manager never cleared its modified set, so every commit pushed a spurious undo entry that Undo popped instead of the user's action.",
      fix: "Restored the clear and kept the thread-safe collection; found by diffing two branch checkouts."
    },
    {
      title: "Fitting vanished after a beam was sloped",
      diagram: "sketches/sloped-beam.svg",
      symptom: "Two fittings on a beam; grip it to a slope and one disappears on recompute.",
      rootCause: "Edge clustering collapsed the cover chord on tilted faces (965 → 352 mm).",
      fix: "Largest-axial-gap split plus nearest-parallel-face selection; placed part now matches the preview."
    },
    {
      title: "Parts landed at the world origin",
      diagram: "sketches/world-origin.svg",
      symptom: "Stiffeners and two-parent fittings jumped to near (0,0,0).",
      rootCause: "The quick matrix inverse is wrong for non-orthonormal matrices, and member transforms carry length as a scale.",
      fix: "Switched to a full matrix inversion at 4 sites, proven and pinned by a math regression test."
    },
    {
      title: "Invalid placement reported valid",
      diagram: "sketches/seat-gate.svg",
      symptom: "A face with no mating partner still validated green.",
      rootCause: "Validity read the residual after a flush push whose 50.8 mm window was 10× the 5 mm threshold, so it could never fail.",
      fix: "Bounded polygon-overlap seat gate shared by preview and placement."
    },
    {
      title: "Parametric plate looked mirrored",
      diagram: "sketches/mirror.svg",
      symptom: "Formula plates rendered flipped compared with normal plates.",
      rootCause: "The custom-matrix render path skips the profile mirror, so an added reflection was the bug.",
      fix: "Removed the extra mirror instead of a \"force valid\" patch that would have hidden it."
    },
    {
      title: "Preview and placed part 168 mm apart",
      diagram: "sketches/replay.svg",
      symptom: "The ghost showed one pose; the committed plate landed elsewhere.",
      rootCause: "Replay matched by angle and picked the first of three same-angle pivot candidates.",
      fix: "Index-exact replay, gated so golden-master tests stayed byte-identical."
    }
  ],

  processLead: "The habits behind the bug stories above.",
  process: [
    { title: "Specify the algorithm", text: "I write the geometric algorithm step by step before coding it, for example edge planes → ray-cast → least distance." },
    { title: "Reproduce with evidence", text: "Controlled repros, annotated screenshots, tagged logs and on-screen geometry plots make the bug visible." },
    { title: "Prove the root cause", text: "I reject symptom patches such as a blanket \"valid\" verdict or a wider tolerance, and fix where the error starts." },
    { title: "Revert, don't layer", text: "A fix that breaks another case is reverted and re-analysed. Paused work gets a written note of what was ruled out." },
    { title: "Isolate new logic", text: "New behaviour goes in its own class, behind a flag or a hook, so existing behaviour and its tests stay untouched." },
    { title: "Preview equals result", text: "The preview and the final placement share one code path, so what the user sees is what gets placed." },
    { title: "Test before refactoring", text: "I freeze working behaviour in characterization tests first, then change the code one site at a time." },
    { title: "Use AI critically", text: "I use AI tools for analysis and planning, check every suggestion against the code, and revert the ones that break cases." }
  ],

  // Short quotes from a lead, colleague or mentee. The section stays hidden while this is empty.
  // { quote: "...", name: "Full name", role: "Team Lead, Company" }
  testimonials: [],

  skillsLead: "Type in the box to highlight a skill.",
  skills: [
    { group: "Languages & platforms", items: ["C#", ".NET 8 / .NET Core", "WPF", "MVVM", "Entity Framework", "SQL Server", "C", "C++", "Java", "Python", "Node.js", "HTML / CSS / JavaScript"] },
    { group: "3D geometry & math", items: ["Linear algebra", "Affine transforms", "Rotation about pivots", "Ray–plane intersection", "PCA", "Oriented bounding boxes"] },
    { group: "Computational geometry", items: ["CSG / booleans", "Clipper polygons", "Sutherland–Hodgman clipping", "Point-in-polygon", "Spatial hash grids"] },
    { group: "BIM / steel detailing", items: ["Structural steel detailing", "3D CAD", "Tekla-style connection semantics", "Steel connections", "Clip angles", "Shear & end plates", "Stiffeners", "Copes", "Bolts & holes", "Part marking", "Parametric sections"] },
    { group: "Rendering & UX", items: ["VTK", "Ghost previews", "Hit-testing", "Property grids", "Interactive workflows"] },
    { group: "Quality & architecture", items: ["SOLID", "Dependency injection", "Repository pattern", "Factory pattern", "Characterization tests", "NUnit", "xUnit", "Moq", "Refactoring", "Performance profiling"] },
    { group: "Team & delivery", items: ["Team leadership", "Code reviews", "Mentoring", "Onboarding", "Agile", "AI-assisted development"] },
    { group: "Tools", items: ["Git", "Visual Studio", "Jira", "SonarQube", "Claude Code"] }
  ],

  activity: {
    title: "Activity",
    caption: "Commits per month across three repositories, Aug 2024 – Nov 2026. Blue = connection-engine period.",
    showValues: true,
    legend: [{ label: "Earlier subsystems" }, { label: "Fitting / connection engine", highlight: true }],
    data: [
      { label: "Aug 24", value: 1 }, { label: "Sep 24", value: 31 }, { label: "Oct 24", value: 30 }, { label: "Nov 24", value: 10 },
      { label: "Dec 24", value: 6 }, { label: "Jan 25", value: 10 }, { label: "Feb 25", value: 10 }, { label: "Mar 25", value: 15 },
      { label: "Apr 25", value: 22 }, { label: "May 25", value: 24 }, { label: "Jun 25", value: 1 }, { label: "Jul 25", value: 64 },
      { label: "Aug 25", value: 60 }, { label: "Sep 25", value: 32 }, { label: "Oct 25", value: 33 }, { label: "Nov 25", value: 32 },
      { label: "Dec 25", value: 31, highlight: true }, { label: "Jan 26", value: 11, highlight: true }, { label: "Feb 26", value: 29, highlight: true },
      { label: "Mar 26", value: 19, highlight: true }, { label: "Apr 26", value: 45, highlight: true }, { label: "May 26", value: 87, highlight: true },
      { label: "Jun 26", value: 44, highlight: true }, { label: "Jul 26", value: 68, highlight: true }, { label: "Aug 26", value: 82, highlight: true },
      { label: "Sep 26", value: 94, highlight: true }, { label: "Oct 26", value: 52, highlight: true }, { label: "Nov 26", value: 10, highlight: true }
    ]
  },

  education: [
    { degree: "Master of Computer Applications (MCA)", school: "Vellore Institute of Technology (VIT), Vellore", start: "2023", end: "2025", details: "CGPA 8.75" },
    { degree: "Bachelor of Computer Applications (BCA)", school: "Vellore Institute of Technology (VIT), Vellore", start: "2020", end: "2023", details: "CGPA 8.88" }
  ],
  certifications: [],
  achievements: [
    "Converted from intern to full-time .NET Developer after 11 months.",
    "Languages: Tamil (native), English (professional working proficiency)."
  ],

  contact: {
    headline: "Let's build something precise",
    text: "Open to roles in AEC, CAD/BIM software, computational geometry and engineering tools, in India or abroad."
  },
  footerNote: ""
};
