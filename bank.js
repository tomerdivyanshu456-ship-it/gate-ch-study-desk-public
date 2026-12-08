const subjects = {
  cre: ['Chemical Reaction Engineering', 'Kinetics, ideal reactors, multiple reactions, non-isothermal reactors, and catalysis'],
  math: ['Engineering Mathematics', 'Linear algebra, calculus, differential equations, complex variables, statistics, and numerical methods'],
  ga: ['General Aptitude', 'Verbal, spatial, analytical, and remaining quantitative aptitude'],
  fluids: ['Fluid Mechanics and Mechanical Operations', 'Flow fields, pipe flow, boundary layers, pumps, and particle operations'],
  thermo: ['Process Calculations and Thermodynamics', 'Material and energy balances, properties, cycles, and phase and reaction equilibria'],
  heat: ['Heat Transfer', 'Conduction, convection, radiation, and heat exchangers'],
  mass: ['Mass Transfer', 'Diffusion, distillation, absorption, extraction, drying, and adsorption'],
  control: ['Instrumentation and Process Control', 'Instrumentation, dynamics, stability, frequency response, and controller design'],
  design: ['Plant Design and Economics', 'Equipment design, cost estimation, and economic evaluation'],
  tech: ['Chemical Technology', 'Inorganic, organic, polymer, and process industries']
};

