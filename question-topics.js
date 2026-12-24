// Question-bank categories follow the GATE 2027 syllabus. Existing lesson keys
// and question IDs keep deep links, notes, and saved progress valid.
const syllabusQuestionRows = {
  mass: [
    ["fick", "Fick’s laws", "",
      "mass-archive-8-p9 mass-archive-29-p31"],
    ["diffusion", "Molecular diffusion in fluids", "diffusion"],
    ["coefficients", "Mass transfer coefficients", "films"],
    ["theories", "Film, penetration and surface renewal theories", "",
      "2025-7-22 mass-archive-24-p25 mass-archive-25-p27 mass-archive-26-p28 mass-archive-52-p54 mass-archive-67-p69 mass-archive-80-p82 mass-archive-99-p101 mass-archive-122-p124 mass-archive-150-p152 mass-archive-181-p183 mass-archive-202-p206 mass-archive-217-p221 mass-book-1-7-p1 mass-book-1-27-p4 mass-book-1-37-p6 mass-book-1-51-p8 mass-book-2-13-p14 mass-book-2-27-p17 mass-book-2-106-p35"],
    ["analogies", "Momentum, heat and mass transfer analogies", "",
      "mass-book-1-8-p2 mass-book-1-55-p8 mass-book-2-40-p20"],
    ["contacting", "Stage-wise and continuous contacting and stage efficiencies", "stages"],
    ["htu-ntu", "HTU & NTU concepts", "",
      "2026-2-48 2025-7-55 mass-archive-68-p70 mass-archive-81-p83 mass-archive-98-p100 mass-archive-171-p173 mass-book-1-6-p1 mass-book-1-36-p6 mass-book-2-14-p15"],
    ["distillation", "Distillation", "flash distillation batchdist"],
    ["absorption", "Absorption", "absorption strip"],
    ["leaching", "Leaching", "leach"],
    ["extraction", "Liquid-liquid extraction", "extraction"],
    ["drying", "Drying", "drying",
      "2025-7-65"],
    ["humidity", "Humidification and dehumidification", "humidity"],
    ["adsorption", "Adsorption", "adsorption"],
    ["membranes", "Membrane separations", "membranes"],
  ],
  math: [
    ["linear-algebra", "Linear algebra", "math-matrix math-linear math-eigen"],
    ["calculus", "Calculus", "math-calculus math-integrals math-opt math-vector"],
    ["differential-equations", "Differential equations", "math-odes math-laplace math-pde"],
    ["complex-variables", "Complex variables", "math-complex"],
    ["probability-statistics", "Probability and statistics", "math-prob math-stats"],
    ["ai-ml", "Fundamentals of AI/ML", "math-reg math-pca"],
    ["numerical-methods", "Numerical methods", "math-roots math-quadrature math-numeric-de"],
  ],
  process: [
    ["balances", "Steady and unsteady state mass and energy balances", "pc-basis pc-balances pc-transient pc-multiphase pc-reaction pc-combustion pc-energy"],
    ["tie-components", "Use of tie components", ""],
    ["recycle", "Recycle, bypass and purge calculations", "pc-recycle"],
    ["phase-rule", "Gibbs phase rule and degree of freedom analysis", "pc-dof"],
  ],
  thermo: [
    ["laws", "Laws of thermodynamics", "th-first"],
    ["systems", "Open and closed systems", "th-flow",
      "thermo-archive-140-p141 thermo-archive-147-p148 thermo-book-1-34-p5 thermo-book-1-37-p6 thermo-book-2-6-p13"],
    ["entropy", "Entropy and chemical potential", "th-entropy th-potentials"],
    ["pure-substances", "Thermodynamic properties of pure substances", "th-eos th-residual"],
    ["mixtures", "Thermodynamic properties of mixtures", "th-mixture",
      "thermo-archive-120-p121 thermo-book-1-28-p5"],
    ["phase-equilibria", "Phase equilibria: predicting VLE of systems", "th-vle"],
    ["reaction-equilibrium", "Chemical reaction equilibrium", "th-reacteq"],
  ],
  fluids: [
    ["rheology", "Newtonian and non-Newtonian fluids", "rheology"],
    ["statics", "Fluid statics", "statics"],
    ["surface-tension", "Surface tension", "",
      "fluids-archive-173-p174 fluids-book-1-18-p3 fluids-book-1-56-p9"],
    ["kinematics", "Fluid kinematics and equation of continuity", "kinematics"],
    ["equations-of-motion", "Equation of motion and equation of mechanical energy", "momentum"],
    ["friction", "Macroscopic friction factors", "",
      "fluids-archive-134-p135 fluids-archive-136-p137 fluids-book-1-39-p6 fluids-book-2-41-p17"],
    ["dimensional-analysis", "Dimensional analysis and similitude", "dimensional"],
    ["inviscid-flow", "Inviscid flows: Euler equation", ""],
    ["pipes", "Flow through pipes, Bernoulli equation and flow meters", "pipe bernoulli meters piping draining"],
    ["pumps", "Pumps", "pumps"],
    ["turbulence", "Turbulent flow", "turbulent"],
    ["boundary-layer", "Elementary boundary layer theory", "boundary"],
    ["immersed-bodies", "Flow past immersed bodies, including packed and fluidized beds", "particles packed"],
    ["mixing", "Agitation and mixing", "agitation"],
  ],
  mo: [
    ["beds", "Flow past immersed bodies, including packed and fluidized beds", "mo-beds"],
    ["particles", "Particle size, shape and size distribution", "mo-size"],
    ["size-reduction", "Size reduction and classification of solid particles", "mo-crush"],
    ["settling", "Free and hindered settling", "mo-settle"],
    ["centrifuges-cyclones", "Centrifuge and cyclones", "mo-separate"],
    ["thickening", "Thickening and clarification", "mo-thicken"],
    ["filtration-mixing", "Filtration, agitation and mixing", "mo-filter mo-mix"],
  ],
  heat: [
    ["energy", "Equation of energy", ""],
    ["heat-transfer", "Steady and unsteady heat conduction, convection, and radiation", "conduction generation insulation fins transient convection radiation viewfactors"],
    ["boundary-layer", "Thermal boundary layer and heat transfer coefficients", "",
      "2025-7-52 heat-pyq-25-p26 heat-pyq-68-p69 heat-pyq-74-p75 heat-pyq-91-p92 heat-pyq-94-p95 heat-pyq-140-p141 heat-pyq-167-p168 heat-pyq-203-p204 heat-book-1-9-p2 heat-book-2-1-p10 heat-book-2-6-p11 heat-book-2-12-p12 heat-book-2-75-p27"],
    ["phase-change", "Boiling, condensation, and evaporation", "boiling condensation"],
    ["equipment-types", "Types of heat exchangers and evaporators and their process calculations", "exchanger evaporation"],
    ["design", "Design of double pipe and shell and tube heat exchangers", "ntu fouling"],
    ["evaporator-design", "Design of single and multiple effect evaporators", "",
      "heat-pyq-71-p72 heat-pyq-136-p137 heat-pyq-184-p185 heat-pyq-189-p190 heat-pyq-197-p198 heat-book-1-46-p8 heat-book-2-57-p23 heat-book-2-87-p29 heat-book-2-88-p29"],
  ],
  ipc: [
    ["measurement", "Measurement of process variables", "ip-measure"],
    ["sensors", "Sensors and transducers", "",
      "ipc-archive-165-p166 ipc-archive-177-p178 ipc-book-1-39-p7"],
    ["pid-symbols", "P&ID equipment symbols", "ip-pid"],
    ["modeling", "Process modeling and linearization", "ip-model"],
    ["state-space", "State-space models", ""],
    ["transfer-functions", "Transfer functions and dynamic responses of various systems", "ip-state ip-dynamics",
      "2025-7-25"],
    ["inverse-response", "Systems with inverse response", "ip-inverse"],
    ["reaction-curve", "Process reaction curve", "",
      "2025-7-60 ipc-book-2-102-p30"],
    ["controllers", "Controller modes (P, PI, and PID)", "ip-controller"],
    ["valves", "Control valves", "ip-valves"],
    ["closed-loop", "Analysis of closed loop systems", "ip-closed ip-frequency ip-advanced"],
  ],
  econ: [
    ["economics", "Principles of process economics and cost estimation", "econ-costs econ-depr econ-cash econ-return"],
    ["optimization", "Optimization in process design and equipment sizing", "econ-opt econ-equipment"],
    ["batch-scheduling", "Batch plant scheduling", "econ-batch"],
  ],
  ct: [
    ["inorganic", "Inorganic chemical industries", "ct-syngas ct-acids ct-alkali"],
    ["fertilizers", "Fertilizers", "ct-fertilizer"],
    ["natural-products", "Natural products industries", "ct-pulp ct-sugar"],
    ["petrochemicals", "Petroleum refining and petrochemicals", "ct-refining ct-petchem"],
    ["polymers", "Polymerization industries", "ct-polymers"],
  ],
  ga: [
    ["verbal", "Verbal Aptitude", "ga-grammar ga-vocab ga-reading"],
    ["quantitative", "Quantitative Aptitude", "ga-data ga-ratio ga-number ga-count",
      "ga-scan-1-19-p3 ga-scan-2-25-p20 ga-scan-2-56-p26 2025-7-4 2025-7-9 2026-2-10"],
    ["analytical", "Analytical Aptitude", "ga-logic",
      "2026-2-8"],
    ["spatial", "Spatial Aptitude", "ga-space"],
  ],
  cre: syllabusNotes.cre.map(([name, keys]) => [keys[0], name, keys.join(' ')]),
};

