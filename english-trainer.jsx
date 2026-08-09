import React, { useState, useEffect, useRef, useCallback } from "react";

/* ----------------------------------------------------------------
   DATA
------------------------------------------------------------------*/

const VOCAB_BANK = [
  { q: "A formal written request asking a supplier to provide pricing is a:", options: ["quotation request (RFQ)", "purchase invoice", "delivery note", "warranty claim"], a: 0, cat: "Commercial" },
  { q: "\"The installation must comply with ATEX regulations\" — ATEX refers to:", options: ["explosive atmosphere safety standards", "a type of electrical cable", "a maintenance software", "a delivery incoterm"], a: 0, cat: "Technical" },
  { q: "Choose the correct term: the document listing chemical hazards of a product is a:", options: ["safety data sheet (SDS)", "spec sheet", "packing list", "certificate of origin"], a: 0, cat: "Technical" },
  { q: "\"We need to schedule a site visit to assess the ___ before installation.\"", options: ["premises", "premise", "premisses", "premised"], a: 0, cat: "Business English" },
  { q: "The most professional way to open a follow-up email is:", options: ["I am writing to follow up on...", "Hey, just checking...", "So about that thing...", "Quick one:"], a: 0, cat: "Communication" },
  { q: "\"Deadline\" in a formal contract is more precisely called a:", options: ["completion date / delivery date", "finish moment", "end hour", "term limit"], a: 0, cat: "Business English" },
  { q: "A device that monitors equipment remotely and predicts failures is called:", options: ["predictive maintenance sensor", "digital twin viewer", "GMAO console", "SCADA cable"], a: 0, cat: "Technical" },
  { q: "The correct preposition: \"The technician is responsible ___ the installation.\"", options: ["for", "of", "to", "with"], a: 0, cat: "Grammar" },
  { q: "\"To negotiate the terms of a contract\" means:", options: ["to discuss and agree on conditions", "to sign immediately", "to cancel an order", "to translate a document"], a: 0, cat: "Commercial" },
  { q: "The correct plural of \"a piece of equipment\" (uncountable use) is:", options: ["pieces of equipment", "equipments", "equipment's", "equipmentes"], a: 0, cat: "Grammar" },
  { q: "\"Please find attached\" is used to:", options: ["introduce a document attached to an email", "ask for a document", "apologize for a delay", "confirm a meeting"], a: 0, cat: "Communication" },
  { q: "A \"commissioning\" phase in industrial projects refers to:", options: ["testing and starting up equipment for the first time", "signing the contract", "shipping the goods", "training new staff only"], a: 0, cat: "Technical" },
  { q: "Correct form: \"I look forward ___ hearing from you.\"", options: ["to", "for", "at", "on"], a: 0, cat: "Grammar" },
  { q: "\"Lead time\" means:", options: ["time between order and delivery", "time to lead a meeting", "working hours per day", "the deadline of a project"], a: 0, cat: "Commercial" },
  { q: "The best way to politely disagree with a client is:", options: ["I understand your point, however I'd suggest...", "No, that's wrong.", "That won't work at all.", "You're mistaken."], a: 0, cat: "Communication" },
  { q: "\"Downtime\" refers to:", options: ["a period when equipment is not operating", "the end of a shift", "a discount period", "a delivery delay"], a: 0, cat: "Technical" },
  { q: "Correct: \"We would appreciate ___ your prompt reply.\"", options: ["it if we could receive", "receiving", "to receive", "receive"], a: 1, cat: "Grammar" },
  { q: "\"To liaise with\" someone means:", options: ["to communicate and coordinate with", "to compete against", "to invoice", "to supervise directly"], a: 0, cat: "Business English" },
  { q: "A \"work order\" is:", options: ["a document authorizing specific work to be done", "an employment contract", "a safety certificate", "a delivery schedule"], a: 0, cat: "Technical" },
  { q: "Choose the most professional closing line:", options: ["Please do not hesitate to contact me should you require further information.", "Hit me up if you need anything.", "That's all from me.", "Bye for now."], a: 0, cat: "Communication" },
];

const ENGINEERING_BANK = [
  { q: "The maximum stress a material can withstand before permanent deformation is its:", options: ["yield strength", "melting point", "density", "hardness only"], a: 0, cat: "Materials" },
  { q: "\"Tolerance\" in mechanical drawings refers to:", options: ["the permitted variation in a dimension", "the strength of a bolt", "the weight of a part", "the surface color"], a: 0, cat: "Design" },
  { q: "A manufacturing process that removes material by rotating the workpiece against a cutting tool is:", options: ["turning", "casting", "forging", "extrusion"], a: 0, cat: "Manufacturing" },
  { q: "\"GD&T\" stands for:", options: ["Geometric Dimensioning and Tolerancing", "General Design and Testing", "Gauge Depth and Thickness", "Global Data Transfer"], a: 0, cat: "Design" },
  { q: "The repeated ability of a material to fail under cyclic loading below its yield strength is called:", options: ["fatigue", "corrosion", "creep", "buckling"], a: 0, cat: "Materials" },
  { q: "\"Takt time\" in production planning means:", options: ["the maximum time allowed to produce one unit to meet demand", "the time to set up a machine", "total factory downtime", "the delivery lead time"], a: 0, cat: "Production" },
  { q: "A \"bill of materials\" (BOM) is:", options: ["a list of all parts and components needed to build a product", "an invoice for raw materials", "a maintenance schedule", "a safety checklist"], a: 0, cat: "Production" },
  { q: "\"CAD\" and \"CAM\" refer to:", options: ["Computer-Aided Design and Computer-Aided Manufacturing", "Central Assembly Documentation and Control", "Component Analysis and Modelling", "Certified Automotive Machinist"], a: 0, cat: "Design" },
  { q: "The force that resists relative motion between two surfaces in contact is:", options: ["friction", "torque", "momentum", "inertia"], a: 0, cat: "Mechanics" },
  { q: "\"Torque\" is best described as:", options: ["a rotational force", "a linear force", "a measure of weight", "a type of bearing"], a: 0, cat: "Mechanics" },
  { q: "A production system aiming to eliminate waste and non-value-added activity is called:", options: ["lean manufacturing", "mass production", "batch processing", "outsourcing"], a: 0, cat: "Production" },
  { q: "\"Bottleneck\" in a production line refers to:", options: ["the slowest step limiting overall throughput", "the final quality check", "a type of fastener", "the storage area"], a: 0, cat: "Production" },
  { q: "The process of joining metal parts by melting and fusing them is called:", options: ["welding", "riveting", "bolting", "gluing"], a: 0, cat: "Manufacturing" },
  { q: "\"Heat treatment\" is applied to metals in order to:", options: ["alter their mechanical properties (hardness, strength)", "clean the surface only", "add color", "reduce weight"], a: 0, cat: "Materials" },
  { q: "In quality control, a part that doesn't meet specifications is called:", options: ["non-conforming", "over-engineered", "under-designed", "prototyped"], a: 0, cat: "Quality" },
  { q: "\"Six Sigma\" is a methodology primarily used to:", options: ["reduce process variation and defects", "increase machine speed", "design new products", "manage inventory only"], a: 0, cat: "Quality" },
  { q: "A device used to measure small linear dimensions precisely is a:", options: ["micrometre", "thermometer", "voltmeter", "barometer"], a: 0, cat: "Metrology" },
  { q: "\"Preventive maintenance\" means:", options: ["scheduled upkeep performed before a failure occurs", "repair performed after breakdown", "replacing equipment entirely", "outsourcing repairs"], a: 0, cat: "Production" },
];

/* Advanced (ingénieur / Bac+5) level — for ENIM engineering degree, not just BUT technician level */
const ENGINEERING_BANK_ADVANCED = [
  { q: "\"FEA\" (Finite Element Analysis) is used to:", options: ["simulate stress, deformation and thermal behaviour on a digital model", "measure surface roughness physically", "schedule production runs", "track inventory levels"], a: 0, cat: "Simulation" },
  { q: "\"CFD\" stands for:", options: ["Computational Fluid Dynamics", "Central Factory Data", "Continuous Flow Design", "Component Failure Detection"], a: 0, cat: "Simulation" },
  { q: "A \"closed-loop control system\" is characterised by:", options: ["feedback that continuously corrects the output", "no feedback, output is fixed by input alone", "manual adjustment only", "a system with no sensors"], a: 0, cat: "Automation" },
  { q: "\"DOE\" (Design of Experiments) is used to:", options: ["systematically determine how input variables affect an outcome", "design a factory floor plan", "audit financial records", "schedule maintenance"], a: 0, cat: "Quality/Statistics" },
  { q: "A \"PLM\" system primarily manages:", options: ["a product's data across its entire lifecycle, from design to disposal", "employee payroll", "customer relationship data only", "building security"], a: 0, cat: "Digital tools" },
  { q: "\"ERP\" software integrates:", options: ["core business processes such as production, inventory, and finance in one system", "only CAD drawings", "only email communication", "only HR records"], a: 0, cat: "Digital tools" },
  { q: "In reliability engineering, \"MTBF\" stands for:", options: ["Mean Time Between Failures", "Maximum Torque Before Fracture", "Minimum Tolerance for Bearing Fit", "Material Testing Before Fabrication"], a: 0, cat: "Reliability" },
  { q: "\"Mechatronics\" refers to the integration of:", options: ["mechanical, electronic, and software systems", "only mechanical and thermal systems", "only software and finance", "only hydraulics and pneumatics"], a: 0, cat: "Systems" },
  { q: "A \"critical path\" in project management is:", options: ["the sequence of tasks that determines the shortest possible project duration", "the most expensive task", "the task with the most staff assigned", "an optional task that can be skipped"], a: 0, cat: "Project management" },
  { q: "\"Root cause analysis\" aims to:", options: ["identify the underlying source of a problem, not just its symptoms", "assign blame to an individual", "estimate project cost", "schedule preventive maintenance"], a: 0, cat: "Quality" },
  { q: "\"Datum\" in GD&T refers to:", options: ["a reference feature used to establish location or orientation of other features", "the final inspection report", "a type of fastener", "a tolerance value"], a: 0, cat: "Design" },
  { q: "\"Fatigue life\" of a component is best described as:", options: ["the number of load cycles it can withstand before failure", "its total weight capacity", "how long it takes to manufacture", "its resistance to corrosion only"], a: 0, cat: "Materials" },
  { q: "\"Just-in-time\" (JIT) production aims to:", options: ["receive and produce goods only as needed, minimising inventory", "stockpile large amounts of inventory as a buffer", "produce in large uninterrupted batches regardless of demand", "outsource all manufacturing"], a: 0, cat: "Production" },
  { q: "A \"Pareto analysis\" in quality management helps to:", options: ["identify the vital few causes responsible for most defects", "calculate material cost", "schedule shifts", "design a new product"], a: 0, cat: "Quality/Statistics" },
  { q: "\"Digital twin\" refers to:", options: ["a virtual real-time replica of a physical asset used for monitoring and simulation", "a backup physical machine", "a second production line", "a printed 3D model only"], a: 0, cat: "Digital tools" },
];

const WRITING_PROMPTS = [
  "Write a short email to a client confirming a site visit date for equipment installation.",
  "Write an email to a supplier asking for a revised quotation with a shorter lead time.",
  "Write a message to your apprenticeship master explaining a delay on site and proposing a solution.",
  "Write a polite email declining a meeting time and proposing an alternative.",
  "Write a short status update to a client about the progress of an installation project.",
  "Write an email apologizing for a documentation error and confirming the correction.",
  "Write a short summary of a lab report: what you tested, your method, and your main result.",
  "Write an email to a professor asking for clarification on a project deadline.",
  "Write a short technical description of a manufacturing process for a report (e.g. how a part is machined).",
  "Write an email to a group project teammate proposing how to split the remaining work.",
];

const CONVO_SCENARIOS = [
  { id: "site-visit", label: "Client site visit", opener: "You are a client meeting a chargé d'affaires on site for the first time to discuss an equipment installation project. Greet them and ask about the project timeline." },
  { id: "complaint", label: "Handling a complaint", opener: "You are a client who is unhappy because the installation was delayed by two weeks. Open the conversation by expressing your frustration professionally." },
  { id: "negotiation", label: "Price negotiation", opener: "You are a procurement manager negotiating the price of an equipment installation contract. Open by asking for a 10% discount." },
  { id: "handover", label: "Project handover", opener: "You are a colleague receiving a handover briefing on an ongoing installation project. Ask the chargé d'affaires for a summary of the current status." },
  { id: "group-project", label: "Group project (school)", opener: "You are a classmate working on a group engineering project. Open by asking how the apprentice's part of the project is going and whether they're on track for the deadline." },
  { id: "professor", label: "Asking a professor", opener: "You are an engineering professor. The student has come to ask about a project deadline extension. Ask them to explain their situation first." },
  { id: "presentation-qa", label: "Project presentation Q&A", opener: "You are a classmate in the audience after the apprentice's project presentation. Ask a challenging technical question about their design choice." },
];