const topics = {
  tanks: {
    subject: 'cre', name: 'Ideal stirred tanks', prerequisites: [],
    intro: 'A continuous stirred tank reactor (CSTR) is perfectly mixed. Its outlet has the same concentration as the interior. At steady state, the amount of reactant inside remains constant.',
    principle: 'For a single irreversible first-order reaction in an isothermal constant-density tank, consumption per unit volume is kCₐ. The balance over the entire tank is inlet minus outlet minus consumption = 0.',
    formula: 'Q(Cₐ,in − Cₐ,out) = VkCₐ,out. With τ = V/Q, Cₐ,out/Cₐ,in = 1/(1 + kτ). Conversion X = 1 − Cₐ,out/Cₐ,in.',
    units: 'Q is volume/time, V is volume, τ is time, k is inverse time, and Cₐ is amount/volume. kτ and X are dimensionless.',
    basic: 'At Q = 2 L/min and V = 6 L, the holding time is 3 min.',
    worked: 'At k = 0.5 min⁻¹ and τ = 3 min, the outlet fraction is 1/2.5 = 0.4. Conversion is 60%. Two equal tanks with 3 min total holding time retain a fraction of (1 + 0.5 × 1.5)⁻² ≈ 0.3265, giving 67.35% conversion.',
    trap: 'Use exit concentration in the consumption term. For equal tanks in series, divide the total holding time by the number of tanks before evaluating each tank.',
    pattern: 'Find conversion, required tank volume, or the effect of dividing a given volume into equal tanks.'
  },
  rtd: {
    subject: 'cre', name: 'Residence time distribution', prerequisites: ['tanks', 'prob'],
    intro: 'Fluid parcels in a real reactor can leave at different times. The exit-age density E(t) describes the distribution of their time inside. E(t)dt is the fraction of exiting tracer whose residence time lies in the interval from t to t + dt.',
    principle: 'Inject a short pulse of conservative tracer and measure the exit concentration C(t). With steady volumetric flow and full tracer recovery, normalize by the area under C(t). A normalized step response gives the cumulative distribution F(t), whose slope is E(t). Ideal plug flow has a single residence time. A perfectly stirred tank has an exponential exit-age density. For equal independent stirred tanks in series, means and variances add. Each tank has mean τ/N and variance (τ/N)², giving a total variance τ²/N.',
    formula: 'E(t) = C(t)/∫C(t)dt. F(t) = ∫₀ᵗ E(u)du. Mean τ = ∫₀∞ tE(t)dt. Variance σ² = ∫₀∞ (t − τ)²E(t)dt. Equal tanks in series: N = τ²/σ² and X = 1 − (1 + kτ/N)⁻ᴺ for first-order reaction. The fitted model allows the exponent N to be noninteger.',
    units: 'E has units of inverse time, F is dimensionless, τ has units of time, and σ² has units of time squared. Use τ = V/Q for the constant-flow model when V is the effective liquid volume.',
    basic: 'If a pulse gives a constant signal over 0–4 min and zero elsewhere, E = 0.25 min⁻¹ over that interval. Mean τ = 2 min and F(1 min) = 0.25.',
    worked: 'A 36 L reactor processes 6 L/min. Its tracer variance is 9 min² and the first-order rate constant is 0.5 min⁻¹. Then τ = 6 min, N = 4, X = 1 − (1 + 0.5 × 6/4)⁻⁴ ≈ 89.34%.',
    trap: 'Check that the area is 1 before taking moments. Variance is the second central moment. RTD describes flow history and generally does not determine nonlinear reaction conversion without a mixing model.',
    pattern: 'Normalize a tracer curve, compute a moment, or fit the tanks-in-series model before calculating conversion.'
  },
  prob: {
    subject: 'math', name: 'Probability and conditioning', prerequisites: [],
    intro: 'An event is a set of outcomes. Conditioning on an event restricts the sample space to outcomes consistent with that event.',
    principle: 'In a fair finite experiment within the restricted space, count outcomes belonging to both events and divide by the number in the conditioning event. For unequal probabilities use probability weights.',
    formula: 'P(A | B) = P(A ∩ B)/P(B) when P(B) > 0. Independence means P(A ∩ B) = P(A)P(B). For a continuous density f, the expected value of g(T) is ∫g(t)f(t)dt.',
    units: 'Probabilities are dimensionless. A probability density for time has inverse-time units.',
    basic: 'Given a fair die result above 3, two of the three possible results are even. The conditional probability is 2/3.',
    worked: 'Two draws without replacement from 3 red and 2 blue balls are both red with probability (3/5)(2/4) = 0.30. Given at least one red, divide by 1 − (2/5)(1/4) = 0.90 to get 1/3.',
    trap: 'Conditional probability is directional. Without replacement, the second draw depends on the first.',
    pattern: 'Restrict a sample space or compute a sequence of dependent events.'
  },
  quad: {
    subject: 'math', name: 'Numerical integration', prerequisites: [],
    intro: 'Numerical integration estimates the area under a function from sampled values.',
    principle: 'The trapezoidal rule replaces a curve by the straight line joining its endpoint values. Integrating that line gives interval width times the average endpoint height.',
    formula: '∫ₐᵇ f(x)dx ≈ (b − a)[f(a) + f(b)]/2. For n equal intervals, h = (b − a)/n and the estimate is h[f(x₀)/2 + f(x₁) + … + f(xₙ)/2].',
    units: 'The integral has units of f times x.',
    basic: 'Over [0, 2], a line with heights 1 and 5 has area 2 × 3 = 6.',
    worked: 'Use two equal steps for x² over [0, 2]. The samples are 0, 1, and 4. The estimate is 1 × (0/2 + 1 + 4/2) = 3. The exact value is 8/3.',
    trap: 'The number of intervals differs from the number of points. For a convex curve the secant lies above it, so the trapezoidal estimate is high.',
    pattern: 'Apply a prescribed rule to a function or a sampled table.'
  },
  series: {
    subject: 'ga', name: 'Number series', prerequisites: [],
    intro: 'A series adds the terms of a sequence. An infinite sum is the limit of the sums of its first n terms.',
    principle: 'Look at differences, ratios, and factorials to identify patterns. Match factorial denominators to the exponential series.',
    formula: 'eˣ = 1 + x + x²/2! + x³/3! + … . At x = 1, the sum from n = 0 onward of 1/n! is e.',
    units: 'These series use dimensionless arguments.',
    basic: '4! = 4 × 3 × 2 × 1 = 24, and 0! = 1.',
    worked: 'The first two terms in the series for e² are 1 and 2. The sum from n = 2 onward of 2ⁿ/n! is e² − 3.',
    trap: 'Check the starting index. If n starts at 1, remove the constant term.',
    pattern: 'Recognize a familiar series and account for the omitted terms.'
  },
  bernoulli: {
    subject: 'fluids', name: 'Bernoulli equation', prerequisites: [],
    intro: 'The Bernoulli equation tracks the pressure, speed, and elevation contributions to mechanical energy in a flowing fluid.',
    principle: 'For steady inviscid flow under gravity, the acceleration along a streamline is caused by pressure and gravity. With constant density, integration along that streamline gives the familiar pressure-head form.',
    formula: 'p/(ρg) + v²/(2g) + z = constant along a streamline.',
    units: 'p is pressure in Pa, ρ is kg/m³, g is m/s², v is m/s, and z is elevation in m. Every term has units of length.',
    basic: 'In a static fluid, lowering elevation by 1 m increases pressure head by 1 m.',
    worked: 'A large open tank discharges through an ideal outlet 2 m below its surface. Negligible surface speed and equal atmospheric pressures give v = √(2 × 9.81 × 2) ≈ 6.26 m/s.',
    trap: 'Use the basic equation along a streamline. Include head losses and pump or turbine head when those effects matter.',
    pattern: 'Test applicability or estimate pressure, exit speed, or elevation difference.'
  },
  phases: {
    subject: 'thermo', name: 'Gibbs phase rule', prerequisites: [],
    intro: 'A phase is a homogeneous part of a system. The phase rule counts intensive variables you can vary independently while the specified phases remain in equilibrium.',
    principle: 'At equilibrium, each component has equal chemical potential across phases. In a nonreacting system with P phases, there are 2 + P(C − 1) temperature, pressure, and composition variables, and C(P − 1) independent chemical potential equalities.',
    formula: 'F = C − P + 2. C is the number of independent components and P is the number of phases.',
    units: 'F, C, and P are dimensionless counts.',
    basic: 'A single phase of pure water has F = 1 − 1 + 2 = 2. Temperature and pressure can vary independently.',
    worked: 'A ternary system with two coexisting liquid phases and one vapor phase has F = 3 − 3 + 2 = 2. Specifying pressure consumes one degree of freedom if that constraint is independent.',
    trap: 'Count independent components, account for reactions when present, and count distinct liquid phases separately.',
    pattern: 'Count intensive degrees of freedom for a specified set of phases.'
  }
};