const creTopicOverrides = {
  'cre-archive-6-p7': 'mechanism',
  'cre-archive-16-p17': 'mechanism',
  'cre-archive-22-p23': 'mechanism',
  'cre-archive-31-p32': 'mechanism',
  'cre-archive-49-p50': 'mechanism',
  'cre-archive-50-p51': 'mechanism',
  'cre-archive-56-p57': 'mechanism',
  'cre-archive-102-p103': 'mechanism',
  'cre-archive-118-p119': 'mechanism',
  'cre-archive-158-p159': 'mechanism',
  'cre-archive-282-p284': 'mechanism',
  'cre-book-1-6-p1': 'mechanism',
  'cre-book-1-19-p3': 'mechanism',
  'cre-book-1-49-p8': 'mechanism',
  'cre-book-1-62-p11': 'mechanism',
  'cre-archive-268-p270': 'tanks',
  'cre-book-1-60-p10': 'tanks',
  'cre-book-2-103-p33': 'tanks',
  'cre-book-2-107-p34': 'tanks',
  'cre-archive-223-p224': 'surface',
  'cre-book-1-40-p6': 'surface',
  '2026-2-31': 'stoich',
  '2026-2-43': 'mechanism',
};

const questionSyllabi = new Map();
const syllabusGroupById = new Map();