const MODULES = [
  { id: "vocab", num: "01", label: "Vocabulary" },
  { id: "writing", num: "02", label: "Writing" },
  { id: "convo", num: "03", label: "Conversation" },
  { id: "grammar", num: "04", label: "Grammar drill" },
  { id: "listening", num: "05", label: "Listening" },
  { id: "toeic", num: "06", label: "TOEIC prep" },
  { id: "tenses", num: "07", label: "Verb tenses" },
  { id: "history", num: "08", label: "History" },
  { id: "engineering", num: "09", label: "Engineering" },
  { id: "engineering-lib", num: "10", label: "Eng. concepts" },
];

/* Languages available for the core trainer modules (Vocabulary, Writing, Conversation, Grammar, Listening).
   TOEIC, Verb tenses, Engineering, and Eng. concepts stay English-only — they're career-prep tools tied
   specifically to ENIM / the English-speaking business world, not general language practice. */
const LANGUAGES = [
  { code: "en", label: "English", tts: "en-GB", nativeName: "English" },
  { code: "fr", label: "French", tts: "fr-FR", nativeName: "Français" },
  { code: "sw", label: "Swahili", tts: "sw-KE", nativeName: "Kiswahili" },
  { code: "de", label: "German", tts: "de-DE", nativeName: "Deutsch" },
  { code: "pt", label: "Portuguese", tts: "pt-PT", nativeName: "Português" },
  { code: "es", label: "Spanish", tts: "es-ES", nativeName: "Español" },
];

/* Engineering concepts reference library — mechanical & production, for ENIM */
const ENGINEERING_LIBRARY = [
  {
    name: "Stress & Strain",
    formula: "stress = force / area · strain = change in length / original length",
    usage: "Stress measures the internal force a material experiences; strain measures how much it deforms as a result. Every material has a stress-strain curve showing its elastic and plastic regions.",
    example: "A steel beam under load: as long as stress stays below the yield strength, the beam returns to its original shape once the load is removed (elastic region).",
    trick: "Stress is about the force applied; strain is about the resulting deformation. Remember: stress causes strain, not the other way round.",
    frenchTrap: "\"Résistance\" in French is used loosely for both strength and resistance — in English, be precise: 'strength' (ability to withstand load) is not the same as 'resistance' (opposition to current or motion).",
  },
  {
    name: "Tolerancing & GD&T",
    formula: "nominal dimension ± tolerance",
    usage: "Tolerances define the acceptable range of variation for a dimension. GD&T (Geometric Dimensioning and Tolerancing) goes further, controlling form, orientation, and position, not just size.",
    example: "A shaft diameter of 20mm ±0.05mm means any value between 19.95mm and 20.05mm is acceptable.",
    trick: "Tighter tolerance = more precise but more expensive to manufacture. Always ask 'does this really need to be this tight?'",
    frenchTrap: "\"Contrôler\" in French usually means 'to check/inspect', not 'to control' in the English sense of steering or regulating — in quality contexts, English 'to control' a process means to keep it within limits, while 'to inspect' means to check a finished part.",
  },
  {
    name: "Manufacturing processes overview",
    formula: "machining (subtractive) · forming (deformation) · casting (molten) · additive (3D printing)",
    usage: "Most manufacturing processes fall into these families. Machining removes material (turning, milling, drilling); forming reshapes it (forging, bending); casting pours molten material into a mould; additive builds up material layer by layer.",
    example: "A crankshaft is typically forged for strength, then machined for precise dimensions.",
    trick: "Ask 'is material being removed, reshaped, poured, or added?' — that tells you which family you're dealing with.",
    frenchTrap: "\"Procédé\" and \"processus\" both translate loosely to 'process' in French, but English distinguishes: 'process' (the overall method) vs 'procedure' (the specific steps to follow).",
  },
  {
    name: "Lean production & Kanban",
    formula: "Lean = eliminate waste (muda) · Kanban = visual pull system for workflow",
    usage: "Lean production focuses on removing anything that doesn't add value for the customer: overproduction, waiting, defects, unnecessary motion. Kanban is a visual tool (often cards or a board) used to signal when more work or material is needed, pulling production rather than pushing it.",
    example: "A Kanban board with 'To do / In progress / Done' columns limits how much work is in progress at once, preventing bottlenecks.",
    trick: "Lean is the philosophy (why), Kanban is one of the tools (how). Don't confuse the two when explaining them.",
    frenchTrap: "\"Actuellement\" is a classic false friend — it means 'currently', not 'actually'. Easy to slip into a production update: say 'we are currently testing the line', not 'we are actually testing the line' (which changes the meaning).",
  },
  {
    name: "Quality control & Six Sigma",
    formula: "Six Sigma ≈ 3.4 defects per million opportunities",
    usage: "Quality control verifies that parts meet specifications. Six Sigma is a data-driven methodology (often using the DMAIC cycle: Define, Measure, Analyse, Improve, Control) to reduce variation and defects in a process.",
    example: "A non-conforming part is one that fails to meet a specified tolerance or requirement and is rejected or reworked.",
    trick: "Quality control checks the output; quality assurance (a related term) focuses on preventing defects in the process itself. If asked which is proactive, it's assurance.",
    frenchTrap: "\"Réaliser\" in French often means 'to carry out / to make' (réaliser un projet = to carry out a project), not 'to realize' in the sense of becoming aware of something — a common slip in project reports.",
  },
  {
    name: "CAD, CAM & CAE",
    formula: "CAD = design · CAM = manufacturing programming · CAE = engineering analysis (simulation)",
    usage: "CAD software creates the 3D model. CAM converts that model into machine instructions (e.g. for CNC machining). CAE runs simulations on the model (stress analysis, thermal analysis, etc.) before anything is physically built.",
    example: "You design a bracket in CAD, run a stress simulation in CAE to check it won't fail under load, then generate the toolpath in CAM to machine it.",
    trick: "Design → Analyse → Manufacture. If you remember that order, you'll remember which letter does what.",
    frenchTrap: "\"Supporter\" in French can mean 'to withstand' (la pièce supporte une charge = the part withstands a load) — in English, 'to support' usually means to hold up physically, not to endure. Use 'withstand' for load-bearing capacity.",
  },
  {
    name: "Maintenance strategies",
    formula: "corrective (after failure) · preventive (scheduled) · predictive (condition-based)",
    usage: "Corrective maintenance repairs equipment after it breaks down. Preventive maintenance follows a fixed schedule regardless of condition. Predictive maintenance uses sensors and data to intervene only when signs of wear appear — the most efficient but most complex to set up.",
    example: "Changing an oil filter every 6 months is preventive; replacing it only when a sensor detects contamination is predictive.",
    trick: "Think of it as a spectrum from reactive to proactive: corrective → preventive → predictive.",
    frenchTrap: "\"GMAO\" (Gestion de Maintenance Assistée par Ordinateur) is usually translated as 'CMMS' (Computerised Maintenance Management System) in English — using 'GMAO' directly in an English report will confuse a non-French reader.",
  },
];
const TENSES_LIBRARY = [
  {
    name: "Present Simple",
    formula: "subject + base verb (+s for he/she/it)",
    usage: "Facts, habits, routines, schedules, permanent situations.",
    example: "The site opens at 8am. He installs electrical panels.",
    trick: "Ask yourself: is this true in general, not just now? If yes → present simple. French reflex: don't add 'is/are' before the verb like you might with 'être en train de'.",
    frenchTrap: "French has no equivalent of the -s ending (il parle → he speaks). This is the #1 mistake French speakers make in professional English — always check the 3rd person -s.",
  },
  {
    name: "Present Continuous",
    formula: "subject + am/is/are + verb-ing",
    usage: "Actions happening right now, or temporary/changing situations, or fixed future plans.",
    example: "We are installing the panel this week. I'm meeting the client tomorrow at 9.",
    trick: "If you can say 'right now' or 'these days' and it still makes sense, use continuous.",
    frenchTrap: "French 'je suis en train de faire' = present continuous, but French often just uses present simple where English needs continuous ('je travaille' can mean both 'I work' AND 'I am working' — English forces you to choose).",
  },
  {
    name: "Present Perfect",
    formula: "subject + have/has + past participle",
    usage: "Past action with a present result, or experience without a specific time, or unfinished time periods (this week, so far, since, for).",
    example: "We have completed the wiring. He has worked here for three years.",
    trick: "No exact date mentioned? Link to now? → present perfect. The moment you add a specific past date/time ('yesterday', 'in 2023'), you MUST switch to simple past.",
    frenchTrap: "This is the hardest one for French speakers, because French 'passé composé' (j'ai fini) covers BOTH English present perfect AND simple past. English strictly separates them by whether a specific time is mentioned.",
  },
  {
    name: "Present Perfect Continuous",
    formula: "subject + have/has + been + verb-ing",
    usage: "An action that started in the past and continues now, emphasising duration.",
    example: "We have been negotiating this contract for two months.",
    trick: "Add 'for' or 'since' + emphasise ongoing effort/duration → this tense.",
    frenchTrap: "French speakers often default to present simple with 'depuis' (je travaille ici depuis 3 ans). English needs present perfect continuous: 'I have been working here for 3 years.'",
  },
  {
    name: "Past Simple",
    formula: "subject + verb-ed (or irregular form)",
    usage: "A completed action at a specific, finished time in the past.",
    example: "We signed the contract last Monday. The delivery arrived yesterday.",
    trick: "If there's a clear finished time word (yesterday, last week, in 2022, at 3pm) → past simple, never present perfect.",
    frenchTrap: "Because 'passé composé' looks like present perfect (j'ai signé = I have signed), French speakers often keep 'have' even with a specific past date. Drop 'have' the moment a specific time appears.",
  },
  {
    name: "Past Continuous",
    formula: "subject + was/were + verb-ing",
    usage: "An action in progress at a specific past moment, often interrupted by another action.",
    example: "We were testing the system when the alarm went off.",
    trick: "Picture a photo of a specific past moment — what was happening in that photo? That's past continuous.",
    frenchTrap: "Corresponds to French imparfait in the 'ongoing action' sense (j'étais en train de), but French imparfait also covers habits — for past habits English usually prefers 'used to' instead of past continuous.",
  },
  {
    name: "Past Perfect",
    formula: "subject + had + past participle",
    usage: "An action completed before another past action — 'the past of the past'.",
    example: "The client had already left when we arrived on site.",
    trick: "Two past events? The one that happened FIRST gets 'had'. This shows the order clearly without needing 'before/after' every time.",
    frenchTrap: "French plus-que-parfait (j'avais fini) maps closely to this one, so it's usually easier — but French speakers often skip it and use simple past for both events, losing the sense of order.",
  },
  {
    name: "Past Perfect Continuous",
    formula: "subject + had + been + verb-ing",
    usage: "Duration of an action up until a point in the past.",
    example: "They had been waiting for approval for three weeks before it finally came through.",
    trick: "Combine past perfect's 'had' with continuous's duration feeling — used when you want to stress HOW LONG something had been happening before another past event.",
    frenchTrap: "Rarely used but very natural-sounding when correct — a good one to add if you want to sound more fluent/native rather than just correct.",
  },
  {
    name: "Future Simple (will)",
    formula: "subject + will + base verb",
    usage: "Spontaneous decisions, predictions, promises, offers.",
    example: "I'll send you the report this afternoon. It will probably rain tomorrow.",
    trick: "Decided right now, on the spot? → will. If already planned/arranged → use present continuous or 'going to' instead.",
    frenchTrap: "French futur simple (je enverrai) is used more broadly than English 'will' — English natives often prefer 'going to' or present continuous for planned things, reserving 'will' for spontaneous or uncertain ones.",
  },
  {
    name: "Future Continuous",
    formula: "subject + will be + verb-ing",
    usage: "An action that will be in progress at a specific future time.",
    example: "This time next week, we'll be installing the final unit.",
    trick: "Picture a photo taken at a future moment — what will be happening in it? That's future continuous. Also very polite for asking about plans: 'Will you be using the meeting room at 3?'",
    frenchTrap: "Rarely used directly in French this way — a good tense to add for sounding more natural in scheduling conversations.",
  },
  {
    name: "Future Perfect",
    formula: "subject + will have + past participle",
    usage: "An action that will be completed before a specific future time.",
    example: "By the end of the month, we will have finished the installation.",
    trick: "Look for 'by [future time]' — that phrase almost always signals future perfect.",
    frenchTrap: "French futur antérieur (nous aurons fini) maps directly, so this one is usually intuitive for French speakers once you spot the 'by + time' pattern.",
  },
  {
    name: "Future Perfect Continuous",
    formula: "subject + will have been + verb-ing",
    usage: "Duration of an action up to a specific point in the future. Rare, mostly formal/technical writing.",
    example: "By next year, he will have been working in the industry for a decade.",
    trick: "Combine future perfect's 'by [time]' with continuous's duration — used to say how long something will have lasted.",
    frenchTrap: "Very rarely needed in speech — recognise it when reading, but don't worry about producing it often.",
  },
];