// Adaptations are keyed to the original master-paper question numbers and option letters.
const questions = [
  [2025,7,3,2,'series','MCQ',1,'Evaluate the sum of 1/n! over all integers n ≥ 1.',['π','1 + e','e − 1','e'],['C'],'Write the series for e and identify its first term.','The exponential series at x = 1 starts with 1/0! = 1. Remove that term to obtain e − 1.'],
  [2025,7,35,22,'rtd','NAT',1,'A reactor’s reported exit-age function E(t) = 1 − 2t in min⁻¹ for 0 ≤ t ≤ 0.5 min and zero afterward. Compute the mean in minutes to two decimals.',[],[[0.04,0.05],[0.16,0.18]],'Check the area under the reported curve before computing its first moment.','The curve area is 1/4 and its raw first moment is 1/24 min ≈ 0.04 min. A probability density must integrate to 1, so dividing the first moment by the area gives 1/6 min ≈ 0.17 min. The official key accepts both ranges.'],
  [2026,2,16,13,'phases','MCQ',1,'How many intensive degrees of freedom does pure water have at its triple point?',['−3','0','1','3'],['B'],'Count the phases and independent components.','Ice, liquid water, and water vapor are three phases of one independent component. The phase rule gives F = 1 − 3 + 2 = 0.'],
  [2026,2,28,20,'bernoulli','MSQ',1,'Select the applicable conditions for the standard steady Bernoulli head equation.',['Incompressible flow','Inviscid flow','Unsteady flow','Evaluation along a streamline'],['A','B','D'],'Which assumptions enter the streamline integration?','Constant density supports the pressure-head term, negligible viscosity removes frictional losses, and the steady flow form omits the local time derivative. Apply it along a streamline.'],
  [2026,2,34,23,'prob','NAT',1,'A fair six-sided die is rolled once. A is the event that the result is prime. B is the event that the result is odd and below 4. Find P(A | B) to one decimal place.',[],[[0.5,0.5]],'List the outcomes still possible once B is given.','B contains 1 and 3. Of these two equally likely outcomes, only 3 is prime. P(A | B) = 1/2 = 0.5.'],
  [2026,2,35,23,'quad','NAT',1,'Estimate the integral of 1 + 16x − 20x² over [0, 0.5] with one trapezoid. Round to two decimals.',[],[[1.24,1.26]],'Evaluate the integrand at both endpoints.','The endpoints give 1 and 4. Multiply their average (2.5) by the interval width (0.5) to get 1.25.'],
  [2026,2,56,37,'rtd','NAT',2,'An isothermal steady-flow reactor of 25 L treats 5 L/min. A conservative pulse tracer yields an RTD variance of 4 min². A liquid-phase first-order reaction A → B has k = 0.4 min⁻¹. Using equal tanks in series, calculate percent conversion to one decimal place.',[],[[82,82.6]],'Use the measured variance and V/Q to infer the number of tanks.','The mean is 25/5 = 5 min. N = 5²/4 = 6.25, so each tank has holding time 5/6.25 = 0.8 min. The outlet-to-inlet ratio is (1 + 0.4 × 0.8)⁻⁶·²⁵ ≈ 0.1764. Conversion is approximately 82.4%.',['tanks']]
].map(([year,session,no,page,topic,type,marks,prompt,options,key,hint,solution,tags = []]) => ({
  id: `${year}-${session}-${no}`,year,session,no,page,topic,type,marks,prompt,options,key,hint,solution,tags
}));

const official = 'https://gate2026.iitg.ac.in';
const downloads = official + '/download.html';
const syllabus = official + '/exam-papers-and-syllabus.html';
const recent = {
  2026: [2,'2026/QPs/CH.pdf','2026/Keys/CH_Keys.pdf'],
  2025: [7,'2025/CH2025.pdf','2025_Key/CH_Keys.pdf'],
  2024: [3,'2024/CH24S3.pdf','2024/CHFinalAnswerKey.pdf'],
  2023: [null,'2023/ch_2023.pdf','Answer_keys2023/CH_ANS_GATE2023.pdf'],
  2022: [null,'2022/ch_2022.pdf','Answer_keys2022/ch_2022.pdf'],
  2021: [null,'2021/ch_2021.pdf','Answer_keys2021/ch_2021.pdf'],
  2020: [null,'2020/ch_2020.pdf'],
  2019: [null,'2019/ch_2019.pdf']
};
const yearSources = Array.from({length:25}, (_, index) => {
  const year = 2026 - index;
  const [session, paper, key] = recent[year] || [];
  const archive = year >= 2007 ? downloads : 'https://freeexampapers.com/exam-papers/GATE/Chemical-Engineering/?C=N%3BO%3DD';
  return {year,session,paper: paper && official + '/doc/download/' + paper,
    key: key && official + '/doc/download/' + key,archive};
});