for (const [subject, rows] of Object.entries(syllabusQuestionRows)) {
  const groups = [];
  const byTopic = new Map();
  const byQuestion = new Map();
  const other = {id: subject + '-syllabus-other', name: subject === 'cre' ?
    'Additional CRE questions' : 'Additional questions', subject, order: rows.length};

  for (const [key, name, lessons, overrides = ''] of rows) {
    const group = {id: subject + '-syllabus-' + key, name, subject, order: groups.length};
    groups.push(group);
    syllabusGroupById.set(group.id, group);
    for (const lesson of lessons.split(' ').filter(Boolean)) byTopic.set(lesson, group);
    for (const id of overrides.split(' ').filter(Boolean)) byQuestion.set(id, group);
  }
  if (subject === 'cre') {
    for (const [id, key] of Object.entries(creTopicOverrides)) byQuestion.set(id, byTopic.get(key));
  }
  syllabusGroupById.set(other.id, other);
  questionSyllabi.set(subject, {groups, byTopic, byQuestion, other});
}

function questionInSubject(q, subject) {
  return q.subject ? q.subject === subject :
    topics[q.topic]?.subject === subject || q.tags?.some(tag => topics[tag]?.subject === subject);
}

function questionSyllabusGroup(q, subject) {
  const {byTopic, byQuestion, other} = questionSyllabi.get(subject);
  const id = q.subject ? archiveId(q) : q.id;
  return byQuestion.get(id) ?? byTopic.get(q.topic)
    ?? byTopic.get(q.tags?.find(tag => byTopic.has(tag))) ?? other;
}

for (const [subject, syllabus] of questionSyllabi) {
  if (archive.some(q => questionInSubject(q, subject) && questionSyllabusGroup(q, subject) === syllabus.other) ||
      questions.some(q => questionInSubject(q, subject) && questionSyllabusGroup(q, subject) === syllabus.other)) {
    syllabus.groups.push(syllabus.other);
  }
}

function matchesQuestionTopic(q, selected) {
  if (!selected) return true;
  const group = syllabusGroupById.get(selected);
  if (group) return questionInSubject(q, group.subject) && questionSyllabusGroup(q, group.subject) === group;
  return q.topic === selected || q.tags?.includes(selected);
}

function compareSyllabusQuestions(a, b, subject) {
  return questionSyllabusGroup(a, subject).order - questionSyllabusGroup(b, subject).order;
}