/* TOEIC — Listening Part 2 style: question read aloud, 3 spoken responses (text options) */
const TOEIC_QR = [
  { audio: "Shouldn't we have heard back from the contractor by now?", options: ["You'd think so, given how urgent it was.", "It's on the third floor.", "No, I haven't been there."], a: 0 },
  { audio: "What's holding up the shipment, do you know?", options: ["Around three hundred units.", "Apparently it's stuck in customs.", "Yes, I'd like that."], a: 1 },
  { audio: "Would you rather reschedule than cancel altogether?", options: ["It closes at six.", "Definitely — let's not lose the slot entirely.", "He's the one who signed it."], a: 1 },
  { audio: "Isn't it about time we revised that policy?", options: ["Long overdue, if you ask me.", "It's just down the corridor.", "About two years ago."], a: 0 },
  { audio: "How come the figures don't match the report?", options: ["I'm not sure, someone must have miscalculated.", "Yes, please go ahead.", "That's the one on the left."], a: 0 },
];

/* TOEIC — Listening Part 3/4 style: short talk, multiple questions */
const TOEIC_TALKS = [
  {
    audio: "Attention all staff: due to unforeseen maintenance on the east wing lift, access to floors four through six will be restricted until further notice. Please use the west stairwell in the meantime, and note that the scheduled safety briefing has been moved from the fourth floor conference room to the ground floor auditorium, starting at the same time.",
    questions: [
      { q: "Why are floors four to six restricted?", options: ["Lift maintenance", "A fire drill", "A power cut", "Renovation work"], a: 0 },
      { q: "Where has the safety briefing been moved to?", options: ["Ground floor auditorium", "West stairwell", "Fourth floor", "Car park"], a: 0 },
      { q: "Has the time of the briefing changed?", options: ["No, it starts at the same time", "Yes, it's an hour later", "Yes, it's cancelled", "It's not mentioned"], a: 0 },
    ],
  },
  {
    audio: "I wanted to flag that the client has pushed back on the revised proposal, mainly over the extended lead time. They're prepared to accept a two-week delay, but anything beyond that would apparently breach their internal deadline for the fiscal year. I'd suggest we prioritise the electrical works to claw back some time elsewhere.",
    questions: [
      { q: "What is the client's main concern?", options: ["The extended lead time", "The price", "The quality of materials", "The location"], a: 0 },
      { q: "How much delay will the client accept?", options: ["Two weeks", "One month", "None at all", "Six weeks"], a: 0 },
      { q: "What does the speaker suggest?", options: ["Prioritising the electrical works", "Cancelling the project", "Hiring more staff", "Renegotiating the price"], a: 0 },
    ],
  },
];

/* TOEIC — Reading Part 5 style: incomplete sentences, subtle grammar/vocab */
const TOEIC_P5 = [
  { sentence: "Had the inspection team been notified in advance, the delay ____ have been avoided entirely.", options: ["would", "will", "was", "had"], a: 0 },
  { sentence: "The board's decision to proceed was contingent ____ receiving final approval from the regulatory body.", options: ["upon", "with", "for", "at"], a: 0 },
  { sentence: "Despite ____ assurances, the supplier failed to meet the agreed deadline for the third consecutive month.", options: ["repeated", "repeating", "repeatedly", "repeat"], a: 0 },
  { sentence: "It is imperative that the report ____ submitted before the end of the fiscal quarter.", options: ["be", "is", "will be", "being"], a: 0 },
  { sentence: "The negotiations, ____ had dragged on for weeks, finally concluded with a favourable outcome for both parties.", options: ["which", "that", "who", "whose"], a: 0 },
  { sentence: "Not until the final audit ____ discrepancies come to light.", options: ["did the", "the", "does the", "had the"], a: 0 },
];

/* TOEIC — Reading Part 6 style: short passage with numbered blanks */
const TOEIC_P6 = {
  passage: [
    "We regret to inform you that, owing to circumstances beyond our control, the delivery originally ",
    { blank: 0 },
    " for the 14th of this month will now take place on the 21st. We fully understand the inconvenience this may cause and would like to assure you that every effort ",
    { blank: 1 },
    " made to prevent similar occurrences going forward. Should you have any concerns ",
    { blank: 2 },
    " this revised schedule, please do not hesitate to contact our client services team, who remain ",
    { blank: 3 },
    " to assist you.",
  ],
  blanks: [
    { options: ["scheduled", "schedule", "scheduling", "schedules"], a: 0 },
    { options: ["will be", "is", "was", "has"], a: 0 },
    { options: ["regarding", "about of", "concerning to", "for"], a: 0 },
    { options: ["available", "availability", "avail", "availed"], a: 0 },
  ],
};

/* TOEIC — Reading Part 7 style: passage + comprehension questions */
const TOEIC_P7 = {
  passage:
    "MEMO — To all Site Supervisors\n\nFollowing last month's safety audit, several recommendations have been approved for immediate implementation. All personal protective equipment must now be inspected weekly rather than monthly, with logs submitted to the Health & Safety office every Friday by 5pm. Additionally, any near-miss incident, regardless of severity, must be reported within 24 hours using the updated online form. Supervisors who fail to comply with either requirement will be required to attend a refresher course before resuming site duties. These measures take effect from the first of next month and will be reviewed after a six-month trial period.",
  questions: [
    { q: "What prompted these new measures?", options: ["A safety audit", "A client complaint", "A change in management", "A new contract"], a: 0 },
    { q: "How often must PPE now be inspected?", options: ["Weekly", "Monthly", "Daily", "Quarterly"], a: 0 },
    { q: "Within what timeframe must a near-miss be reported?", options: ["24 hours", "48 hours", "One week", "Immediately, with no set limit"], a: 0 },
    { q: "What happens if a supervisor doesn't comply?", options: ["They must attend a refresher course", "They are dismissed", "They receive a warning letter only", "Nothing, it's optional"], a: 0 },
  ],
};

const LISTENING_BANK = [
  {
    title: "Site visit confirmation",
    script:
      "Good morning, this is James calling from Whitfield Engineering. I'm just ringing to confirm our site visit on Thursday at half past nine. We'll need access to the main electrical room, and could you make sure a safety induction is arranged beforehand? Please give me a call back if that time doesn't suit.",
    questions: [
      { q: "Who is calling?", options: ["James from Whitfield Engineering", "A client from Sovotec", "The apprenticeship master", "A supplier"], a: 0 },
      { q: "What time is the site visit?", options: ["9:30", "9:00", "10:30", "9:15"], a: 0 },
      { q: "What does James ask to be arranged?", options: ["A safety induction", "A parking permit", "A translator", "A delivery"], a: 0 },
    ],
  },
  {
    title: "Supplier delay",
    script:
      "I'm afraid there's been a slight hold-up with the delivery. The parts were meant to arrive on Monday, but customs has flagged the shipment, so we're now looking at Wednesday at the earliest. I do apologise for the inconvenience — I'll keep you posted as soon as I hear anything further.",
    questions: [
      { q: "Why is the delivery delayed?", options: ["Customs flagged the shipment", "The factory is closed", "There was a strike", "Wrong address"], a: 0 },
      { q: "When was the delivery originally meant to arrive?", options: ["Monday", "Wednesday", "Friday", "Tuesday"], a: 0 },
      { q: "What does the speaker promise to do?", options: ["Keep the listener posted", "Cancel the order", "Send a refund", "Visit the site"], a: 0 },
    ],
  },
  {
    title: "Client feedback call",
    script:
      "Overall we're really pleased with how the installation's gone. The team was punctual, tidy, and explained everything clearly. There is just one small snag — the control panel's a bit noisy — so if someone could pop by to have a look at that, that'd be brilliant.",
    questions: [
      { q: "How does the client generally feel about the work?", options: ["Pleased", "Disappointed", "Angry", "Indifferent"], a: 0 },
      { q: "What is the one issue mentioned?", options: ["A noisy control panel", "A late delivery", "A billing error", "A missing part"], a: 0 },
      { q: "What does the client ask for?", options: ["Someone to check the panel", "A full refund", "A new contract", "A discount"], a: 0 },
    ],
  },
  {
    title: "Handover briefing",
    script:
      "Right, so here's where we've got to. Phase one's wrapped up, the wiring's all been tested, and we're just waiting on sign-off from the client before we crack on with phase two. I'd give it until Friday — if we haven't heard back by then, give them a nudge.",
    questions: [
      { q: "What has been completed?", options: ["Phase one, including wiring tests", "The whole project", "Only the paperwork", "Nothing yet"], a: 0 },
      { q: "What are they waiting for?", options: ["Client sign-off", "A delivery", "A new contract", "Weather clearance"], a: 0 },
      { q: "What should happen if there's no reply by Friday?", options: ["Give the client a nudge", "Cancel the project", "Start phase two anyway", "Call the office"], a: 0 },
    ],
  },
  {
    title: "Lecture: material selection",
    script:
      "Today we're looking at material selection for load-bearing components. The key trade-off is almost always between strength-to-weight ratio and cost. Aluminium alloys offer excellent weight savings but come at a higher material cost than steel, while steel remains the default choice where weight isn't the primary constraint. For your assignment, I'd like you to justify your material choice using at least two selection criteria, not just one.",
    questions: [
      { q: "What is the main trade-off discussed?", options: ["Strength-to-weight ratio vs cost", "Colour vs durability", "Speed vs safety", "Size vs weight"], a: 0 },
      { q: "What is an advantage of aluminium alloys?", options: ["Weight savings", "Lower cost than steel", "Higher melting point", "Better conductivity"], a: 0 },
      { q: "What does the assignment require?", options: ["Justification using at least two criteria", "A single material choice with no explanation", "A cost report only", "A group presentation"], a: 0 },
    ],
  },
  {
    title: "Group project check-in",
    script:
      "So where are we with the project? I've finished the CAD model, but I'm still waiting on the stress analysis before I can finalise the design. Could one of you run the simulation this week? Also, don't forget the report is due next Friday, and we still need to write the methodology section together.",
    questions: [
      { q: "What has the speaker already finished?", options: ["The CAD model", "The stress analysis", "The full report", "The presentation"], a: 0 },
      { q: "What is the speaker waiting for?", options: ["The stress analysis", "The CAD model", "A budget approval", "A new deadline"], a: 0 },
      { q: "When is the report due?", options: ["Next Friday", "Tomorrow", "In two months", "Today"], a: 0 },
    ],
  },
];

/* ----------------------------------------------------------------
   API HELPER
------------------------------------------------------------------*/

async function callClaude(prompt, system) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: system || "",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  const text = (data.content || [])
    .map((b) => (b.type === "text" ? b.text : ""))
    .filter(Boolean)
    .join("\n");
  return text;
}

/* ----------------------------------------------------------------
   GAUGE (signature element)
------------------------------------------------------------------*/

