const creTopicGuides = {
  mechanism: {
    prerequisites: [],
    methods: [
      ['Distinguish a rate law from a balanced reaction', 'For an elementary step the molecular reactants in that step determine its kinetic powers. For an overall reaction, use the measured rate law or derive it from a mechanism. Molecularity describes one elementary step. Reaction order can be fractional, zero or negative.'],
      ['Eliminate intermediates before comparing with data', 'Add all steps to check the net stoichiometry. For an intermediate in a fast reversible step use equilibrium, such as Cᵢ=KCₐCᵦ for A+B⇌I. For a short-lived intermediate produced and consumed at comparable rates, set dCᵢ/dt≈0, solve its balance, and substitute into the product rate. A fast equilibrium and a quasi-steady-state balance are different approximations.'],
      ['Use temperature data to distinguish rates', 'With constant activation energy and a constant prefactor, the slope of ln k against 1/T is −Eₐ/R. If a collision model gives k=ATᵐ exp(−Eₐ/RT), subtract m ln(T₂/T₁) from the two-temperature log ratio before solving for Eₐ. The transition-state form expresses the barrier as ΔG‡, with k≈(kᴮT/h)exp(−ΔG‡/RT) for compatible standard states and unit transmission coefficient. A catalyst changes the kinetic pathway while the equilibrium constant at fixed temperature follows thermodynamics.']
    ],
    examples: [
      ['Fast equilibrium followed by slow reaction', '2A⇌I is fast, and I+B→P is slow. Find the rate law.', ['Fast equilibrium gives Cᵢ=KCₐ².', 'The slow step gives rₚ=k₂CᵢCᵦ=k₂KCₐ²Cᵦ. The rate is third order overall under these assumptions.']],
      ['A competing sink for the intermediate', 'A→I has rate k₁Cₐ. I→P has rate k₂Cᵢ and I+B→Q has rate k₃CᵢCᵦ. Find rₚ.', ['Set k₁Cₐ−k₂Cᵢ−k₃CᵢCᵦ≈0.', 'Then rₚ=k₁k₂Cₐ/(k₂+k₃Cᵦ). Increasing B sends more of the intermediate to Q.']],
      ['Activation energy from two temperatures', 'The rate constant doubles from 300 K to 330 K. Estimate Eₐ.', ['ln 2=(Eₐ/R)(1/300−1/330).', 'Eₐ≈19.0 kJ/mol using R=8.314 J/(mol·K).']]
    ],
    checks: 'After eliminating intermediates, verify the observed powers, units and net products. More than one mechanism can fit the same observed law.'
  },
  stoich: {
    prerequisites: [],
    methods: [
      ['Choose a reactant and normalize the reaction', 'Normalize coefficients to one mole of A consumed. With signed coefficients νᵢ and νₐ=−1, write Fᵢ=Fᵢ₀+νᵢFₐ₀X and Fₜ=Fₜ₀(1+εX), where ε=yₐ₀Σνᵢ. Include inerts in Fₜ₀. If the original coefficient of A has magnitude a, divide every coefficient by a first.'],
      ['Convert flow to concentration only after writing the mole table', 'For an ideal gas, v/v₀=(1+εX)(T/T₀)(P₀/P), and Cₐ=Cₐ₀(1−X)/(v/v₀). In a constant-volume liquid batch use Cₐ=Cₐ₀(1−X). For a constant-pressure gas batch, apply the same gas-volume ratio with initial moles in place of feed flows.'],
      ['Check the feasible conversion interval', 'Require each reactant flow to stay nonnegative. For a second reagent B with coefficient −b on the A-normalized basis, X≤Fᵦ₀/(bFₐ₀). For several independent reactions, write one extent per reaction and sum their contributions to each species.']
    ],
    examples: [
      ['Gas expansion with an inert', 'For A→2B, the feed is 40 mol% A and 60 mol% inert. At constant temperature and pressure find Cₐ/Cₐ₀ at X=0.50.', ['Σν=1 and ε=0.40. The volume flow ratio is 1+0.40(0.50)=1.20.', 'Cₐ/Cₐ₀=(1−0.50)/1.20=0.4167.']],
      ['A co-reactant limits conversion', 'Normalize 2A+B→3P and find the maximum A conversion for 10 mol/min A and 3 mol/min B.', ['A+0.5B→1.5P. B outlet is 3−0.5(10)X.', 'Setting B outlet to zero gives Xₘₐₓ=0.60. Total moles are constant because Σν=0.']]
    ],
    checks: 'Use the same A reference throughout. For reaction-progress rate r and original coefficient νₐ, the species disappearance rate is −rₐ=|νₐ|r.'
  },
  kinetics: {
    prerequisites: [['stoich','Convert between species rates, concentrations and conversion.']],
    methods: [
      ['Interpret order and rate-constant units', 'For −rₐ=kCₐⁿ, order n controls how strongly concentration changes the rate. The units of k are concentration^(1−n)/time. In a rate law with several species use the sum of the exponents for the units and use the exponent of the changed species for a concentration-ratio prediction.'],
      ['Integrate only on the stated reactor basis', 'In a constant-volume batch, dCₐ/dt=−kCₐⁿ. For n=1, ln(Cₐ₀/Cₐ)=kt. Otherwise Cₐ^(1−n)=Cₐ₀^(1−n)+(n−1)kt while reactant remains. Hence the first-order half-life is independent of Cₐ₀, while for second order it is 1/(kCₐ₀). Do not continue a zero-order consumption law past depletion.'],
      ['Use a pseudo-order when one reagent stays nearly constant', 'With −rₐ=kCₐCᵦ and a large excess of B, take Cᵦ≈Cᵦ₀ and use kobs=kCᵦ₀. Compare predicted consumption of B against B₀ before accepting the approximation. Temperature changes require a new k even when the concentration dependence stays the same.'],
      ['Read apparent orders from a mixed rate law', 'Determine rate-constant units by requiring terms added together to have identical dimensions. For a ratio of concentration-dependent expressions, compare their leading powers at low and high concentration. In the transition region the apparent order is the local slope nₐₚₚ=d ln(−rₐ)/d ln Cₐ at fixed other conditions.']
    ],
    examples: [
      ['Compare rates at different concentrations', 'The rate is second order in A and half order in B. Double A and quadruple B at constant temperature.', ['The rate ratio is 2²×4^(1/2)=8.', 'Overall order is 2.5, so k has units concentration^(−1.5)/time.']],
      ['Second-order conversion in a batch', 'Cₐ₀=2 mol/L and k=0.25 L/(mol·min). Find conversion after 2 min.', ['1/Cₐ=1/2+0.25(2)=1 L/mol.', 'Cₐ=1 mol/L and X=0.50. The second-order half-life at this starting concentration is 2 min.']],
      ['A rate with two limiting orders', 'For −rₐ=k₁Cₐ²/(1+k₂√Cₐ), find the limiting orders and units of k₂.', ['k₂√Cₐ is dimensionless, so k₂ has units of inverse square root of concentration.', 'When k₂√Cₐ ≪ 1, the rate is nearly second order. When k₂√Cₐ ≫ 1, it is approximately (k₁/k₂)Cₐ^(3/2).']]
    ],
    checks: 'A second-order elementary reaction and a measured second-order rate law are different claims. Identify the conditions under which the rate was measured.'
  },
  equil: {
    prerequisites: [['stoich','Write equilibrium species amounts in terms of conversion.'],['kinetics','Read the forward and reverse reaction-rate expressions.']],
    methods: [
      ['Find the equilibrium bound first', 'Write the reaction quotient using activities or the ideal concentration or partial-pressure relation specified in the question. Set Q=K and solve for the feasible equilibrium conversion. For equal-volume first-order A⇌B with pure A feed, Xₑ=kf/(kf+kr). Initial B changes the equilibrium conversion on the A-feed basis.'],
      ['Put the net rate into the reactor balance', 'For constant volume, −rₐ=kfCₐ−krCᵦ. With pure A feed, this equals Cₐ₀(kf+kr)(Xₑ−X). In a batch or constant-flow PFR, X=Xₑ[1−exp(−(kf+kr)t)] with t replaced by space time for the PFR. In an ideal CSTR, X=Xₑ(kf+kr)τ/[1+(kf+kr)τ].'],
      ['Separate temperature and pressure effects', 'At a fixed temperature, pressure changes the reaction quotient through partial pressures, not the thermodynamic K. The van’t Hoff relation gives d ln K/dT=ΔH°/(RT²). Increasing temperature favors the equilibrium products of an endothermic reaction, while the forward rate may also speed up. Compare the rate and equilibrium effects separately.']
    ],
    examples: [
      ['Approach to equilibrium in a CSTR', 'A⇌B has kf=0.4 min⁻¹, kr=0.1 min⁻¹, and pure A feed. Find X at τ=4 min.', ['Xₑ=0.4/0.5=0.80 and (kf+kr)τ=2.', 'X=0.80(2/3)=0.533. It is below equilibrium.']],
      ['Pressure and equilibrium for a gas reaction', 'Predict the equilibrium shift for ideal-gas A⇌2B when total pressure doubles at the same temperature.', ['At fixed mole fractions, Q=(yᵦ²/yₐ)(P/P°) doubles. K stays fixed.', 'The system shifts toward A to reduce Q, so the equilibrium A conversion falls.']]
    ],
    checks: 'As X approaches Xₑ the net rate tends to zero. The irreversible formula cannot size a reactor close to equilibrium.'
  },
  datafit: {
    prerequisites: [['kinetics','Choose the correct rate law, integrated form and units.']],
    methods: [
      ['Use initial rates to isolate individual orders', 'Hold all but one initial concentration fixed and take the log of the rate ratio divided by the log of the concentration ratio. If several concentrations change together, write the logged rate ratios as linear equations in the unknown exponents. Substitute one full observation to recover k.'],
      ['Fit an integrated batch model when concentration is tabulated', 'At constant volume, plot Cₐ, ln Cₐ and 1/Cₐ against time for zero, first and second order respectively. The expected slopes are −k, −k and +k. Compare predictions back on the original concentration scale and check units. Differentiation of noisy observations amplifies noise, so use central differences or a smooth fit if estimating instantaneous rates.'],
      ['Use half-lives and steady reactors as independent checks', 'At fixed temperature the half-life scales with Cₐ₀^(1−n) for an nth-order reaction. In an ideal steady CSTR with known volume, each run gives −rₐ=(Fₐ,in−Fₐ,out)/V evaluated at the outlet. Use outlet concentrations to estimate k or order from several runs.']
    ],
    examples: [
      ['Two initial-rate ratios', 'Doubling A alone doubles the rate. Tripling B alone multiplies the rate by nine. What is the law?', ['2ⁿ=2 gives n=1. 3ᵐ=9 gives m=2.', 'Write −rₐ=kCₐCᵦ² and use any complete concentration-rate row to find k.']],
      ['Identify order from successive half-lives', 'A batch falls from 4 to 2 mol/L in 3 min and from 2 to 1 mol/L in the next 6 min.', ['The half-life doubles when the starting concentration halves. Therefore n=2.', 'From 1/Cₐ−1/Cₐ₀=kt, k=(1/2−1/4)/3=0.08333 L/(mol·min).']]
    ],
    checks: 'Fit at a fixed temperature and verify whether batch volume or flow changes. A good plot from one narrow interval can fit more than one order.'
  },
  tanks: {
    prerequisites: [['stoich','Translate feed, outlet and conversion to concentrations.'],['kinetics','Evaluate the rate law at the reactor concentration.']],
    methods: [
      ['Begin with the steady molar balance', 'For any reaction order, V=(Fₐ,in−Fₐ,out)/(−rₐ)out. A perfectly mixed reactor has the same conditions throughout as its outlet. Put the outlet concentration, temperature and pressure into the rate law. This works with variable volumetric flow if you use the mole table to compute outlet concentration.'],
      ['Solve on a constant-density basis when justified', 'With equal inlet and outlet volumetric flow, Cₐ,in−Cₐ,out=τkCₐ,outⁿ. First order gives Cₐ,out/Cₐ,in=1/(1+kτ). For other orders solve the algebraic equation and discard negative or infeasible concentrations.'],
      ['Track accumulation if the tank is changing', 'For fixed volume, V dCₐ/dt=Fₐ,in−Fₐ,out+Vrₐ. For variable liquid volume write d(VCₐ)/dt before expanding. After a feed step to a first-order mixed tank at constant flow, the concentration approaches its new steady value exponentially with rate constant 1/τ+k. At outlet closure the outflow term drops out. Check the physical feasibility of any assumed initial steady state and stop a zero-order law at depletion.']
    ],
    examples: [
      ['Size a first-order CSTR', 'Feed is 3 L/min, k=0.5 min⁻¹, and the target conversion is 0.60.', ['X/(1−X)=kτ gives kτ=1.5, so τ=3 min.', 'V=3 L/min×3 min=9 L.']],
      ['Second-order exit concentration', 'Cₐ,in=2 mol/L, τ=1 min and k=1 L/(mol·min). Find Cₐ,out.', ['The balance gives 2−Cₐ,out=Cₐ,out² when using the stated units.', 'The roots are 1 and −2 mol/L. The physical root is 1 mol/L, so X=0.50.']]
    ],
    checks: 'For a stage in series, use the flow leaving the previous stage as its inlet. If conversion is referenced to the original feed, use the conversion increment in the numerator.'
  },
  batch: {
    prerequisites: [['kinetics','Choose or integrate the appropriate homogeneous rate law.'],['stoich','Account for expansion, changing pressure or co-reactants.']],
    methods: [
      ['Choose the independent variable from the reactor type', 'Batch: dNₐ/dt=rₐV, so t=∫Nₐ₀dX/[V(−rₐ)]. PFR at steady state: dFₐ/dV=rₐ, so V=Fₐ₀∫dX/(−rₐ). For constant volume in batch and constant volumetric flow in the PFR, the batch time and PFR space time are numerically equal at a given conversion and rate law.'],
      ['Integrate each requested segment explicitly', 'In a uniform tube, axial length is proportional to reactor volume. For two successive segments integrate X from 0 to X₁ and from X₁ to X₂ separately. If area varies, use dV=A(z)dz. For an ideal gas at variable flow, substitute Cₐ(X,T,P) before integrating.'],
      ['Include cycle time when the question asks for production', 'A batch cycle can include filling, heating, reaction, emptying and cleaning. Average throughput uses product per batch divided by total cycle time. For multiple parallel units, check staggered start times and any shared equipment limit.']
    ],
    examples: [
      ['Compare lengths in a third-order PFR', 'At constant volumetric flow, compare the length to go from X=0 to 0.30 with the next length to reach X=0.60. The rate is kCₐ³.', ['The length factor is ∫dX/(1−X)³=[(1−X)⁻²]/2 over each segment.', 'The ratio is [(0.70)⁻²−1]/[(0.40)⁻²−(0.70)⁻²]≈0.247, or 0.25.']],
      ['Convert a batch result to a PFR volume', 'An isothermal, constant-volume batch takes 8 min to reach the target conversion. A constant-flow PFR has the same feed and conditions at 5 L/min.', ['The matching PFR space time is 8 min because its material balance along the tube reduces to the same concentration equation.', 'V=5×8=40 L. Batch turnaround time plays no part in the PFR volume.']]
    ],
    checks: 'A PFR uses a changing local rate. Use the exit rate alone only when the rate is constant over the segment.'
  },
  network: {
    prerequisites: [['tanks','Use the individual mixed-tank balance.'],['batch','Use the plug-flow integral.']],
    methods: [
      ['Read a Levenspiel plot by geometry', 'Plot Fₐ₀/(−rₐ) versus X. For a PFR take the area under the curve. For a CSTR take a rectangle of width ΔX and height at the stage exit. Use the same reference Fₐ₀ on every series stage. Rising curves favor the PFR over one CSTR for the same conversion interval, while a falling interval can favor a CSTR.'],
      ['Multiply unreacted fractions for linear series stages', 'For constant-flow first-order stages, a CSTR contributes 1/(1+kτᵢ) and a PFR contributes exp(−kτᵢ). The outlet fraction is their product. For N equal CSTRs at fixed total residence time use [1+kτtotal/N]⁻ᴺ. Different orders or temperature paths require the actual stage balances.'],
      ['Balance flow splitting and recombination', 'In parallel trains solve each branch with its own flow and residence time. Combine outlet molar flows, or use a feed-of-A-weighted average of branch conversions. Identical parallel reactors give matching performance when their feed rates are equal.'],
      ['Inspect autocatalysis before choosing a reactor sequence', 'If a product catalyzes formation of more product, the rate can first rise as catalyst accumulates and then fall as A is depleted. In the interval where Fₐ₀/(−rₐ) falls, an exit-rate CSTR rectangle can be smaller than a PFR area. Beyond a minimum, a PFR can be preferable. Compare the actual areas and check whether product is present in the initial batch or feed.']
    ],
    examples: [
      ['Size two different stages from a rate plot', 'Fₐ₀/(−rₐ) rises linearly from 2 to 6 m³ between X=0 and 0.50. Compare a PFR and a CSTR.', ['PFR volume is 0.50(2+6)/2=2 m³.', 'CSTR volume is 0.50(6)=3 m³. The rectangle uses the exit value.']],
      ['A mixed tank followed by a PFR', 'Both stages have τ=5 s and the first-order rate constant is 0.20 s⁻¹.', ['The CSTR leaves 1/(1+1)=0.5 of its inlet A. The PFR leaves exp(−1) of its own inlet A.', 'The combined conversion is 1−0.5exp(−1)=0.816.']]
    ],
    checks: 'Read the units on the plot. If its vertical axis is 1/(−rₐ), multiply the area by Fₐ₀. Do not apply a series formula to split streams.'
  },
  selectivity: {
    prerequisites: [['kinetics','Compare reaction-rate powers.'],['network','Compare how reactor arrangements change concentration profiles.']],
    methods: [
      ['Define the requested performance metric', 'Instantaneous selectivity is the ratio of formation rates. Overall selectivity uses net outlet product flows, accounting for any product in the feed. A yield may be based on A fed or A consumed. For a non-unit stoichiometric coefficient, define the mole basis before comparing yields.'],
      ['Use reaction orders to choose local concentrations', 'For parallel A→D and A→U with rᴅ=kᴅCₐᵐ and rᵤ=kᵤCₐⁿ, local selectivity is (kᴅ/kᵤ)Cₐ^(m−n). High Cₐ helps if the desired order is larger. Low Cₐ helps if it is smaller. Compare profiles at the same conversion. Dilution, pressure and staged addition can change the concentrations. The sign of Eᴅ−Eᵤ determines how the ratio of k values changes with temperature.'],
      ['Stop a series reaction at the desired intermediate peak', 'For first-order A→B→C in a batch or constant-density PFR, Cᵦ/Cₐ₀=k₁[exp(−k₁t)−exp(−k₂t)]/(k₂−k₁) with pure A initially. Set dCᵦ/dt=k₁Cₐ−k₂Cᵦ=0 to find the peak at ln(k₂/k₁)/(k₂−k₁). For equal constants, the limit is Cᵦ/Cₐ₀=kt exp(−kt) and tpeak=1/k.'],
      ['Use the mixed-reactor balances for the same series system', 'For pure A feed to one constant-density CSTR, Cₐ=Cₐ₀/(1+k₁τ) and Cᵦ=k₁τCₐ/(1+k₂τ). Maximizing Cᵦ/Cₐ₀ with respect to τ gives τ=1/√(k₁k₂). This optimum differs from the batch or PFR result because fresh material mixes with both products.']
    ],
    examples: [
      ['Pressure or concentration lever in parallel paths', 'The desired rate is 2Cₐ and the undesired rate is 0.5Cₐ² in consistent units. Compare local selectivity at Cₐ=1 and 4.', ['The ratio is 4/Cₐ, so it falls from 4 to 1.', 'Lower concentration improves the ratio. At fixed conversion, compare the actual reactor profiles and throughput before choosing a design.']],
      ['Find the residence time for peak intermediate', 'For A→B→C, k₁=0.20 min⁻¹ and k₂=0.40 min⁻¹. Find the time and peak B fraction.', ['tpeak=ln(2)/0.20=3.47 min.', 'At this time exp(−k₁t)=0.50 and exp(−k₂t)=0.25. Substitution gives Cᵦ/Cₐ₀=0.25.']]
    ],
    checks: 'An instantaneous selectivity at the outlet does not replace the overall product ratio in a PFR. Integrate the formation rates or solve both species balances.'
  },
  recycle: {
    prerequisites: [['pc-recycle','Set up mixer, separator and purge balances.'],['tanks','Apply the reaction balance at the mixed-reactor outlet.'],['batch','Apply the plug-flow design equation when a loop contains a PFR.']],
    methods: [
      ['Draw two system boundaries', 'Use the overall plant boundary for fresh feed, net products and purge. Internal recycle cancels there. Use the reactor boundary for per-pass conversion and local flow. A high overall conversion can coexist with a low single-pass conversion when unreacted feed is returned.'],
      ['Choose the recycle definition before writing the mixer', 'For constant density with R=Qrecycle/Qnet outlet and a simple nonselective splitter, reactor flow is (1+R)Qnet. The mixer gives (1+R)Cₐ,in=Cₐ,fresh+RCₐ,out. In a first-order PFR substitute Cₐ,out=Cₐ,in exp[−kV/((1+R)Qnet)] and solve. As R grows very large the constant-density PFR loop approaches mixed-tank behavior.'],
      ['Use the split and overall species rates to reduce optimization to one variable', 'For a perfect separator, relate recycle to the product fraction entering it. Express V from the production rate and the reactor rate law. Substitute both into the objective and check the physical interval and endpoints. For an inert with one purge outlet, set the fresh inert flow equal to the inert purge flow at steady state.']
    ],
    examples: [
      ['Single-pass versus overall conversion', 'Fresh feed is 100 mol A/h. Per-pass conversion is 25%, and all unreacted A is recycled. Find the recycle rate.', ['The overall balance requires all 100 mol/h to react, as A has no other outlet.', 'Reactor inlet A is 100/0.25=400 mol/h. Unreacted recycle is 300 mol/h.']],
      ['Optimize with a perfect product separator', 'Product rate is 100 kmol/h. With product mole fraction z, reactor volume is V=100/(1−z) and only unreacted material is recycled. Minimize V+0.25R.', ['Separator inlet is 100+R, so R=100(1−z)/z.', 'Set 100/(1−z)²−25/z²=0. The only interior solution is z=1/3, giving V=150 m³. The objective is convex and diverges at both ends.']]
    ],
    checks: 'Check the units and numerator of the recycle ratio. A selective separator changes composition, while a simple splitter preserves it.'
  },
  enzyme: {
    prerequisites: [['kinetics','Interpret limiting reaction order and set up a batch balance.']],
    methods: [
      ['Read the saturation curve before choosing an approximation', 'For a fixed enzyme loading, v=VₘₐₓS/(Kₘ+S). At S≪Kₘ the apparent order is one and the constant is Vₘₐₓ/Kₘ. At S≫Kₘ the rate is nearly Vₘₐₓ. At S=Kₘ the rate is half Vₘₐₓ. Increasing enzyme loading increases Vₘₐₓ in the simple model.'],
      ['Choose the inhibition model using both parameters', 'In the competitive model apparent Kₘ rises while Vₘₐₓ is unchanged. For pure noncompetitive inhibition Vₘₐₓ drops and Kₘ is unchanged. For uncompetitive inhibition both decrease by the same factor. For 1/v versus 1/S, the intercept is 1/Vₘₐₓ and the slope is Kₘ/Vₘₐₓ. Mixed inhibition need not preserve either parameter.'],
      ['Distinguish enzyme catalysis from microbial growth', 'For a constant-volume batch with dS/dt=−v, integration gives Vₘₐₓt=(S₀−S)+Kₘ ln(S₀/S). In a continuous culture, Monod describes specific growth μ=μₘₐₓS/(Kₛ+S). With no decay or cell recycle, a nonwashout steady state has μ=D, so S=KₛD/(μₘₐₓ−D). Such a solution is feasible only if it is below the feed substrate concentration.'],
      ['Account for a film around an immobilized enzyme', 'Write the film substrate flux using bulk minus surface concentration and the enzyme rate using the surface concentration. Equate the film delivery and the enzyme demand on the same area or volume basis. The physical solution has surface concentration between zero and the bulk value.']
    ],
    examples: [
      ['Find a batch conversion time', 'S₀=10, S=2, Kₘ=2 mmol/L and Vₘₐₓ=4 mmol/(L·min).', ['Vₘₐₓt=8+2 ln(5)=11.219 mmol/L.', 't=2.80 min. A zero-order estimate of 2 min misses the slowdown near S=Kₘ.']],
      ['Determine whether a steady culture can persist', 'μₘₐₓ=0.6 h⁻¹, Kₛ=2 g/L, Sfeed=10 g/L and D=0.3 h⁻¹.', ['The nonwashout residual is S=2(0.3)/(0.6−0.3)=2 g/L.', 'Since S is below the feed concentration, the positive-biomass solution is feasible. The washout threshold is μ(Sfeed)=0.50 h⁻¹ for these ideal assumptions.']]
    ],
    checks: 'Vₘₐₓ is a substrate conversion rate, while μₘₐₓ is a specific growth rate with units of inverse time.'
  },
  rtd: {
    prerequisites: [['tanks','Connect an ideal stirred tank to an exponential exit-age distribution.'],['math-stats','Review the mean, variance and interpretation of a probability density.']],
    related: [['nonideal','Compare dispersion, bypass and micromixing models.']],
    methods: [
      ['Recognize the tracer experiment', 'For a pulse at constant flow, subtract any justified background and divide outlet tracer concentration by its area to obtain E(t). F(t) is its cumulative integral. For an ideal step up from zero tracer, F(t)=Cout(t)/Cstep under steady flow with a conservative tracer. With variable flow use the measured tracer outflow rate in the pulse normalization.'],
      ['Use integrals or tabular weights consistently', 'For tabulated data use trapezoids on C, tC and t²C over the same time intervals. Divide the last two areas by the first for the mean and second raw moment. Then σ²=⟨t²⟩−t̄². If the problem gives discrete fractions of exiting material, use weighted sums instead of integrating again.'],
      ['Connect the variance to a tanks-in-series model', 'An ideal PFR has all tracer exit at one age. A CSTR has mean τ and variance τ². N equal tanks in series give normalized variance σ²/t̄²=1/N. With first-order kinetics and equal tanks, predict X=1−[1+kt̄/N]⁻ᴺ. For another micromixing assumption use the linked companion notes.'],
      ['Combine series or parallel tracer responses', 'For independent residence times in series, their means and variances add. For parallel paths, weight the exit-age distributions by flow fractions under the same inlet tracer dose per unit fluid. The overall variance includes both each path’s variance and the spread of the path means. An ideal PFR with repeated recycle can produce successive tracer peaks separated by one pass time.']
    ],
    examples: [
      ['From a piecewise pulse to moments', 'Tracer exits at a constant normalized rate only between 1 and 5 min. Find E, t̄, σ² and F(3).', ['The curve is uniform over 4 min, so E=0.25 min⁻¹ on that interval. The mean is 3 min and variance is 4²/12=1.333 min².', 'F(3)=0.25(3−1)=0.50.']],
      ['Fit equal tanks and predict conversion', 'The measured mean is 6 min, variance is 9 min² and the reaction is first order with k=0.5 min⁻¹.', ['N=6²/9=4. Each tank has τ=1.5 min.', 'Overall conversion is 1−(1+0.5×1.5)⁻⁴≈0.893.']]
    ],
    checks: 'E has units of inverse time, F is dimensionless, and F(∞)=1. A missing late-time tail can strongly bias the mean and variance.'
  },
  nonideal: {
    prerequisites: [['rtd','Normalize the tracer curve and calculate its moments.'],['batch','Find the conversion of a fluid element of a given age.'],['tanks','Write the balance for an active mixed volume.']],
    methods: [
      ['Use the stated mixing model with the measured RTD', 'The segregation model treats each entering element as a batch of its own age and averages at the exit: X=∫Xbatch(t)E(t)dt. The maximum-mixedness model mixes fluid with the same remaining lifetime and solves the corresponding reactor balance. For nonlinear kinetics the RTD alone is insufficient to select a conversion. For a first-order isothermal reaction with constant k, Cₐ,out/Cₐ,in=∫exp(−kt)E(t)dt.'],
      ['Identify bypass and inaccessible volume through the physical model', 'A bypass branch mixes unreacted material into the outlet. If fraction β bypasses, the active branch sees (1−β)Q. Compute active residence time with its flow and its accessible volume, then mix the branches. A smaller measured mean than V/Q can indicate inaccessible volume if the tracer assumptions and model are valid.'],
      ['Keep the dispersion convention explicit', 'Pe=uL/Dax compares axial transport by flow with axial dispersion. A large Pe approaches plug flow. For weak dispersion the normalized variance is approximately 2/Pe under common conventions at leading order. For moderate dispersion use the specified inlet and outlet boundary conditions or the provided variance equation.']
    ],
    examples: [
      ['Two exit ages under segregation', 'Half of the material exits at 1 min and half at 3 min. For first-order k=0.5 min⁻¹, find X.', ['Average unreacted fractions: 0.5 exp(−0.5)+0.5 exp(−1.5)=0.4148.', 'X=0.5852. Using the mean time in the exponential gives a different result.']],
      ['Mixed branch with bypass', 'A flow of 10 L/min splits with 20% bypass. The active tank is 16 L and k=0.5 min⁻¹ for a first-order reaction.', ['Active flow is 8 L/min and τactive=2 min. Its conversion is kτ/(1+kτ)=0.50.', 'The entire system converts 0.80×0.50=0.40 of the feed A.']]
    ],
    checks: 'Use flow fractions for outlet mixing. A tracer peak alone does not uniquely distinguish dead space, bypass and recirculation.'
  },
  adiabatic: {
    prerequisites: [['tanks','Couple the mixed-reactor balance with its exit temperature.'],['batch','Set up the local conversion balance for a PFR.'],['th-flow','Use the steady flow energy balance and enthalpy basis.']],
    methods: [
      ['Set a heat sign convention and a common reference', 'For an adiabatic reactor with constant heat-capacity flow Ċₚ and constant reaction enthalpy per mole A consumed, T=T₀+(−ΔHᵣ)Fₐ₀X/Ċₚ. The temperature rises for an exothermic reaction. If heat capacities or reaction enthalpy vary substantially, use stream enthalpies or integrate the appropriate energy balance.'],
      ['Feed the temperature relation back into the rate', 'Use Arrhenius k(T) in the reactor material balance. For a PFR evaluate k and concentrations at each local X and T. In a CSTR solve energy and mole balances at the same outlet conditions. A reversible reactor can be limited by where the adiabatic operating line meets Xₑ(T).'],
      ['Analyze cooled CSTR operation with a heat-rate balance', 'For common inlet and outlet heat-capacity flow, heat removal can include sensible heating Ċₚ(T−T₀) and cooling UA(T−Tcool). Compare with heat generation (−ΔHᵣ)Fₐ₀X(T) from the kinetic balance. Intersections are candidate steady states. A local slope comparison applies to the reduced thermal model. Full stability can require a coupled dynamic analysis.'],
      ['Distinguish the maximum net rate from the equilibrium limit', 'For a reversible elementary first-order A⇌B at fixed composition, a stationary net forward rate satisfies E𝒻 k𝒻 Cₐ=Eᵣ kᵣ Cᵦ when both rates obey simple Arrhenius laws. This equation is different from equilibrium, where k𝒻 Cₐ=kᵣ Cᵦ. In exothermic reversible reactors, interstage cooling can restore the forward driving force at higher conversion.']
    ],
    examples: [
      ['Adiabatic temperature rise', 'Fₐ₀=2 mol/s, −ΔHᵣ=50 kJ/mol, Ċₚ=0.50 kJ/(s·K), T₀=300 K and X=0.40.', ['Heat released is 50×2×0.40=40 kJ/s.', 'ΔT=40/0.50=80 K, so T=380 K.']],
      ['Keep sensible heating and cooling on the same basis', 'At 340 K a CSTR generates 48 kW. Its feed is at 300 K with Ċₚ=0.8 kW/K. Coolant is at 320 K. Find UA for a steady state at 340 K.', ['Sensible heating uses 0.8(340−300)=32 kW, leaving 16 kW for the jacket.', 'UA=16/(340−320)=0.80 kW/K. This satisfies the energy balance at the stated operating point.']]
    ],
    checks: 'Use kelvin in the rate law and temperature differences in the energy balance. Keep reaction enthalpy and molar flow on compatible species or extent bases.'
  },
  surface: {
    prerequisites: [['mechanism','Eliminate intermediates and distinguish equilibrium from slow steps.'],['equil','Use pressure or activity consistently in an equilibrium expression.']],
    methods: [
      ['Write the site balance before the rate law', 'For molecular adsorption A+*⇌A*, θₐ=KₐPₐθ*. For dissociative adsorption A₂+2*⇌2A*, θₐ=√(KₐPₐ₂)θ*. With a single class of sites, vacant and occupied fractions sum to one. Include competitively adsorbed products if the mechanism specifies them.'],
      ['Translate the slow step into coverage factors', 'A slow A*+B* surface reaction gives a forward term proportional to θₐθᵦ. Two site fractions can give a squared denominator when both adsorb competitively. A gas-phase B reacting with A* gives a term Pᵦθₐ. The denominator power follows from the elementary step, the site balance and any additional assumptions.'],
      ['Check limiting pressures and reversible consistency', 'For one adsorbate, θ=KP/(1+KP), so coverage grows almost linearly at low pressure and saturates at high pressure. A second required adsorbate can be crowded out at high pressure of the first. If the slow surface step is reversible, include a reverse term and check that the net rate vanishes at equilibrium.']
    ],
    examples: [
      ['Competitive surface reaction', 'A and B adsorb molecularly on the same sites. KₐPₐ=2, KᵦPᵦ=1, and r=kθₐθᵦ.', ['θ*=1/(1+2+1)=1/4, θₐ=1/2 and θᵦ=1/4.', 'r=k/8. If pressure of A becomes extremely large at fixed B pressure, θᵦ tends to zero.']],
      ['Dissociation changes the low-pressure slope', 'A₂+2*⇌2A*. KₐPₐ₂=9 and there are no other adsorbates.', ['θₐ/θ*=√9=3, so θ*=1/4 and θₐ=3/4.', 'If a slow step uses one A*, at low pressure the forward rate scales with the square root of Pₐ₂.']]
    ],
    checks: 'Identify which step controls the rate before substituting adsorption expressions. Rate constants may be quoted per catalyst mass, surface area or site.'
  },
  fixedbed: {
    prerequisites: [['stoich','Track gas composition and partial pressure as conversion changes.'],['surface','Obtain the intrinsic catalyst rate law.'],['catalysis','Convert an intrinsic rate to an observed pellet rate when needed.']],
    methods: [
      ['Use catalyst mass as the design coordinate', 'For steady plug flow through a packed bed, dFₐ/dW=r′ₐ and W=Fₐ₀∫dX/(−r′ₐ). The prime indicates rate per mass of catalyst. If a bulk-bed volume is needed, use Vbed=W/ρbulk where ρbulk is catalyst mass per bed volume including interparticle voids.'],
      ['Couple conversion and pressure drop when both change', 'Compute partial pressures yᵢ(X)P(W) from the mole table. If pressure changes significantly, solve the material balance alongside the given pressure-drop relation, often based on the Ergun equation. If temperature also varies, add the energy balance before choosing k(T) and the ideal-gas density.'],
      ['Separate the rate model from the bed inventory', 'Include any given effectiveness factor or activity once, on the same basis as the intrinsic rate. Space velocity based on volume and weight hourly space velocity based on catalyst mass use different denominators. Convert all feed rates and masses to the basis used by k before substituting.']
    ],
    examples: [
      ['Size from a differential rate on a catalyst-mass basis', 'Pure A flows at 10 mol/min, Cₐ₀=2 mol/L, and −r′ₐ=k′Cₐ with k′=0.5 L/(kg·min). Find W for X=0.50 at constant volumetric flow.', ['v=10/2=5 L/min. The design equation reduces to dX/dW=(k′/v)(1−X).', 'W=(v/k′)ln[1/(1−X)]=10 ln 2=6.93 kg.']],
      ['Convert catalyst mass to bed size', 'A reactor needs 100 kg catalyst, and the packed bulk density is 500 kg/m³.', ['Vbed=100/500=0.20 m³.', 'A bulk density already includes the void fraction, so no further void correction is needed.']]
    ],
    checks: 'Using a reaction rate per kilogram of catalyst in a reactor-volume balance without multiplying by catalyst loading is a basis error.'
  },
  catalysis: {
    prerequisites: [['surface','Identify the intrinsic surface kinetics before adding transport limitations.'],['diffusion','Review diffusion flux, concentration gradients and diffusivity.']],
    methods: [
      ['Identify the concentration in the rate expression', 'External film transfer sets the difference between bulk concentration Cᵦ and pellet-surface concentration Cₛ. Internal diffusion sets concentration gradients between the surface and pore interior. Internal effectiveness η compares the integrated reaction rate with the rate if the whole pellet were at Cₛ. An overall factor on Cᵦ also accounts for the external film.'],
      ['Choose the shape and characteristic length', 'For a first-order isothermal pellet, ϕ=L√(kᵥ/Dₑ) for a slab with half-thickness L, or ϕ=R√(kᵥ/Dₑ) for a sphere of radius R. Slab η=tanh(ϕ)/ϕ. For the sphere, η=3[ϕ coth(ϕ)−1]/ϕ² with that radius convention. Small ϕ gives η≈1. Large ϕ makes smaller particles more effective, all else equal.'],
      ['Write the film and pellet rates on one basis', 'For a first-order pellet, kfAext(Cᵦ−Cₛ)=η kᵥVpellet Cₛ. Thus Cₛ/Cᵦ=kfAext/(kfAext+η kᵥVpellet). Dividing a measured rate by intrinsic kinetics at the bulk concentration gives the overall effectiveness, not necessarily the internal η. Strong internal diffusion can reduce the apparent activation energy toward roughly half the intrinsic value if diffusivity varies weakly with temperature.']
    ],
    examples: [
      ['Compute slab effectiveness', 'A slab has half-thickness 0.002 m, kᵥ=1 s⁻¹ and Dₑ=10⁻⁶ m²/s.', ['ϕ=0.002√(1/10⁻⁶)=2.', 'η=tanh(2)/2≈0.482. At a fixed surface concentration the observed rate is about 48.2% of the rate with no pore concentration gradients.']],
      ['Combine film and internal effects', 'On one pellet basis, kfAext=3 and ηkᵥVpellet=1 in matching conductance units. Internal η is 0.50.', ['The surface-to-bulk concentration ratio is 3/(3+1)=0.75.', 'The overall effectiveness on a bulk-concentration basis is 0.50×0.75=0.375.']]
    ],
    checks: 'Check whether the question defines ϕ using radius, half-thickness or volume-to-area length. Use the effectiveness formula tied to that definition.'
  },
  deactivate: {
    prerequisites: [['kinetics','Write the fresh-catalyst rate law on a molar basis.'],['batch','Distinguish batch duration and reactor residence time.'],['surface','Identify which sites or surface conditions govern the intrinsic rate.']],
    methods: [
      ['Recognize the physical mechanism', 'Coking forms carbonaceous deposits, poisoning binds a contaminant strongly on active sites, and sintering reduces surface area or disperses active material less effectively at elevated temperature. Those mechanisms can give different activity laws. Use the activity equation specified in the problem.'],
      ['Separate the activity law from the reactant balance', 'When the model is separable, r(t)=a(t)rfresh at the same conditions. For first-order activity decay, a=exp(−kdt) from fresh catalyst. For −da/dt=kd aᵐ and a(0)=1, a^(1−m)=1+(m−1)kdt for m≠1 while the law remains valid. If the fresh rate is per catalyst mass, multiply by W before converting to a volumetric reaction rate.'],
      ['Integrate the history of activity when a batch ages during reaction', 'For a constant-volume, first-order batch write d ln Cₐ/dt=−(k′W/V)a(t). With exponential decay, ln(Cₐ₀/Cₐ)=(k′W/(Vkd))[1−exp(−kdt)]. At a specified calendar time in a quasi-steady flow reactor, use the activity at that catalyst age unless the problem asks you to track changing activity along the bed.']
    ],
    examples: [
      ['Batch conversion with loss of activity', 'A 10 L batch uses 0.1 kg catalyst, k′=1 L/(kg·h), and kd=0.01 h⁻¹. Find X after 24 h.', ['k′W/(Vkd)=1, so ln(Cₐ₀/Cₐ)=1−exp(−0.24)=0.2134.', 'X=1−exp(−0.2134)≈0.192.']],
      ['Second-order activity decay', 'Fresh catalyst has −da/dt=0.20a² per hour. Find the time to reach a=0.50.', ['Integrating gives 1/a−1=0.20t.', 'At a=0.50 the left side is 1, so t=5 h. At unchanged conditions a separable rate is then half its fresh value.']]
    ],
    checks: 'Using the final activity throughout the batch underestimates reaction progress for a monotonically declining activity. Integrate activity over time.'
  },
  shrink: {
    prerequisites: [['diffusion','Write a diffusion driving force and identify a transport resistance.'],['stoich','Convert the gas stoichiometry to solid consumption.']],
    methods: [
      ['Translate the unreacted-core radius into solid conversion', 'In a spherical particle of original solid radius R with uniform core density, X=1−(r꜀/R)³. In the constant-outer-radius model a product or ash layer remains around the shrinking unreacted core. A shrinking particle with no ash has a moving outer surface and may use a different expression.'],
      ['Match the conversion function to the rate-limiting resistance', 'With constant outer radius and constant bulk conditions, t/τ=X for external gas film control, 1−(1−X)^(1/3) for reaction at the interface, and 1−3(1−X)^(2/3)+2(1−X) for diffusion through the product layer. Here τ is the complete conversion time for the control model. If several resistances matter, use their separate time contributions under the same assumptions.'],
      ['Predict particle-size scaling', 'At fixed surface rate constant and driving force, the reaction-controlled complete time scales with R. Ash-layer diffusion control scales with R² at fixed effective diffusivity. For external film control, τ scales with R/kf, so examine how the supplied film correlation makes kf depend on particle size before assuming a power.']
    ],
    examples: [
      ['Read conversion from a sectioned particle', 'The remaining unreacted-core radius is half the original radius.', ['The unreacted volume fraction is (1/2)³=1/8.', 'The solid conversion is 1−1/8=0.875, or 87.5%.']],
      ['Compare model times at the same solid conversion', 'For X=0.657 find t/τ for interface reaction and for ash diffusion.', ['The unreacted fraction is 0.343=0.7³, so the interface-reaction result is 1−0.7=0.30.', 'The diffusion result is 1−3(0.7²)+2(0.7³)=0.216. Each result is normalized by the complete time of its own model.']]
    ],
    checks: 'The formulas above apply to spherical particles with a fixed outer radius. Check the geometry and whether the question says the product layer stays in place.'
  },
  gastransport: {
    prerequisites: [['th-eos','Use the ideal-gas number density and absolute temperature.'],['diffusion','Separate molecular transport from bulk convection.']],
    methods: [
      ['Relate molecular speed and mean free path to T and P', 'For one dilute gas of fixed molecular mass, typical molecular speed is proportional to √T. In the hard-sphere model the mean free path is inversely proportional to number density. For an ideal gas λ∝T/P. Keep the temperature and pressure assumptions explicit when taking ratios.'],
      ['Distinguish a molecular diffusivity from a dynamic property', 'The scale of a molecular diffusivity is speed times mean free path, giving T^(3/2)/P under the hard-sphere approximation. Dynamic viscosity is proportional to ρλspeed. Thermal conductivity scales as ρcvλspeed if the specific heat is approximately constant. Since ρ∝P/T, both dynamic properties scale approximately as √T and are nearly pressure-independent in that approximation.'],
      ['Use pore size to decide whether bulk-gas scaling applies', 'If the mean free path is large relative to a pore diameter, molecule-wall collisions dominate. The Knudsen diffusivity then scales as pore radius times √(T/M). Effective pellet diffusivity can also include porosity and tortuosity. Use the gas model and geometry specified in the question.']
    ],
    examples: [
      ['Compare two pressures at fixed temperature', 'Pressure doubles for a dilute hard-sphere gas at fixed temperature.', ['Number density doubles, so the mean free path and molecular diffusivity each halve.', 'Density times mean free path stays constant, so this model predicts nearly unchanged dynamic viscosity.']],
      ['Compare two temperatures at fixed pressure', 'Temperature rises from 300 to 600 K at fixed pressure for the same dilute gas.', ['Molecular speed rises by √2 and mean free path doubles.', 'The diffusivity ratio is 2√2, while the approximate thermal conductivity ratio is √2.']]
    ],
    checks: 'Temperature powers here describe a simple dilute hard-sphere model. Real gas transport correlations may use other exponents or include collision integrals.'
  }
};
