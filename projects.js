// =============================================================================
// projects.js — the only file to edit when the portfolio's content changes.
//
// PROFILE      name, headline, bio, contact links.
// PROJECTS     one object per project (template at the bottom of the array).
// SKILL_GROUPS the rows of the Toolbox.
//
// Project fields
//   repo      "owner/name" on GitHub, or null. The daily sync reads commits and progress from it.
//   pin       optional. Lowest number shows first; unpinned projects follow, in-progress before completed.
//   start/end "YYYY-MM-DD"; end is null while the work is ongoing.
//   status    "in-progress" | "completed" | "planned". Planned projects are hidden on the site.
//   progress  { value: 0-100, basis: "where the number comes from" }. The sync recomputes it from the
//             repo: PROGRESS.md checklist, else a README roadmap table, else GitHub milestones.
//   tags      a tag containing "hackathon" adds a Hackathon label to the card.
// =============================================================================

const PROFILE = {
  name: "Vraj Patel",
  headline: ["Computer Engineering", "at the University of Illinois Chicago."],  // second part is shown in teal
  // tagline is not shown on the page; kept as a fallback if bio is ever removed.
  tagline: "My focus is RTL design and design verification: writing SystemVerilog, checking behavior against reference models, and learning through FPGA hardware.",
  bio: "My name is Vraj Patel and I'm a computer engineering student at the University of Illinois Chicago. Most of my time goes into RTL design and verification: writing SystemVerilog, building testbenches that check my designs against reference models, and bringing them up on real FPGA hardware to see them work.",
  location: "Chicago, IL",
  email: "vrajpat1559@outlook.com",
  links: [
    { label: "GitHub", url: "https://github.com/vrajpat1559" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/vraj-patel-afs" },
    // { label: "Resume",   url: "resume.pdf" },
  ],
};

const PROJECTS = [
  {
    id: "uart",
    pin: 2,
    repo: "vrajpat1559/UART",              // GitHub repo the sync routine watches
    title: "UART Transceiver",
    start: "2026-06-01",                   // matches the resume (June 2026); first commit was Aug 2026
    end: null,
    status: "in-progress",            // wrapping up
    progress: { value: 67, basis: "6 of 9 checklist items done in PROGRESS.md" },
    summary:
      "A parameterized 8N1 UART transmitter and receiver written in SystemVerilog, verified with self-checking testbenches and a full-duplex loopback simulation.",
    description:
      "Built from scratch targeting an Altera Cyclone 10 LP in Quartus Prime. The transmitter is a four-state FSM (idle, start, data, stop) with a cycle-accurate baud counter. The receiver adds a two-flop input synchronizer, oversampling with mid-bit sampling, start-bit detection, and a bit counter. Each block was written and reviewed one at a time, then tied together in a loopback bench that drives TX into RX and checks every byte.",
    tech: ["SystemVerilog", "Icarus Verilog", "GTKWave", "Quartus Prime", "Questa", "Intel Cyclone 10 FPGA", "Git"],
    tags: ["FPGA", "RTL", "Verification"],
    highlights: [
      "Parameterized CLK_FREQ_HZ / BAUD_RATE so the same core drops into any board",
      "Self-checking testbenches with pass/fail counters — no manual waveform inspection",
      "Metastability-safe RX input via a two-stage synchronizer",
      "Full-duplex loopback bench exercising TX and RX together",
    ],
    milestones: [
      { date: "2026-08-21", text: "Quartus project scaffolded, target device chosen" },
      { date: "2026-08-25", text: "Transmitter FSM complete with self-checking testbench" },
      { date: "2026-08-27", text: "Receiver: synchronizer, oversampler, FSM, bit counter" },
      { date: "2026-08-28", text: "RX synchronizer finalized and reviewed" },
      { date: "2026-09-01", text: "Receiver testbench passing" },
      { date: "2026-09-13", text: "Full-duplex loopback testbench passing; TX bench moved to non-blocking assignments" },
      { date: "2026-09-14", text: "README written; Quartus project file cleaned up (top-level entity, stale source entries)" },
      { date: "2026-10-13", text: "Top-level module wiring TX and RX to board I/O complete; next step is board deployment" },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/vrajpat1559/UART" },
    ],
  },

  {
    id: "hw-accelerator",
    pin: 3,
    repo: "vrajpat1559/AI-Hardware-Accelerator",
    title: "TPU-Style Systolic Array Accelerator",
    start: "2026-08-30",
    end: null,
    status: "in-progress",
    progress: { value: 17, basis: "1 of 6 roadmap phases done in the repo README" },
    summary:
      "Two-person project: a Python simulator that predicts tokens/sec for TPU-style accelerator designs, validated against a weight-stationary systolic array I'm building in SystemVerilog.",
    description:
      "I own the hardware side (CE) while my partner builds the cycle-approximate simulator (CS). The RTL is a weight-stationary systolic array in the style of the Google TPU: each processing element parks one weight, passes activations to the right and partial sums down, and the Python model and the Verilog must agree on both the matmul results and the tick counts for identical workloads. Building bottom-up — MAC, then a processing element, then a 2x2 array, then a parameterized NxN array — with a self-checking testbench at every step.",
    tech: ["SystemVerilog", "Icarus Verilog", "Quartus Prime", "Questa", "Python", "Git"],
    tags: ["FPGA", "RTL", "Accelerator", "Verification"],
    highlights: [
      "Signed, parameterized combinational MAC (psum_out = psum_in + act * weight) with no per-PE accumulator, matching the weight-stationary dataflow",
      "Self-checking testbench against the shared 2x2 hand-traced example (outputs 26, 33, 28, 22), sign combinations, and 8-bit corner cases",
      "Phase 0 complete: TPU (Jouppi et al., ISCA 2017), Eyeriss dataflow taxonomy, SCALE-Sim",
    ],
    milestones: [
      { date: "2026-08-30", text: "Repo created with partner; roadmap, workflow guide, decision log" },
      { date: "2026-09-15", text: "Read the TPU and Eyeriss papers; Phase 0 (learn) marked complete" },
      { date: "2026-09-15", text: "Quartus project set up; combinational MAC unit + self-checking testbench merged (PR #6)" },
      { date: "2026-09-16", text: "MAC testbench run in Icarus Verilog: 17/17 checks passing (2x2 hand trace, sign cases, 8-bit corners)" },
      { date: "2026-09-16", text: "Phase 1 started: Python simulator skeleton for array config, workload shapes, and cycle model, with unit tests" },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/vrajpat1559/AI-Hardware-Accelerator" },
    ],
  },

  {
    id: "riscv-cpu",
    repo: null,                            // set when the repo exists
    title: "Pipelined RISC-V CPU",
    start: "2026-09-15",
    end: null,
    status: "planned",
    progress: { value: 0, basis: "Not started" },
    summary:
      "A 5-stage pipelined RV32I processor in SystemVerilog with hazard detection, forwarding, and a self-checking instruction testbench.",
    description:
      "Classic IF / ID / EX / MEM / WB pipeline implementing the RV32I base integer ISA. Planned: data-hazard forwarding, load-use stall detection, branch resolution with flush, and a memory-mapped UART (reusing the UART core) for console output. Verified with assembled test programs checked against a reference model.",
    tech: ["SystemVerilog", "RISC-V RV32I", "Quartus Prime", "Questa"],
    tags: ["FPGA", "RTL", "CPU"],
    highlights: [],
    milestones: [
      { date: "2026-09-15", text: "Kickoff — ISA study and pipeline block diagram" },
    ],
    links: [],
  },

  {
    id: "uvm",
    repo: null,
    title: "UVM Verification Environment",
    start: "2026-12-15",
    end: null,
    status: "planned",
    progress: { value: 0, basis: "Not started" },
    summary:
      "Winter project: a full UVM testbench (agents, scoreboard, coverage) for one of my RTL designs.",
    description:
      "An industry-style verification environment using the Universal Verification Methodology — sequencer / driver / monitor agents, a scoreboard with a reference model, constrained-random stimulus, and functional coverage. Target DUT is the UART core or the RISC-V CPU.",
    tech: ["SystemVerilog", "UVM", "Questa"],
    tags: ["Verification", "UVM"],
    highlights: [],
    milestones: [
      { date: "2026-12-15", text: "Planned start" },
    ],
    links: [],
  },

  {
    id: "spherex-blink",
    pin: 1,                                // lowest pin number shows first
    repo: "vrajpat1559/PLANETX-Hackathon",
    title: "SPHEREx Blink",
    start: "2026-11-14",
    end: "2026-11-17",
    status: "completed",
    progress: { value: 100, basis: "Completed" },
    summary:
      "Hackathon web tool that stacks NASA SPHEREx exposures into one image per visit and lets you blink between visits months apart, so anything that moves or changes brightness stands out.",
    description:
      "Built in four days for the PLANETX hackathon with one teammate. Type a sky position or object name; the backend finds every SPHEREx exposure covering it, groups them into visits, cuts out and aligns each exposure on a shared north-up grid, and median-stacks them. Pixels are read straight from NASA's public archive on Amazon S3, downloading only what covers the field, with IRSA's cutout service as a fallback. The browser receives real brightness values rather than finished pictures, so it can blink, subtract, and highlight changes on one shared scale. Fifteen years of WISE history are placed on the same grid so fast-moving stars visibly walk across the frame. Deployed on Render within a 512 MB memory budget, with an on-disk cache and automatic pickup of new SPHEREx data releases.",
    tech: ["Python", "FastAPI", "NumPy", "JavaScript", "Amazon S3", "Render"],
    tags: ["Software", "Astronomy", "Hackathon"],
    highlights: [
      "Per-visit median stacking on a north-up grid instead of blinking raw exposures, which flicker because SPHEREx filters change colour across the detector",
      "Reads only the needed pixels from the S3 archive, with IRSA cutouts as an automatic fallback when the service rate-limits",
      "Change highlighting paints brightening green and fading magenta, so a moving star shows as a colour pair",
      "WISE images from 2010 to 2024 converted to the same grid and brightness units for a 15-year timeline",
      "Kept within Render's 512 MB free tier by streaming archive searches and capping the cache at 1000 MB",
    ],
    milestones: [
      { date: "2026-11-14", text: "Viewer scaffold; SPHEREx pixels read from S3; green/magenta change highlighting" },
      { date: "2026-11-15", text: "Page redesigned around a full-screen telescope image; WISE history loaded from S3 with a cache pre-warm" },
      { date: "2026-11-16", text: "Deployed on Render with auto-redeploys; server kept within the 512 MB free plan" },
      { date: "2026-11-17", text: "Phone layout fixed; archive searches streamed to cut memory; final hackathon submission" },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/vrajpat1559/PLANETX-Hackathon" },
    ],
  },

  {
    id: "tether",
    repo: "vrajpat1559/Tether",
    title: "Tether",
    start: "2026-11-16",
    end: null,
    status: "in-progress",
    progress: { value: 75, basis: "v1 built and running on a phone; on-device verification checklist still open" },
    summary:
      "An iPhone app for voice reminders that never leaves the phone: offline speech in, on-device voice out, encrypted storage, and alerts that keep nudging until you deal with them.",
    description:
      "Version 1 is iPhone-only with no network and no cloud model. Speech is recognised offline, dates are parsed without a model, and replies are spoken by a Core ML text-to-speech voice. Items are stored in AES-GCM sealed files with keys in the keychain, split into a private vault and a shareable store with separate keys; health, money, and people's names are always private, and the on-device model may only make an item more private, never less. A nudge planner escalates alerts and replans on every launch while staying under iOS's 64-notification limit, with voice clips generated on device used as the alert sound when the phone is locked. Capture works from the Action Button or Siri with the phone locked. The home screen is a map of everything the app holds, linked by reasons like 'said together' or 'both mention Priya'. The brain lives in a Swift package that is tested without a phone.",
    tech: ["Swift", "SwiftUI", "Core ML", "CryptoKit", "XCTest"],
    tags: ["Software", "iOS"],
    highlights: [
      "Fully offline: on-device speech recognition, Core ML voice, and optional Apple Foundation Models, with no network calls",
      "Two encrypted stores (private and shareable) with separate keys; a test enforces that the cloud stub can only see the shareable one",
      "Nudge planner that escalates, respects quiet hours, and stays under the 64-alert limit while never letting an ignored reminder go silent",
      "Hands-free capture while locked through the Action Button and Siri",
    ],
    milestones: [
      { date: "2026-11-17", text: "v1: on-device voice reminders with Core ML speech and offline conversation" },
      { date: "2026-11-18", text: "Nudge status, audio nags, daily brief, open loops, and an Obsidian vault bridge" },
      { date: "2026-11-19", text: "Map home screen, constellation Live Activity, and an Action Button intent that works locked" },
      { date: "2026-11-21", text: "Search across what was said; voice reads numbers, dates, and names; stability pass with on-phone diagnostics" },
      { date: "2026-11-24", text: "Visual polish: indigo accent in dark mode and a cleaner home row" },
    ],
    links: [],   // repo is private
  },

  // ---------------------------------------------------------------------------
  // Template — copy, uncomment, and fill in:
  // ---------------------------------------------------------------------------
  // {
  //   id: "my-next-project",
  //   repo: "vrajpat1559/REPO-NAME",   // or null until the repo exists
  //   title: "Project Name",
  //   start: "2027-01-01",
  //   end: null,
  //   status: "planned",
  //   progress: { value: 0, basis: "Not started" },
  //   summary: "One or two sentences for the card.",
  //   description: "Longer write-up shown when the card is expanded.",
  //   tech: ["Verilog", "Python"],
  //   tags: ["FPGA"],
  //   highlights: ["Something concrete you're proud of"],
  //   milestones: [ { date: "2027-01-01", text: "Kickoff" } ],
  //   links: [ { label: "GitHub", url: "https://github.com/..." } ],
  // },
];

// Optional: group your skills for the Skills section. Anything in `tech` above
// that isn't listed here shows up under "Other".
const SKILL_GROUPS = {
  "Languages":    ["SystemVerilog", "Verilog", "C", "C++", "Python", "Assembly"],
  "Verification": ["Self-checking Testbenches", "Directed Test Development", "Functional Simulation", "UVM"],
  "Tools":        ["Icarus Verilog", "GTKWave", "Quartus Prime", "Questa", "Git"],
  "Hardware":     ["FPGA Synthesis & Implementation", "FSM Design", "UART Protocols", "Intel Cyclone 10 FPGA", "RISC-V RV32I"],
  "Software":     ["Swift", "SwiftUI", "Core ML", "CryptoKit", "XCTest", "FastAPI", "NumPy", "JavaScript", "Amazon S3", "Render"],
};