function Gauge({ value }) {
  // value 0-100
  const angle = -120 + (value / 100) * 240; // -120deg to +120deg
  const zones = [
    { from: 0, to: 40, color: "#B4432D", label: "NOVICE" },
    { from: 40, to: 75, color: "#F2B705", label: "COMPETENT" },
    { from: 75, to: 100, color: "#3F8757", label: "PROFICIENT" },
  ];
  const polar = (deg, r) => {
    const rad = (deg - 90) * (Math.PI / 180);
    return { x: 100 + r * Math.cos(rad), y: 100 + r * Math.sin(rad) };
  };
  const arcPath = (fromPct, toPct, r) => {
    const a1 = -120 + (fromPct / 100) * 240;
    const a2 = -120 + (toPct / 100) * 240;
    const p1 = polar(a1, r);
    const p2 = polar(a2, r);
    const large = a2 - a1 > 180 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y}`;
  };
  const needle = polar(angle, 68);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="200" height="140" viewBox="0 0 200 120">
        {zones.map((z) => (
          <path
            key={z.label}
            d={arcPath(z.from, z.to, 80)}
            fill="none"
            stroke={z.color}
            strokeWidth="10"
            strokeLinecap="butt"
            opacity="0.85"
          />
        ))}
        {Array.from({ length: 11 }).map((_, i) => {
          const pct = i * 10;
          const a = -120 + (pct / 100) * 240;
          const p1 = polar(a, 80);
          const p2 = polar(a, 88);
          return (
            <line
              key={i}
              x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
              stroke="#16233D" strokeWidth="1.5"
            />
          );
        })}
        <line
          x1="100" y1="100" x2={needle.x} y2={needle.y}
          stroke="#16233D" strokeWidth="3" strokeLinecap="round"
        />
        <circle cx="100" cy="100" r="6" fill="#16233D" />
      </svg>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#5C6672", letterSpacing: "0.08em", marginTop: "-6px" }}>
        PROFICIENCY&nbsp;·&nbsp;<span style={{ color: "#16233D", fontWeight: 600 }}>{Math.round(value)}%</span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   MAIN APP
------------------------------------------------------------------*/

export default function App() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [scores, setScores] = useState({ vocab: [], writing: [], convo: [], grammar: [], listening: [], toeic: [], engineering: [] });
  const [loaded, setLoaded] = useState(false);
  const [langCode, setLangCode] = useState("en");
  const language = LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];

  useEffect(() => {
    (async () => {
      try {
        const l = await window.storage.get("language");
        if (l && l.value && LANGUAGES.some((x) => x.code === l.value)) setLangCode(l.value);
      } catch (e) {
        // no saved language yet
      }
    })();
  }, []);

  const changeLanguage = (code) => {
    setLangCode(code);
    window.storage.set("language", code).catch(() => {});
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("scores");
        if (res && res.value) {
          const parsed = JSON.parse(res.value);
          setScores({ vocab: [], writing: [], convo: [], grammar: [], listening: [], toeic: [], engineering: [], ...parsed });
        }
      } catch (e) {
        // no saved scores yet
      }
      setLoaded(true);
    })();
  }, []);

  const persist = useCallback(async (next) => {
    setScores(next);
    try {
      await window.storage.set("scores", JSON.stringify(next));
    } catch (e) {
      console.error("Storage error", e);
    }
  }, []);

  const recordScore = (moduleId, pct) => {
    const next = { ...scores, [moduleId]: [...(scores[moduleId] || []), pct].slice(-20) };
    persist(next);
  };

  const overall = (() => {
    const all = Object.values(scores).flat();
    if (all.length === 0) return 0;
    return all.reduce((a, b) => a + b, 0) / all.length;
  })();

  if (!loaded) return null;

  return (
    <div style={{
      fontFamily: "'IBM Plex Sans', sans-serif",
      background: "#EDEFF0",
      minHeight: "100vh",
      color: "#16233D",
      display: "flex",
    }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        button { font-family: inherit; cursor: pointer; }
        ::selection { background: #F2B705; color: #16233D; }
      `}</style>

      {/* SIDEBAR */}
      <div style={{
        width: "220px", minWidth: "220px", background: "#16233D",
        color: "#EDEFF0", padding: "28px 0", display: "flex", flexDirection: "column",
      }}>
        <div style={{ padding: "0 24px 24px", borderBottom: "1px solid #2B3B57" }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "20px", fontWeight: 600, letterSpacing: "0.02em" }}>
            POLYGLOT<br />WORKS
          </div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "11px", color: "#8B9AB5", marginTop: "4px" }}>
            TRAINING BINDER — SOVOTEC PREP
          </div>
        </div>

        <div style={{ padding: "16px 24px", borderBottom: "1px solid #2B3B57" }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", color: "#8B9AB5", letterSpacing: "0.08em", marginBottom: "8px" }}>
            TRAINING LANGUAGE
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => changeLanguage(l.code)}
                style={{
                  background: langCode === l.code ? "#F2B705" : "#1E2E4A",
                  color: langCode === l.code ? "#16233D" : "#EDEFF0",
                  border: "none", borderRadius: "2px", padding: "5px 9px",
                  fontSize: "11px", fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                {l.nativeName}
              </button>
            ))}
          </div>
          <div style={{ fontSize: "10px", color: "#5C6C87", marginTop: "8px", lineHeight: 1.4 }}>
            Applies to Vocabulary, Writing, Conversation, Grammar & Listening. TOEIC, Verb Tenses and Engineering stay in English.
          </div>
        </div>

        <button
          onClick={() => setActiveModule("dashboard")}
          style={{
            background: activeModule === "dashboard" ? "#2B7A8C" : "transparent",
            border: "none", color: "#EDEFF0", textAlign: "left",
            padding: "14px 24px", fontSize: "14px", fontFamily: "'IBM Plex Mono', monospace",
            letterSpacing: "0.05em", marginTop: "12px",
          }}
        >
          00 · DASHBOARD
        </button>

        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveModule(m.id)}
            style={{
              background: activeModule === m.id ? "#2B7A8C" : "transparent",
              border: "none", color: "#EDEFF0", textAlign: "left",
              padding: "14px 24px", fontSize: "14px", fontFamily: "'IBM Plex Mono', monospace",
              letterSpacing: "0.05em", borderLeft: activeModule === m.id ? "3px solid #F2B705" : "3px solid transparent",
            }}
          >
            {m.num} · {m.label.toUpperCase()}
          </button>
        ))}

        <div style={{ marginTop: "auto", padding: "24px", fontSize: "11px", color: "#5C6C87", fontFamily: "'IBM Plex Mono', monospace" }}>
          Apprenticeship starts<br />SEPT 2026
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "36px 48px", maxWidth: "980px" }}>
        {activeModule === "dashboard" && <Dashboard scores={scores} overall={overall} setActiveModule={setActiveModule} />}
        {activeModule === "vocab" && <VocabModule onFinish={(pct) => recordScore("vocab", pct)} language={language} />}
        {activeModule === "writing" && <WritingModule onFinish={(pct) => recordScore("writing", pct)} language={language} />}
        {activeModule === "convo" && <ConvoModule onFinish={(pct) => recordScore("convo", pct)} language={language} />}
        {activeModule === "grammar" && <GrammarModule onFinish={(pct) => recordScore("grammar", pct)} language={language} />}
        {activeModule === "listening" && <ListeningModule onFinish={(pct) => recordScore("listening", pct)} language={language} />}
        {activeModule === "toeic" && <ToeicModule onFinish={(pct) => recordScore("toeic", pct)} />}
        {activeModule === "tenses" && <TensesModule />}
        {activeModule === "history" && <HistoryModule />}
        {activeModule === "engineering" && (
          <EngineeringModule onFinish={(pct) => recordScore("engineering", pct)} />
        )}
        {activeModule === "engineering-lib" && <EngineeringLibraryModule />}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   SECTION HEADER (work-order style)
------------------------------------------------------------------*/

function SectionHeader({ num, title, sub }) {
  return (
    <div style={{ borderBottom: "2px solid #16233D", paddingBottom: "16px", marginBottom: "28px" }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#2B7A8C", letterSpacing: "0.1em" }}>
        SECTION {num}
      </div>
      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "32px", fontWeight: 600, marginTop: "2px" }}>
        {title}
      </div>
      {sub && <div style={{ fontSize: "14px", color: "#5C6672", marginTop: "6px" }}>{sub}</div>}
    </div>
  );
}

/* ----------------------------------------------------------------
   DASHBOARD
------------------------------------------------------------------*/

function Dashboard({ scores, overall, setActiveModule }) {
  const avg = (arr) => (arr && arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null);
  const scoredModules = MODULES.filter((m) => m.id !== "tenses" && m.id !== "history" && m.id !== "engineering-lib");
  const referenceModules = MODULES.filter((m) => m.id === "tenses" || m.id === "history" || m.id === "engineering-lib");
  return (
    <div>
      <SectionHeader num="00" title="Dashboard" sub="Chargé d'affaires — English readiness overview" />
      <div style={{ display: "flex", gap: "48px", alignItems: "center", marginBottom: "40px" }}>
        <Gauge value={overall} />
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: "15px", lineHeight: 1.6, color: "#2E3746" }}>
            This binder trains the four skills you'll use daily as chargé d'affaires: technical & commercial
            vocabulary, professional writing, live client conversation, and grammar accuracy. Work through
            each section — your gauge updates automatically as you go.
          </p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        {scoredModules.map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveModule(m.id)}
            style={{
              background: "#FFFFFF", border: "1px solid #C9CED4", borderLeft: "4px solid #2B7A8C",
              padding: "18px 20px", textAlign: "left", borderRadius: "2px",
            }}
          >
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#2B7A8C" }}>{m.num}</div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "18px", fontWeight: 600, margin: "4px 0" }}>{m.label}</div>
            <div style={{ fontSize: "13px", color: "#5C6672" }}>
              {avg(scores[m.id]) !== null ? `Last average: ${avg(scores[m.id])}%` : "Not started yet"}
            </div>
          </button>
        ))}
      </div>
      {referenceModules.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "16px" }}>
          {referenceModules.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveModule(m.id)}
              style={{
                background: "#FFFFFF", border: "1px solid #C9CED4", borderLeft: "4px solid #F2B705",
                padding: "18px 20px", textAlign: "left", borderRadius: "2px",
              }}
            >
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#F2B705" }}>{m.num}</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "18px", fontWeight: 600, margin: "4px 0" }}>{m.label}</div>
              <div style={{ fontSize: "13px", color: "#5C6672" }}>
                {m.id === "tenses" || m.id === "engineering-lib" ? "Reference library" : "Browse past work"}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------
   VOCAB MODULE
------------------------------------------------------------------*/

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function generateVocabSet(language) {
  const raw = await callClaude(
    `Generate 10 multiple-choice vocabulary questions to test a French native speaker's ${language.label} vocabulary, mixing everyday and simple professional/business words, at an intermediate level. Respond ONLY in JSON, no markdown fences, as an array with this exact shape:\n[{"q": "<a short fill-in-the-blank or definition question written in French, testing a ${language.label} word or phrase>", "options": ["<${language.label} option>", "<${language.label} option>", "<${language.label} option>", "<${language.label} option>"], "a": <index 0-3 of correct option>, "cat": "<short category label in French>"}]\nMake sure exactly one option is correct and the others are plausible but wrong.`,
    `You are a ${language.label} vocabulary quiz generator for a French native speaker. Answer with valid JSON only, no commentary.`
  );
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

function VocabModule({ onFinish, bank = VOCAB_BANK, num = "01", title = "Vocabulary", subLabel = "Technical & commercial terms", language, hideHeader = false }) {
  const lang = language || LANGUAGES[0];
  const isEnglish = lang.code === "en";
  const [set, setSet] = useState(() => (isEnglish ? shuffle(bank).slice(0, 10) : null));
  const [aiLoading, setAiLoading] = useState(!isEnglish);
  const [aiError, setAiError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isEnglish) {
      setSet(shuffle(bank).slice(0, 10));
      setAiLoading(false);
      setAiError(null);
      setI(0); setSelected(null); setCorrectCount(0); setDone(false);
      return;
    }
    let cancelled = false;
    setAiLoading(true);
    setAiError(null);
    setI(0); setSelected(null); setCorrectCount(0); setDone(false);
    generateVocabSet(lang)
      .then((items) => { if (!cancelled) { setSet(items); setAiLoading(false); } })
      .catch(() => { if (!cancelled) { setAiError("Could not generate questions — the connection or the AI response may have failed."); setAiLoading(false); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang.code, bank, attempt]);

  if (aiLoading) {
    return (
      <div>
        {!hideHeader && <SectionHeader num={num} title={title} sub={`Generating ${lang.label} vocabulary...`} />}
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#5C6672" }}>
          Building a fresh set of {lang.label} questions...
        </div>
      </div>
    );
  }
  if (aiError || !set) {
    return (
      <div>
        {!hideHeader && <SectionHeader num={num} title={title} sub={lang.label} />}
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#B4432D" }}>
          {aiError || "Something went wrong."}
        </div>
        <button onClick={() => setAttempt((a) => a + 1)} style={{
          marginTop: "12px", background: "#16233D", color: "#EDEFF0", border: "none",
          padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
        }}>
          TRY AGAIN ↻
        </button>
      </div>
    );
  }

  const current = set[i];

  const choose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.a) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (i + 1 >= set.length) {
      const pct = Math.round((correctCount / set.length) * 100);
      onFinish(pct);
      setDone(true);
    } else {
      setI(i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setI(0); setSelected(null); setCorrectCount(0); setDone(false);
    if (!isEnglish) { setSet(null); setAiLoading(true); }
  };

  if (done) {
    const pct = Math.round((correctCount / set.length) * 100);
    return (
      <div>
        {!hideHeader && <SectionHeader num={num} title={title} sub={subLabel} />}
        <ResultCard pct={pct} onRestart={restart} label="quiz" />
      </div>
    );
  }

  return (
    <div>
      {!hideHeader && <SectionHeader num={num} title={title} sub={`Question ${i + 1} of ${set.length} — ${current.cat}`} />}
      {!isEnglish && (
        <div style={{ fontSize: "11px", color: "#8B9AB5", fontFamily: "'IBM Plex Mono', monospace", marginBottom: "10px" }}>
          AI-GENERATED · {lang.label} · quality may vary between sessions
        </div>
      )}
      <ProgressBar value={(i / set.length) * 100} />
      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", marginTop: "20px", borderRadius: "2px" }}>
        <div style={{ fontSize: "17px", marginBottom: "20px", lineHeight: 1.5 }}>{current.q}</div>
        {current.options.map((opt, idx) => {
          let bg = "#F5F5F2";
          if (selected !== null) {
            if (idx === current.a) bg = "#DCEEE1";
            else if (idx === selected) bg = "#F5DBD4";
          }
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              style={{
                display: "block", width: "100%", textAlign: "left", padding: "12px 16px",
                marginBottom: "8px", background: bg, border: "1px solid #C9CED4",
                borderRadius: "2px", fontSize: "14px",
              }}
            >
              {opt}
            </button>
          );
        })}
        {selected !== null && (
          <button onClick={next} style={{
            marginTop: "12px", background: "#16233D", color: "#EDEFF0",
            border: "none", padding: "10px 22px", fontSize: "14px", borderRadius: "2px",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {i + 1 >= set.length ? "FINISH →" : "NEXT →"}
          </button>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   WRITING MODULE
------------------------------------------------------------------*/

function WritingModule({ onFinish, language }) {
  const lang = language || LANGUAGES[0];
  const isEnglish = lang.code === "en";
  const [promptIdx, setPromptIdx] = useState(0);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const newPrompt = () => {
    setPromptIdx(Math.floor(Math.random() * WRITING_PROMPTS.length));
    setText(""); setFeedback(null); setError(null);
  };

  const submit = async () => {
    if (!text.trim()) return;
    setLoading(true); setError(null);
    try {
      const styleNote = isEnglish
        ? "Always use British spelling (colour, organise, favourite), British vocabulary, and British business conventions in your corrections and model version."
        : `Write all corrections and the model version in ${lang.label}. Keep the 'why' explanations in English so a French speaker learning ${lang.label} can understand them.`;
      const raw = await callClaude(
        `A French apprentice wrote this ${lang.label} text for the task: "${WRITING_PROMPTS[promptIdx]}"\n\nTEXT:\n"""${text}"""\n\nRespond ONLY in JSON, no markdown fences, with this exact shape:\n{"score": <0-100 integer, overall quality/correctness for an intermediate-to-upper-intermediate target>, "strengths": ["...", "..."], "corrections": [{"original":"...", "fixed":"...", "why":"..."}], "improved_version": "..."}\nKeep corrections to the 3-5 most important issues. Keep 'why' short (one sentence, in English).`,
        `You are a strict but encouraging ${lang.label} writing coach for a French native speaker. ${styleNote} Always answer with valid JSON only.`
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setFeedback(parsed);
      onFinish(parsed.score);
      try {
        const existing = await window.storage.get("writing-history").catch(() => null);
        const list = existing && existing.value ? JSON.parse(existing.value) : [];
        list.unshift({
          id: Date.now(),
          date: new Date().toISOString(),
          task: WRITING_PROMPTS[promptIdx],
          text,
          score: parsed.score,
          corrections: parsed.corrections,
          improved: parsed.improved_version,
        });
        await window.storage.set("writing-history", JSON.stringify(list.slice(0, 30)));
      } catch (e) {
        console.error("History save error", e);
      }
    } catch (e) {
      setError("Could not get feedback right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <SectionHeader num="02" title="Writing" sub={`Professional email & message drafting — ${lang.label}`} />
      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ fontSize: "15px", fontWeight: 500, marginBottom: "12px" }}>
            Task: {WRITING_PROMPTS[promptIdx]}
          </div>
          <button onClick={newPrompt} style={{
            background: "none", border: "1px solid #C9CED4", padding: "6px 12px",
            fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", borderRadius: "2px", whiteSpace: "nowrap", marginLeft: "12px",
          }}>
            NEW TASK ↻
          </button>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Write your email here in ${lang.label}...`}
          rows={8}
          style={{
            width: "100%", padding: "14px", fontSize: "14px", fontFamily: "'IBM Plex Sans', sans-serif",
            border: "1px solid #C9CED4", borderRadius: "2px", resize: "vertical",
          }}
        />
        <button
          onClick={submit}
          disabled={loading || !text.trim()}
          style={{
            marginTop: "12px", background: loading ? "#8B9AB5" : "#2B7A8C", color: "#fff",
            border: "none", padding: "10px 22px", fontSize: "14px", borderRadius: "2px",
            fontFamily: "'IBM Plex Mono', monospace",
          }}
        >
          {loading ? "ANALYZING..." : "GET FEEDBACK →"}
        </button>
        {error && <div style={{ color: "#B4432D", marginTop: "10px", fontSize: "13px" }}>{error}</div>}
      </div>

      {feedback && (
        <div style={{ marginTop: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
            <div style={{
              fontFamily: "'Oswald', sans-serif", fontSize: "36px", fontWeight: 700,
              color: feedback.score >= 75 ? "#3F8757" : feedback.score >= 40 ? "#F2B705" : "#B4432D",
            }}>
              {feedback.score}%
            </div>
            <div style={{ fontSize: "13px", color: "#5C6672" }}>Estimated professional quality</div>
          </div>

          {feedback.strengths?.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <Label>Strengths</Label>
              <ul style={{ margin: "8px 0 0", paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6 }}>
                {feedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}

          {feedback.corrections?.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <Label>Corrections</Label>
              {feedback.corrections.map((c, i) => (
                <div key={i} style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "14px", marginTop: "8px", borderRadius: "2px" }}>
                  <div style={{ fontSize: "13px", color: "#B4432D", textDecoration: "line-through" }}>{c.original}</div>
                  <div style={{ fontSize: "13px", color: "#3F8757", marginTop: "4px" }}>{c.fixed}</div>
                  <div style={{ fontSize: "12px", color: "#5C6672", marginTop: "6px" }}>{c.why}</div>
                </div>
              ))}
            </div>
          )}

          {feedback.improved_version && (
            <div>
              <Label>Model version</Label>
              <div style={{ background: "#F5F5F2", border: "1px solid #C9CED4", padding: "14px", marginTop: "8px", fontSize: "14px", lineHeight: 1.6, borderRadius: "2px", whiteSpace: "pre-wrap" }}>
                {feedback.improved_version}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------
   CONVERSATION / ROLEPLAY MODULE
------------------------------------------------------------------*/

function ConvoModule({ onFinish, language }) {
  const lang = language || LANGUAGES[0];
  const isEnglish = lang.code === "en";
  const [scenario, setScenario] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [ended, setEnded] = useState(false);
  const [review, setReview] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const start = async (s) => {
    setScenario(s); setMessages([]); setEnded(false); setReview(null);
    setLoading(true);
    try {
      const styleNote = isEnglish
        ? "Use natural British vocabulary, idioms, and phrasing (e.g. 'I'm afraid', 'shall we', 'brilliant', 'quite')."
        : `Speak entirely in ${lang.label}.`;
      const reply = await callClaude(
        `Scenario: ${s.opener}\nStart the roleplay now with your first line only (as the character), 1-3 sentences, natural spoken ${lang.label}.`,
        `You are roleplaying as a ${lang.label}-speaking contact talking to a French apprentice who is practicing ${lang.label}. ${styleNote} Stay in character. Keep replies short and natural, like real spoken conversation.`
      );
      setMessages([{ role: "them", text: reply.trim() }]);
    } finally {
      setLoading(false);
    }
  };

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "me", text: input };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    try {
      const history = newMsgs.map((m) => `${m.role === "me" ? "Apprentice" : "Contact"}: ${m.text}`).join("\n");
      const reply = await callClaude(
        `Scenario: ${scenario.opener}\n\nConversation so far:\n${history}\n\nContinue as the Contact, one short natural reply (1-3 sentences), in ${lang.label}.`,
        `You are roleplaying as a ${lang.label}-speaking contact in a conversation practice session. Keep replies short and natural.`
      );
      setMessages((m) => [...m, { role: "them", text: reply.trim() }]);
    } finally {
      setLoading(false);
    }
  };

  const finish = async () => {
    setLoading(true);
    try {
      const history = messages.map((m) => `${m.role === "me" ? "Apprentice" : "Contact"}: ${m.text}`).join("\n");
      const raw = await callClaude(
        `Here is a roleplay conversation practice transcript. Apprentice = the learner practicing ${lang.label}.\n\n${history}\n\nRespond ONLY in JSON, no markdown fences:\n{"score": <0-100, fluency + correctness of the Apprentice's lines>, "feedback": "2-3 sentences of direct, encouraging feedback in English on the Apprentice's performance in ${lang.label}, mentioning one concrete thing to improve."}`,
        `You are a ${lang.label} conversation coach. Answer with valid JSON only.`
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setReview(parsed);
      onFinish(parsed.score);
      setEnded(true);
      try {
        const existing = await window.storage.get("convo-history").catch(() => null);
        const list = existing && existing.value ? JSON.parse(existing.value) : [];
        list.unshift({
          id: Date.now(),
          date: new Date().toISOString(),
          scenario: scenario.label,
          messages,
          score: parsed.score,
          feedback: parsed.feedback,
        });
        await window.storage.set("convo-history", JSON.stringify(list.slice(0, 30)));
      } catch (e) {
        console.error("History save error", e);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!scenario) {
    return (
      <div>
        <SectionHeader num="03" title="Conversation" sub={`Live roleplay practice in ${lang.label} — choose a scenario`} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          {CONVO_SCENARIOS.map((s) => (
            <button key={s.id} onClick={() => start(s)} style={{
              background: "#FFF", border: "1px solid #C9CED4", borderLeft: "4px solid #F2B705",
              padding: "18px 20px", textAlign: "left", borderRadius: "2px",
            }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "17px", fontWeight: 600 }}>{s.label}</div>
              <div style={{ fontSize: "13px", color: "#5C6672", marginTop: "6px" }}>{s.opener}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader num="03" title="Conversation" sub={scenario.label} />
      {!ended ? (
        <>
          <div style={{ background: "#FFF", border: "1px solid #C9CED4", borderRadius: "2px", padding: "18px", height: "360px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px" }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === "me" ? "flex-end" : "flex-start",
                background: m.role === "me" ? "#2B7A8C" : "#F5F5F2",
                color: m.role === "me" ? "#fff" : "#16233D",
                padding: "10px 14px", borderRadius: "10px", maxWidth: "75%", fontSize: "14px", lineHeight: 1.5,
              }}>
                {m.text}
              </div>
            ))}
            {loading && <div style={{ fontSize: "12px", color: "#5C6672", fontFamily: "'IBM Plex Mono', monospace" }}>...typing</div>}
            <div ref={bottomRef} />
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your reply in English..."
              style={{ flex: 1, padding: "12px 14px", border: "1px solid #C9CED4", borderRadius: "2px", fontSize: "14px" }}
            />
            <button onClick={send} disabled={loading || !input.trim()} style={{
              background: "#16233D", color: "#fff", border: "none", padding: "0 20px",
              borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px",
            }}>
              SEND
            </button>
          </div>
          <button onClick={finish} disabled={loading || messages.length < 2} style={{
            marginTop: "14px", background: "none", border: "1px solid #C9CED4", padding: "8px 18px",
            borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#5C6672",
          }}>
            END & GET FEEDBACK →
          </button>
        </>
      ) : (
        <div>
          <ResultCard pct={review.score} onRestart={() => setScenario(null)} label="conversation" />
          <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "16px", marginTop: "16px", borderRadius: "2px", fontSize: "14px", lineHeight: 1.6 }}>
            {review.feedback}
          </div>
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------
   GRAMMAR MODULE
------------------------------------------------------------------*/

const GRAMMAR_BANK = [
  { q: "The equipment ___ installed last week.", options: ["was", "were", "have been", "did"], a: 0 },
  { q: "If the client ___ satisfied, we will proceed to the next phase.", options: ["is", "will be", "would be", "was"], a: 0 },
  { q: "We ___ the report by Friday.", options: ["will have finished", "will finished", "will finishing", "finish"], a: 0 },
  { q: "This is the technician ___ fixed the sensor.", options: ["who", "which", "whom", "whose"], a: 0 },
  { q: "The contract was signed ___ both parties.", options: ["by", "from", "with", "for"], a: 0 },
  { q: "He asked me ___ the meeting could be postponed.", options: ["if", "that", "when", "so"], a: 0 },
  { q: "The machine has been running ___ six hours.", options: ["for", "since", "during", "while"], a: 0 },
  { q: "We look forward to ___ from you soon.", options: ["hearing", "hear", "heard", "to hear"], a: 0 },
  { q: "Neither the client ___ the supplier confirmed the date.", options: ["nor", "or", "and", "either"], a: 0 },
  { q: "The report ___ by tomorrow morning, according to the manager.", options: ["should be finished", "should finished", "should finishing", "finish should be"], a: 0 },
];

async function generateGrammarSet(language) {
  const raw = await callClaude(
    `Generate 10 multiple-choice grammar questions to test a French native speaker's ${language.label} grammar (verb conjugation, agreement, prepositions, word order), intermediate level. Respond ONLY in JSON, no markdown fences, as an array with this exact shape:\n[{"q": "<a sentence in ${language.label} with a blank shown as ____, question written so the blank is clear>", "options": ["<option>", "<option>", "<option>", "<option>"], "a": <index 0-3 of correct option>}]\nMake sure exactly one option is grammatically correct.`,
    `You are a ${language.label} grammar quiz generator for a French native speaker. Answer with valid JSON only, no commentary.`
  );
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

function GrammarModule({ onFinish, language }) {
  const lang = language || LANGUAGES[0];
  const isEnglish = lang.code === "en";
  const [set, setSet] = useState(() => (isEnglish ? shuffle(GRAMMAR_BANK) : null));
  const [aiLoading, setAiLoading] = useState(!isEnglish);
  const [aiError, setAiError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isEnglish) {
      setSet(shuffle(GRAMMAR_BANK));
      setAiLoading(false);
      setAiError(null);
      setI(0); setSelected(null); setCorrectCount(0); setDone(false);
      return;
    }
    let cancelled = false;
    setAiLoading(true);
    setAiError(null);
    setI(0); setSelected(null); setCorrectCount(0); setDone(false);
    generateGrammarSet(lang)
      .then((items) => { if (!cancelled) { setSet(items); setAiLoading(false); } })
      .catch(() => { if (!cancelled) { setAiError("Could not generate questions — the connection or the AI response may have failed."); setAiLoading(false); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang.code, attempt]);

  if (aiLoading) {
    return (
      <div>
        <SectionHeader num="04" title="Grammar drill" sub={`Generating ${lang.label} grammar questions...`} />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#5C6672" }}>
          Building a fresh set...
        </div>
      </div>
    );
  }
  if (aiError || !set) {
    return (
      <div>
        <SectionHeader num="04" title="Grammar drill" sub={lang.label} />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#B4432D" }}>
          {aiError || "Something went wrong."}
        </div>
        <button onClick={() => setAttempt((a) => a + 1)} style={{
          marginTop: "12px", background: "#16233D", color: "#EDEFF0", border: "none",
          padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
        }}>
          TRY AGAIN ↻
        </button>
      </div>
    );
  }

  const current = set[i];

  const choose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.a) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (i + 1 >= set.length) {
      const pct = Math.round((correctCount / set.length) * 100);
      onFinish(pct);
      setDone(true);
    } else {
      setI(i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setI(0); setSelected(null); setCorrectCount(0); setDone(false);
    if (!isEnglish) { setSet(null); setAiLoading(true); }
  };

  if (done) {
    const pct = Math.round((correctCount / set.length) * 100);
    return (
      <div>
        <SectionHeader num="04" title="Grammar drill" sub="Rapid-fire accuracy check" />
        <ResultCard pct={pct} onRestart={restart} label="drill" />
      </div>
    );
  }

  return (
    <div>
      <SectionHeader num="04" title="Grammar drill" sub={`Question ${i + 1} of ${set.length}`} />
      {!isEnglish && (
        <div style={{ fontSize: "11px", color: "#8B9AB5", fontFamily: "'IBM Plex Mono', monospace", marginBottom: "10px" }}>
          AI-GENERATED · {lang.label} · quality may vary between sessions
        </div>
      )}
      <ProgressBar value={(i / set.length) * 100} />
      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", marginTop: "20px", borderRadius: "2px" }}>
        <div style={{ fontSize: "17px", marginBottom: "20px" }}>{current.q}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          {current.options.map((opt, idx) => {
            let bg = "#F5F5F2";
            if (selected !== null) {
              if (idx === current.a) bg = "#DCEEE1";
              else if (idx === selected) bg = "#F5DBD4";
            }
            return (
              <button key={idx} onClick={() => choose(idx)} style={{
                padding: "12px 16px", background: bg, border: "1px solid #C9CED4",
                borderRadius: "2px", fontSize: "14px", textAlign: "left",
              }}>
                {opt}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <button onClick={next} style={{
            marginTop: "16px", background: "#16233D", color: "#EDEFF0",
            border: "none", padding: "10px 22px", fontSize: "14px", borderRadius: "2px",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {i + 1 >= set.length ? "FINISH →" : "NEXT →"}
          </button>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   LISTENING MODULE
------------------------------------------------------------------*/

function pickVoiceForLang(ttsLang) {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  return (
    voices.find((v) => v.lang === ttsLang) ||
    voices.find((v) => v.lang && v.lang.startsWith(ttsLang.split("-")[0])) ||
    null
  );
}

function speak(text, rate, ttsLang) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const lang = ttsLang || "en-GB";
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = rate || 0.95;
  const voice = pickVoiceForLang(lang);
  if (voice) utter.voice = voice;
  window.speechSynthesis.speak(utter);
}

async function generateListeningSet(language) {
  const raw = await callClaude(
    `Generate 3 short listening passages (dialogues or monologues, 3-5 sentences each) in ${language.label}, everyday/simple professional topics, intermediate level, for a French native speaker practicing listening comprehension. Respond ONLY in JSON, no markdown fences, as an array with this exact shape:\n[{"title": "<short title in English>", "script": "<the passage, written entirely in ${language.label}>", "questions": [{"q": "<comprehension question in English>", "options": ["<option>", "<option>", "<option>", "<option>"], "a": <index 0-3>}]}]\nEach passage needs exactly 3 questions.`,
    `You are a ${language.label} listening-comprehension exercise generator for a French native speaker. Answer with valid JSON only.`
  );
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

function ListeningModule({ onFinish, language }) {
  const lang = language || LANGUAGES[0];
  const isEnglish = lang.code === "en";
  const [set, setSet] = useState(() => (isEnglish ? shuffle(LISTENING_BANK).slice(0, 3) : null));
  const [aiLoading, setAiLoading] = useState(!isEnglish);
  const [aiError, setAiError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [i, setI] = useState(0);
  const [playCount, setPlayCount] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [voicesReady, setVoicesReady] = useState(false);
  const [voiceFound, setVoiceFound] = useState(true);
  const [rate, setRate] = useState(0.9);
  const [finished, setFinished] = useState(false);
  const [scoreLog, setScoreLog] = useState([]);

  useEffect(() => {
    if (isEnglish) {
      setSet(shuffle(LISTENING_BANK).slice(0, 3));
      setAiLoading(false);
      setAiError(null);
      setI(0); setAnswers({}); setShowResults(false); setShowTranscript(false); setPlayCount(0); setFinished(false); setScoreLog([]);
      return;
    }
    let cancelled = false;
    setAiLoading(true);
    setAiError(null);
    setI(0); setAnswers({}); setShowResults(false); setShowTranscript(false); setPlayCount(0); setFinished(false); setScoreLog([]);
    generateListeningSet(lang)
      .then((items) => { if (!cancelled) { setSet(items); setAiLoading(false); } })
      .catch(() => { if (!cancelled) { setAiError("Could not generate passages — the connection or the AI response may have failed."); setAiLoading(false); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang.code, attempt]);

  const current = set ? set[i] : null;

  useEffect(() => {
    if (!window.speechSynthesis) return;
    const load = () => setVoicesReady(true);
    window.speechSynthesis.onvoiceschanged = load;
    load();
  }, []);

  useEffect(() => {
    if (!voicesReady) return;
    setVoiceFound(!!pickVoiceForLang(lang.tts));
  }, [voicesReady, lang.tts]);

  const play = () => {
    speak(current.script, rate, lang.tts);
    setPlayCount((c) => c + 1);
  };

  const choose = (qIdx, optIdx) => {
    if (showResults) return;
    setAnswers((a) => ({ ...a, [qIdx]: optIdx }));
  };

  const checkAnswers = () => setShowResults(true);

  const nextPassage = () => {
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (i + 1 >= set.length) {
      setFinished(true);
    } else {
      setI(i + 1);
      setAnswers({});
      setShowResults(false);
      setShowTranscript(false);
      setPlayCount(0);
    }
  };

  // cumulative score across all passages, computed at the end
  useEffect(() => {
    if (showResults && current) {
      const correct = current.questions.filter((q, idx) => answers[idx] === q.a).length;
      setScoreLog((log) => [...log, { correct, total: current.questions.length }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResults]);

  useEffect(() => {
    if (finished && set && scoreLog.length === set.length) {
      const totalCorrect = scoreLog.reduce((a, b) => a + b.correct, 0);
      const totalQ = scoreLog.reduce((a, b) => a + b.total, 0);
      onFinish(Math.round((totalCorrect / totalQ) * 100));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (aiLoading) {
    return (
      <div>
        <SectionHeader num="05" title="Listening" sub={`Generating ${lang.label} passages...`} />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#5C6672" }}>
          Building a fresh set of {lang.label} listening passages...
        </div>
      </div>
    );
  }
  if (aiError || !set) {
    return (
      <div>
        <SectionHeader num="05" title="Listening" sub={lang.label} />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#B4432D" }}>
          {aiError || "Something went wrong."}
        </div>
        <button onClick={() => setAttempt((a) => a + 1)} style={{
          marginTop: "12px", background: "#16233D", color: "#EDEFF0", border: "none",
          padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
        }}>
          TRY AGAIN ↻
        </button>
      </div>
    );
  }

  if (finished) {
    const totalCorrect = scoreLog.reduce((a, b) => a + b.correct, 0);
    const totalQ = scoreLog.reduce((a, b) => a + b.total, 0);
    const pct = Math.round((totalCorrect / totalQ) * 100);
    return (
      <div>
        <SectionHeader num="05" title="Listening" sub={`${lang.label} comprehension`} />
        <ResultCard pct={pct} onRestart={() => window.location.reload()} label="listening set" />
      </div>
    );
  }

  const allAnswered = current.questions.every((_, idx) => answers[idx] !== undefined);

  return (
    <div>
      <SectionHeader num="05" title="Listening" sub={`Passage ${i + 1} of ${set.length} — ${current.title}`} />
      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <button onClick={play} style={{
            background: "#16233D", color: "#EDEFF0", border: "none", padding: "10px 20px",
            borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px",
          }}>
            ▶ PLAY ({lang.label} voice)
          </button>
          <div style={{ fontSize: "12px", color: "#5C6672", fontFamily: "'IBM Plex Mono', monospace" }}>
            Played {playCount}×
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "12px", color: "#5C6672" }}>Speed</span>
            <input type="range" min="0.7" max="1.1" step="0.05" value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))} />
          </div>
        </div>
        {!voicesReady && (
          <div style={{ fontSize: "12px", color: "#B4432D", marginTop: "10px" }}>
            Your browser hasn't loaded voices yet — press play again if you hear nothing.
          </div>
        )}
        {voicesReady && !voiceFound && (
          <div style={{ fontSize: "12px", color: "#B4432D", marginTop: "10px", fontWeight: 500 }}>
            No {lang.label} voice found in this browser — playback will likely be silent or fall back to another accent. Try a different browser/device, or read the transcript instead.
          </div>
        )}
        {!isEnglish && (
          <div style={{ fontSize: "11px", color: "#8B9AB5", fontFamily: "'IBM Plex Mono', monospace", marginTop: "10px" }}>
            AI-GENERATED · {lang.label} · quality may vary between sessions
          </div>
        )}
        <div style={{ fontSize: "13px", color: "#5C6672", marginTop: "12px" }}>
          Listen first, then answer without reading the transcript. You can replay as many times as you like.
        </div>
      </div>

      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
        {current.questions.map((q, qIdx) => (
          <div key={qIdx} style={{ marginBottom: "20px" }}>
            <div style={{ fontSize: "15px", marginBottom: "10px" }}>{qIdx + 1}. {q.q}</div>
            {q.options.map((opt, optIdx) => {
              let bg = "#F5F5F2";
              if (showResults) {
                if (optIdx === q.a) bg = "#DCEEE1";
                else if (optIdx === answers[qIdx]) bg = "#F5DBD4";
              } else if (answers[qIdx] === optIdx) {
                bg = "#E7EEF0";
              }
              return (
                <button key={optIdx} onClick={() => choose(qIdx, optIdx)} style={{
                  display: "block", width: "100%", textAlign: "left", padding: "10px 14px",
                  marginBottom: "6px", background: bg, border: "1px solid #C9CED4",
                  borderRadius: "2px", fontSize: "14px",
                }}>
                  {opt}
                </button>
              );
            })}
          </div>
        ))}

        {!showResults ? (
          <button onClick={checkAnswers} disabled={!allAnswered} style={{
            background: allAnswered ? "#2B7A8C" : "#8B9AB5", color: "#fff", border: "none",
            padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
          }}>
            CHECK ANSWERS →
          </button>
        ) : (
          <>
            <button onClick={() => setShowTranscript((s) => !s)} style={{
              background: "none", border: "1px solid #C9CED4", padding: "8px 16px", fontSize: "12px",
              borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", marginRight: "10px",
            }}>
              {showTranscript ? "HIDE TRANSCRIPT" : "SHOW TRANSCRIPT"}
            </button>
            <button onClick={nextPassage} style={{
              background: "#16233D", color: "#EDEFF0", border: "none", padding: "10px 22px",
              fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
            }}>
              {i + 1 >= set.length ? "FINISH →" : "NEXT PASSAGE →"}
            </button>
            {showTranscript && (
              <div style={{ marginTop: "16px", background: "#F5F5F2", padding: "14px", borderRadius: "2px", fontSize: "14px", lineHeight: 1.6 }}>
                {current.script}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   TOEIC MODULE
------------------------------------------------------------------*/

function ToeicModule({ onFinish }) {
  const [phase, setPhase] = useState("intro"); // intro | listening | reading | done
  const [tally, setTally] = useState({ correct: 0, total: 0 });

  const addTally = (correct, total) => setTally((t) => ({ correct: t.correct + correct, total: t.total + total }));

  const finishAll = () => {
    const pct = tally.total > 0 ? Math.round((tally.correct / tally.total) * 100) : 0;
    onFinish(pct);
    setPhase("done");
  };

  if (phase === "intro") {
    return (
      <div>
        <SectionHeader num="06" title="TOEIC prep" sub="Near-native target (850+) — Listening & Reading" />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", lineHeight: 1.6, fontSize: "14px" }}>
          <p>This mirrors the real TOEIC structure at a harder difficulty, since you're aiming for 850+:</p>
          <ul style={{ paddingLeft: "20px" }}>
            <li><strong>Listening</strong> — Question-Response and short Talks (Parts 2–4 style)</li>
            <li><strong>Reading</strong> — Incomplete Sentences, Text Completion, Reading Comprehension (Parts 5–7 style), with a timer running to simulate exam pressure</li>
          </ul>
          <button onClick={() => { setTally({ correct: 0, total: 0 }); setPhase("listening"); }} style={{
            marginTop: "12px", background: "#16233D", color: "#EDEFF0", border: "none",
            padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
          }}>
            START →
          </button>
        </div>
      </div>
    );
  }

  if (phase === "listening") {
    return <ToeicListening onDone={(c, t) => { addTally(c, t); setPhase("reading"); }} />;
  }

  if (phase === "reading") {
    return <ToeicReading onDone={(c, t) => { addTally(c, t); }} onFinishAll={finishAll} />;
  }

  const pct = tally.total > 0 ? Math.round((tally.correct / tally.total) * 100) : 0;
  return (
    <div>
      <SectionHeader num="06" title="TOEIC prep" sub="Session complete" />
      <ResultCard pct={pct} onRestart={() => setPhase("intro")} label="TOEIC set" />
      <div style={{ marginTop: "12px", fontSize: "13px", color: "#5C6672" }}>
        {tally.correct} / {tally.total} correct across Listening and Reading.
      </div>
    </div>
  );
}

function ToeicListening({ onDone }) {
  const [step, setStep] = useState(0); // 0..QR.length-1 = QR, then talks
  const [qrIdx, setQrIdx] = useState(0);
  const [talkIdx, setTalkIdx] = useState(0);
  const [talkQ, setTalkQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [subPhase, setSubPhase] = useState("qr"); // qr | talk

  const qr = TOEIC_QR[qrIdx];
  const talk = TOEIC_TALKS[talkIdx];

  const chooseQr = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setTotal((t) => t + 1);
    if (idx === qr.a) setCorrect((c) => c + 1);
  };

  const nextQr = () => {
    setSelected(null);
    if (qrIdx + 1 >= TOEIC_QR.length) {
      setSubPhase("talk");
    } else {
      setQrIdx((i) => i + 1);
    }
  };

  const chooseTalk = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setTotal((t) => t + 1);
    if (idx === talk.questions[talkQ].a) setCorrect((c) => c + 1);
  };

  const nextTalk = () => {
    setSelected(null);
    if (talkQ + 1 < talk.questions.length) {
      setTalkQ((q) => q + 1);
    } else if (talkIdx + 1 < TOEIC_TALKS.length) {
      setTalkIdx((i) => i + 1);
      setTalkQ(0);
    } else {
      onDone(correct, total);
    }
  };

  if (subPhase === "qr") {
    return (
      <div>
        <SectionHeader num="06" title="TOEIC — Listening" sub={`Question-Response ${qrIdx + 1} of ${TOEIC_QR.length}`} />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
          <button onClick={() => speak(qr.audio, 1)} style={{
            background: "#16233D", color: "#EDEFF0", border: "none", padding: "10px 20px",
            borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", marginBottom: "18px",
          }}>
            ▶ PLAY QUESTION
          </button>
          <div style={{ fontSize: "13px", color: "#5C6672", marginBottom: "14px" }}>Choose the best spoken response — don't read ahead, listen first.</div>
          {qr.options.map((opt, idx) => {
            let bg = "#F5F5F2";
            if (selected !== null) {
              if (idx === qr.a) bg = "#DCEEE1";
              else if (idx === selected) bg = "#F5DBD4";
            }
            return (
              <button key={idx} onClick={() => chooseQr(idx)} style={{
                display: "block", width: "100%", textAlign: "left", padding: "12px 16px",
                marginBottom: "8px", background: bg, border: "1px solid #C9CED4", borderRadius: "2px", fontSize: "14px",
              }}>
                ({String.fromCharCode(65 + idx)}) {opt}
              </button>
            );
          })}
          {selected !== null && (
            <button onClick={nextQr} style={{
              marginTop: "10px", background: "#2B7A8C", color: "#fff", border: "none",
              padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
            }}>
              NEXT →
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader num="06" title="TOEIC — Listening" sub={`Talk ${talkIdx + 1} of ${TOEIC_TALKS.length} — question ${talkQ + 1} of ${talk.questions.length}`} />
      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
        <button onClick={() => speak(talk.audio, 0.95)} style={{
          background: "#16233D", color: "#EDEFF0", border: "none", padding: "10px 20px",
          borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", marginBottom: "18px",
        }}>
          ▶ PLAY TALK
        </button>
        <div style={{ fontSize: "15px", marginBottom: "14px" }}>{talk.questions[talkQ].q}</div>
        {talk.questions[talkQ].options.map((opt, idx) => {
          let bg = "#F5F5F2";
          if (selected !== null) {
            if (idx === talk.questions[talkQ].a) bg = "#DCEEE1";
            else if (idx === selected) bg = "#F5DBD4";
          }
          return (
            <button key={idx} onClick={() => chooseTalk(idx)} style={{
              display: "block", width: "100%", textAlign: "left", padding: "12px 16px",
              marginBottom: "8px", background: bg, border: "1px solid #C9CED4", borderRadius: "2px", fontSize: "14px",
            }}>
              ({String.fromCharCode(65 + idx)}) {opt}
            </button>
          );
        })}
        {selected !== null && (
          <button onClick={nextTalk} style={{
            marginTop: "10px", background: "#2B7A8C", color: "#fff", border: "none",
            padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {talkIdx + 1 >= TOEIC_TALKS.length && talkQ + 1 >= talk.questions.length ? "FINISH LISTENING →" : "NEXT →"}
          </button>
        )}
      </div>
    </div>
  );
}

function ToeicReading({ onDone, onFinishAll }) {
  const [secondsLeft, setSecondsLeft] = useState(600); // 10 min countdown, exam-style pressure
  const [sub, setSub] = useState("p5"); // p5 | p6 | p7 | doneReading
  const [p5Idx, setP5Idx] = useState(0);
  const [p5Selected, setP5Selected] = useState(null);
  const [p6Answers, setP6Answers] = useState({});
  const [p6Checked, setP6Checked] = useState(false);
  const [p7Idx, setP7Idx] = useState(0);
  const [p7Selected, setP7Selected] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (sub === "doneReading") return;
    const t = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [sub]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const chooseP5 = (idx) => {
    if (p5Selected !== null) return;
    setP5Selected(idx);
    setTotal((t) => t + 1);
    if (idx === TOEIC_P5[p5Idx].a) setCorrect((c) => c + 1);
  };
  const nextP5 = () => {
    setP5Selected(null);
    if (p5Idx + 1 >= TOEIC_P5.length) setSub("p6");
    else setP5Idx((i) => i + 1);
  };

  const chooseP6 = (blankIdx, optIdx) => {
    if (p6Checked) return;
    setP6Answers((a) => ({ ...a, [blankIdx]: optIdx }));
  };
  const checkP6 = () => {
    setP6Checked(true);
    let c = 0;
    TOEIC_P6.blanks.forEach((b, idx) => { if (p6Answers[idx] === b.a) c++; });
    setCorrect((x) => x + c);
    setTotal((t) => t + TOEIC_P6.blanks.length);
  };
  const nextFromP6 = () => setSub("p7");

  const chooseP7 = (idx) => {
    if (p7Selected !== null) return;
    setP7Selected(idx);
    setTotal((t) => t + 1);
    if (idx === TOEIC_P7.questions[p7Idx].a) setCorrect((c) => c + 1);
  };
  const nextP7 = () => {
    setP7Selected(null);
    if (p7Idx + 1 >= TOEIC_P7.questions.length) {
      setSub("doneReading");
      onDone(correct, total);
    } else {
      setP7Idx((i) => i + 1);
    }
  };

  const Timer = () => (
    <div style={{
      fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px",
      color: secondsLeft < 60 ? "#B4432D" : "#5C6672", marginBottom: "14px",
    }}>
      TIME REMAINING: {mm}:{ss}
    </div>
  );

  if (sub === "p5") {
    const item = TOEIC_P5[p5Idx];
    return (
      <div>
        <SectionHeader num="06" title="TOEIC — Reading" sub={`Incomplete Sentences ${p5Idx + 1} of ${TOEIC_P5.length}`} />
        <Timer />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
          <div style={{ fontSize: "15px", marginBottom: "16px", lineHeight: 1.6 }}>{item.sentence}</div>
          {item.options.map((opt, idx) => {
            let bg = "#F5F5F2";
            if (p5Selected !== null) {
              if (idx === item.a) bg = "#DCEEE1";
              else if (idx === p5Selected) bg = "#F5DBD4";
            }
            return (
              <button key={idx} onClick={() => chooseP5(idx)} style={{
                display: "block", width: "100%", textAlign: "left", padding: "10px 14px",
                marginBottom: "6px", background: bg, border: "1px solid #C9CED4", borderRadius: "2px", fontSize: "14px",
              }}>
                ({String.fromCharCode(65 + idx)}) {opt}
              </button>
            );
          })}
          {p5Selected !== null && (
            <button onClick={nextP5} style={{
              marginTop: "10px", background: "#2B7A8C", color: "#fff", border: "none",
              padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
            }}>
              NEXT →
            </button>
          )}
        </div>
      </div>
    );
  }

  if (sub === "p6") {
    return (
      <div>
        <SectionHeader num="06" title="TOEIC — Reading" sub="Text Completion" />
        <Timer />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
          <div style={{ fontSize: "15px", lineHeight: 1.9, marginBottom: "20px" }}>
            {TOEIC_P6.passage.map((part, idx) =>
              typeof part === "string" ? (
                <span key={idx}>{part}</span>
              ) : (
                <span key={idx} style={{
                  display: "inline-block", padding: "2px 8px", margin: "0 2px",
                  background: p6Checked
                    ? (p6Answers[part.blank] === TOEIC_P6.blanks[part.blank].a ? "#DCEEE1" : "#F5DBD4")
                    : "#E7EEF0",
                  borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px",
                }}>
                  [{part.blank + 1}]
                </span>
              )
            )}
          </div>
          {TOEIC_P6.blanks.map((b, bIdx) => (
            <div key={bIdx} style={{ marginBottom: "14px" }}>
              <div style={{ fontSize: "12px", color: "#2B7A8C", fontFamily: "'IBM Plex Mono', monospace", marginBottom: "6px" }}>BLANK {bIdx + 1}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                {b.options.map((opt, oIdx) => {
                  let bg = "#F5F5F2";
                  if (p6Checked) {
                    if (oIdx === b.a) bg = "#DCEEE1";
                    else if (oIdx === p6Answers[bIdx]) bg = "#F5DBD4";
                  } else if (p6Answers[bIdx] === oIdx) bg = "#E7EEF0";
                  return (
                    <button key={oIdx} onClick={() => chooseP6(bIdx, oIdx)} style={{
                      padding: "8px 12px", background: bg, border: "1px solid #C9CED4",
                      borderRadius: "2px", fontSize: "13px", textAlign: "left",
                    }}>
                      ({String.fromCharCode(65 + oIdx)}) {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          {!p6Checked ? (
            <button onClick={checkP6} disabled={Object.keys(p6Answers).length < TOEIC_P6.blanks.length} style={{
              background: Object.keys(p6Answers).length < TOEIC_P6.blanks.length ? "#8B9AB5" : "#2B7A8C",
              color: "#fff", border: "none", padding: "10px 22px", fontSize: "14px",
              borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
            }}>
              CHECK ANSWERS →
            </button>
          ) : (
            <button onClick={nextFromP6} style={{
              background: "#16233D", color: "#EDEFF0", border: "none", padding: "10px 22px",
              fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
            }}>
              NEXT →
            </button>
          )}
        </div>
      </div>
    );
  }

  if (sub === "p7") {
    const q = TOEIC_P7.questions[p7Idx];
    return (
      <div>
        <SectionHeader num="06" title="TOEIC — Reading" sub={`Reading Comprehension — question ${p7Idx + 1} of ${TOEIC_P7.questions.length}`} />
        <Timer />
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "20px", borderRadius: "2px", marginBottom: "16px", fontSize: "14px", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
          {TOEIC_P7.passage}
        </div>
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
          <div style={{ fontSize: "15px", marginBottom: "14px" }}>{q.q}</div>
          {q.options.map((opt, idx) => {
            let bg = "#F5F5F2";
            if (p7Selected !== null) {
              if (idx === q.a) bg = "#DCEEE1";
              else if (idx === p7Selected) bg = "#F5DBD4";
            }
            return (
              <button key={idx} onClick={() => chooseP7(idx)} style={{
                display: "block", width: "100%", textAlign: "left", padding: "10px 14px",
                marginBottom: "6px", background: bg, border: "1px solid #C9CED4", borderRadius: "2px", fontSize: "14px",
              }}>
                ({String.fromCharCode(65 + idx)}) {opt}
              </button>
            );
          })}
          {p7Selected !== null && (
            <button onClick={nextP7} style={{
              marginTop: "10px", background: "#2B7A8C", color: "#fff", border: "none",
              padding: "10px 22px", fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
            }}>
              {p7Idx + 1 >= TOEIC_P7.questions.length ? "FINISH READING →" : "NEXT →"}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader num="06" title="TOEIC — Reading" sub="Reading section complete" />
      <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px" }}>
        <div style={{ fontSize: "14px", marginBottom: "14px" }}>Nice work — reading section done.</div>
        <button onClick={onFinishAll} style={{
          background: "#16233D", color: "#EDEFF0", border: "none", padding: "10px 22px",
          fontSize: "14px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
        }}>
          SEE FULL RESULTS →
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   VERB TENSES LIBRARY
------------------------------------------------------------------*/

function LibraryModule({ data, num, title, sub, storageKey, usageLabel = "Used for", trapLabel = "French-speaker trap" }) {
  const [openId, setOpenId] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const current = data[openId];

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(storageKey);
        if (res && res.value) {
          const idx = parseInt(res.value, 10);
          if (!isNaN(idx) && idx >= 0 && idx < data.length) setOpenId(idx);
        }
      } catch (e) {
        // no saved position yet
      }
      setLoaded(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.storage.set(storageKey, String(openId)).catch(() => {});
  }, [openId, loaded, storageKey]);

  return (
    <div>
      <SectionHeader num={num} title={title} sub={sub} />
      <div style={{ display: "flex", gap: "20px" }}>
        {/* index / spine */}
        <div style={{ width: "230px", minWidth: "230px", background: "#FFF", border: "1px solid #C9CED4", borderRadius: "2px" }}>
          {data.map((t, idx) => (
            <button
              key={t.name}
              onClick={() => setOpenId(idx)}
              style={{
                display: "block", width: "100%", textAlign: "left", padding: "12px 16px",
                background: idx === openId ? "#E7EEF0" : "transparent",
                borderLeft: idx === openId ? "3px solid #2B7A8C" : "3px solid transparent",
                border: "none", borderBottom: "1px solid #EDEFF0", fontSize: "13px",
              }}
            >
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#8B9AB5", marginRight: "6px" }}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              {t.name}
            </button>
          ))}
        </div>

        {/* reading pane */}
        <div style={{ flex: 1, background: "#FFF", border: "1px solid #C9CED4", borderRadius: "2px", padding: "28px" }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "26px", fontWeight: 600, marginBottom: "4px" }}>
            {current.name}
          </div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#2B7A8C", marginBottom: "20px" }}>
            {current.formula}
          </div>

          <Label>{usageLabel}</Label>
          <p style={{ fontSize: "14px", lineHeight: 1.6, margin: "6px 0 18px" }}>{current.usage}</p>

          <Label>Example</Label>
          <p style={{ fontSize: "14px", lineHeight: 1.6, margin: "6px 0 18px", fontStyle: "italic", color: "#2E3746" }}>{current.example}</p>

          <Label>The trick</Label>
          <p style={{ fontSize: "14px", lineHeight: 1.6, margin: "6px 0 18px", background: "#FBF3D9", padding: "12px 14px", borderRadius: "2px" }}>
            {current.trick}
          </p>

          <Label>{trapLabel}</Label>
          <p style={{ fontSize: "14px", lineHeight: 1.6, margin: "6px 0 0", background: "#F5DBD4", padding: "12px 14px", borderRadius: "2px" }}>
            {current.frenchTrap}
          </p>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "24px" }}>
            <button
              onClick={() => setOpenId((i) => Math.max(0, i - 1))}
              disabled={openId === 0}
              style={{ background: "none", border: "1px solid #C9CED4", padding: "8px 16px", borderRadius: "2px", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", opacity: openId === 0 ? 0.4 : 1 }}
            >
              ← PREVIOUS
            </button>
            <button
              onClick={() => setOpenId((i) => Math.min(data.length - 1, i + 1))}
              disabled={openId === data.length - 1}
              style={{ background: "#16233D", color: "#EDEFF0", border: "none", padding: "8px 16px", borderRadius: "2px", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", opacity: openId === data.length - 1 ? 0.4 : 1 }}
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TensesModule() {
  return (
    <LibraryModule
      data={TENSES_LIBRARY}
      num="07"
      title="Verb tenses"
      sub="Reference library — all 12 English tenses, with French-speaker traps"
      storageKey="tenses-last"
    />
  );
}

function EngineeringLibraryModule() {
  return (
    <LibraryModule
      data={ENGINEERING_LIBRARY}
      num="10"
      title="Eng. concepts"
      sub="Mechanical & production engineering — key concepts in English"
      storageKey="engineering-lib-last"
      usageLabel="Key idea"
      trapLabel="Watch out for"
    />
  );
}

/* ----------------------------------------------------------------
   HISTORY
------------------------------------------------------------------*/

function HistoryModule() {
  const [tab, setTab] = useState("writing");
  const [writingList, setWritingList] = useState([]);
  const [convoList, setConvoList] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const w = await window.storage.get("writing-history");
        if (w && w.value) setWritingList(JSON.parse(w.value));
      } catch (e) {}
      try {
        const c = await window.storage.get("convo-history");
        if (c && c.value) setConvoList(JSON.parse(c.value));
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  const fmtDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { day: "2-digit", month: "short" }) + " · " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  };

  if (!loaded) return null;

  const list = tab === "writing" ? writingList : convoList;

  return (
    <div>
      <SectionHeader num="08" title="History" sub="Every writing correction and conversation you've completed" />
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {["writing", "convo"].map((t) => (
          <button key={t} onClick={() => { setTab(t); setExpanded(null); }} style={{
            background: tab === t ? "#16233D" : "#FFF", color: tab === t ? "#EDEFF0" : "#16233D",
            border: "1px solid #C9CED4", padding: "8px 18px", borderRadius: "2px",
            fontSize: "13px", fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {t === "writing" ? "WRITING" : "CONVERSATION"} ({t === "writing" ? writingList.length : convoList.length})
          </button>
        ))}
      </div>

      {list.length === 0 && (
        <div style={{ background: "#FFF", border: "1px solid #C9CED4", padding: "24px", borderRadius: "2px", fontSize: "14px", color: "#5C6672" }}>
          Nothing saved here yet — complete a {tab === "writing" ? "Writing" : "Conversation"} exercise and it'll show up.
        </div>
      )}

      {list.map((item) => {
        const isOpen = expanded === item.id;
        const color = item.score >= 75 ? "#3F8757" : item.score >= 40 ? "#F2B705" : "#B4432D";
        return (
          <div key={item.id} style={{ background: "#FFF", border: "1px solid #C9CED4", borderLeft: `4px solid ${color}`, borderRadius: "2px", marginBottom: "10px" }}>
            <button
              onClick={() => setExpanded(isOpen ? null : item.id)}
              style={{ width: "100%", textAlign: "left", background: "none", border: "none", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}
            >
              <div>
                <div style={{ fontSize: "14px", fontWeight: 500 }}>{tab === "writing" ? item.task : item.scenario}</div>
                <div style={{ fontSize: "12px", color: "#5C6672", marginTop: "2px", fontFamily: "'IBM Plex Mono', monospace" }}>{fmtDate(item.date)}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "20px", fontWeight: 700, color }}>{item.score}%</div>
                <span style={{ fontSize: "12px", color: "#8B9AB5" }}>{isOpen ? "▲" : "▼"}</span>
              </div>
            </button>

            {isOpen && tab === "writing" && (
              <div style={{ padding: "0 20px 20px", fontSize: "14px", lineHeight: 1.6 }}>
                <Label>Your text</Label>
                <div style={{ background: "#F5F5F2", padding: "12px 14px", borderRadius: "2px", marginTop: "6px", whiteSpace: "pre-wrap" }}>{item.text}</div>
                {item.corrections?.length > 0 && (
                  <>
                    <div style={{ marginTop: "14px" }}><Label>Corrections</Label></div>
                    {item.corrections.map((c, i) => (
                      <div key={i} style={{ marginTop: "8px" }}>
                        <div style={{ fontSize: "13px", color: "#B4432D", textDecoration: "line-through" }}>{c.original}</div>
                        <div style={{ fontSize: "13px", color: "#3F8757" }}>{c.fixed}</div>
                        <div style={{ fontSize: "12px", color: "#5C6672" }}>{c.why}</div>
                      </div>
                    ))}
                  </>
                )}
                {item.improved && (
                  <>
                    <div style={{ marginTop: "14px" }}><Label>Model version</Label></div>
                    <div style={{ background: "#F5F5F2", padding: "12px 14px", borderRadius: "2px", marginTop: "6px", whiteSpace: "pre-wrap" }}>{item.improved}</div>
                  </>
                )}
              </div>
            )}

            {isOpen && tab === "convo" && (
              <div style={{ padding: "0 20px 20px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "12px" }}>
                  {item.messages.map((m, i) => (
                    <div key={i} style={{
                      alignSelf: m.role === "me" ? "flex-end" : "flex-start",
                      background: m.role === "me" ? "#2B7A8C" : "#F5F5F2",
                      color: m.role === "me" ? "#fff" : "#16233D",
                      padding: "8px 12px", borderRadius: "8px", maxWidth: "80%", fontSize: "13px",
                    }}>
                      {m.text}
                    </div>
                  ))}
                </div>
                <Label>Feedback</Label>
                <div style={{ fontSize: "14px", marginTop: "6px" }}>{item.feedback}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function EngineeringModule({ onFinish }) {
  const [level, setLevel] = useState("ingenieur");
  const bank = level === "ingenieur" ? ENGINEERING_BANK_ADVANCED : ENGINEERING_BANK;
  return (
    <div>
      <SectionHeader
        num="09"
        title="Engineering"
        sub={level === "ingenieur" ? "Ingénieur (Bac+5) — FEA/CFD, automation, PLM/ERP, reliability, project management" : "Technician (BUT) — mechanical & production basics"}
      />
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {[
          { id: "technician", label: "Technician (BUT)" },
          { id: "ingenieur", label: "Ingénieur (Bac+5)" },
        ].map((opt) => (
          <button
            key={opt.id}
            onClick={() => setLevel(opt.id)}
            style={{
              background: level === opt.id ? "#16233D" : "#FFF",
              color: level === opt.id ? "#EDEFF0" : "#16233D",
              border: "1px solid #C9CED4", padding: "8px 16px", borderRadius: "2px",
              fontSize: "13px", fontFamily: "'IBM Plex Mono', monospace",
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <VocabModule
        key={level}
        onFinish={onFinish}
        bank={bank}
        hideHeader
      />
    </div>
  );
}

/* ----------------------------------------------------------------
   SHARED BITS
------------------------------------------------------------------*/

function ProgressBar({ value }) {
  return (
    <div style={{ height: "4px", background: "#C9CED4", borderRadius: "2px", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value}%`, background: "#F2B705", transition: "width 0.3s" }} />
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", color: "#2B7A8C", letterSpacing: "0.08em" }}>
      {children.toString().toUpperCase()}
    </div>
  );
}

function ResultCard({ pct, onRestart, label }) {
  const color = pct >= 75 ? "#3F8757" : pct >= 40 ? "#F2B705" : "#B4432D";
  const msg = pct >= 75 ? "Solid performance — client-ready." : pct >= 40 ? "Good progress — a few gaps to close." : "Keep practicing — this needs more repetition.";
  return (
    <div style={{ background: "#FFF", border: "1px solid #C9CED4", borderLeft: `4px solid ${color}`, padding: "28px", borderRadius: "2px" }}>
      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: "44px", fontWeight: 700, color }}>{pct}%</div>
      <div style={{ fontSize: "14px", color: "#5C6672", marginTop: "4px" }}>{msg}</div>
      <button onClick={onRestart} style={{
        marginTop: "18px", background: "#16233D", color: "#EDEFF0", border: "none",
        padding: "10px 22px", fontSize: "13px", borderRadius: "2px", fontFamily: "'IBM Plex Mono', monospace",
      }}>
        REDO THIS {label.toUpperCase()} ↻
      </button>
    </div>
  );
}
