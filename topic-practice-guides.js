// Each entry pairs a solving method with a complementary worked question.
const topicPracticeGuides = {
  math: {
    'math-matrix': [
      'Choose the operation that answers the question. For invertibility, find pivots or a determinant. For an inverse, reduce [A | I] to [I | A⁻¹]. When a determinant depends on a parameter, factor it and test each root separately for rank. Row additions preserve the determinant, while swaps and scaling change it.',
      'For A=[[2,1],[4,a]], find when A is singular and find A⁻¹ at a=3.',
      ['det A=2a−4, so A is singular only at a=2.', 'At a=3 the determinant is 2. Swap the diagonal and negate the off-diagonal entries to get A⁻¹=½[[3,−1],[−4,2]].']
    ],
    'math-linear': [
      'Reduce the augmented matrix and compare the rank of A with the rank of [A | b]. A contradiction row means no solution. Equal ranks give a solution. Compare that common rank with the number of unknowns to count the free variables. For a parameter-dependent pivot, handle the zero case before dividing.',
      'Classify x+y=2 and 2x+ay=b when a=2.',
      ['Subtract twice the first equation to get 0=b−4.', 'If b≠4 the system is inconsistent. If b=4, choose y freely and set x=2−y.']
    ],
    'math-eigen': [
      'After finding the characteristic roots, compare the dimension of each eigenspace with its multiplicity. Distinct eigenvalues guarantee independent eigenvectors. For repeated roots, diagonalization requires enough independent eigenvectors. Use an eigenspace or the characteristic equation to simplify matrix powers.',
      'Can A=[[3,1],[0,3]] be diagonalized?',
      ['Triangular A has the repeated eigenvalue 3. A−3I has first row [0,1] and second row [0,0].', 'An eigenvector must have second component zero. The eigenspace has dimension one, so A is not diagonalizable.']
    ],
    'math-calculus': [
      'For one-sided limits, evaluate the two branches independently. For a quotient of small terms, expand numerator and denominator to their first nonzero terms. To apply the mean-value theorem, first check continuity on the closed interval and differentiability in its interior. A corner may satisfy continuity while failing the derivative test.',
      'Find limₓ→₀ (eˣ−1−x)/(1−cos x).',
      ['The numerator is x²/2+O(x³). The denominator is x²/2+O(x⁴).', 'Divide by x² and take the limit to obtain 1.']
    ],
    'math-integrals': [
      'Sketch the domain before deciding the integration order. Use symmetry on an integrable domain, and split improper integrals at every singularity. In polar coordinates include the Jacobian r. When a curve is traced more than once, count the enclosed region only once.',
      'Does ∫₀¹ x⁻³⁄⁴ dx converge? Find its value.',
      ['Integrate from ε>0 to 1 to get 4(1−ε¹⁄⁴).', 'As ε approaches zero the second term vanishes. The integral converges to 4.']
    ],
    'math-opt': [
      'Differentiate with respect to one variable while holding the others fixed for a partial derivative. For a path, add the chain-rule contributions. For an optimization, find interior stationary points, then inspect boundaries and corners. A zero Hessian determinant calls for another test.',
      'Find the closest point on x+y=4 to the origin.',
      ['With f=x²+y² and g=x+y−4, stationarity gives 2x=λ=2y.', 'The constraint gives x=y=2. Alternatively, substituting y=4−x produces a convex quadratic with the same minimum.']
    ],
    'math-vector': [
      'A gradient gives directional derivatives after dotting with a unit direction. A flux through a closed surface calls for the divergence theorem if the field is smooth throughout the volume. Circulation can use Stokes or Green after aligning the boundary and normal orientations. For an open surface, include an added cap only if you also subtract its flux.',
      'Find outward flux of F=(2x,y,−z) across a sphere of radius 2.',
      ['∇·F=2+1−1=2 everywhere. The sphere is closed.', 'The flux is 2 times its volume, giving 2×(32π/3)=64π/3.']
    ],
    'math-odes': [
      'Classify the equation first. For a first-order linear equation use an integrating factor. For a separable equation retain any equilibrium solutions lost by division. For a higher-order forced equation solve the homogeneous characteristic polynomial and adjust a particular trial when it overlaps a homogeneous mode.',
      'Solve y′+2y=4 with y(0)=1.',
      ['The integrating factor is e²ˣ. Equivalently, y=2+Ce⁻²ˣ combines a constant particular solution and the homogeneous part.', 'At x=0, C=−1. Hence y=2−e⁻²ˣ.']
    ],
    'math-laplace': [
      'Write initial-value terms when transforming derivatives. Rearrange for Y(s), complete squares for complex poles, and split rational functions before inverting. Repeated poles give powers of time, while a factor e⁻ᵃˢ delays the corresponding time-domain function by a.',
      'Find the inverse Laplace transform of 6/(s+2)³.',
      ['The transform of t² is 2/s³. Shifting s to s+2 multiplies the object by e⁻²ᵗ.', 'Multiply the pair by 3 to obtain 3t²e⁻²ᵗ.']
    ],
    'math-pde': [
      'Use the boundary conditions to select spatial modes. For fixed zero ends in a heat equation, sin(nπx/L) modes decay at rates α(nπ/L)². For a wave equation, initial displacement and velocity set the coefficients of the cosine and sine terms for each mode. For steady Laplace problems use the boundary values in place of initial conditions.',
      'For uₜ=2uₓₓ on 0<x<1 with zero end values and initial profile 3 sin(2πx), find u.',
      ['The initial profile contains only n=2. Its second spatial derivative is −(2π)² times itself.', 'The amplitude is 3 exp(−8π²t). Multiply by sin(2πx) to obtain u.']
    ],
    'math-complex': [
      'Use rectangular coordinates for sums and the polar form for products, powers and roots. Use both signs to locate the argument quadrant before applying arctan. Roots are equally spaced on a circle and you should include every branch once.',
      'Find the two square roots of −9i.',
      ['The modulus of a square root is 3. An argument of −9i is −π/2.', 'Divide −π/2 and 3π/2 by two to get arguments −π/4 and 3π/4. The roots are ±3(1−i)/√2.']
    ],
    'math-prob': [
      'Define the sample space at the stage the question conditions on. Use total probability when an observation may come from several groups, then apply Bayes if you must infer the source. For repeated independent trials use a product, while sampling without replacement changes the counts on each draw.',
      'Machine A makes 60% of items with 2% defective. B makes the rest with 5% defective. Given a defect, find P(B).',
      ['P(defect)=0.6(0.02)+0.4(0.05)=0.032.', 'The joint probability of B and a defect is 0.020. The conditional probability is 0.020/0.032=0.625.']
    ],
    'math-stats': [
      'Find E[X] and E[X²] on a normalized distribution before taking Var(X)=E[X²]−E[X]². A shift affects the mean while multiplication by a scales variance by a². Use σ/√n for the standard deviation of a mean of n independent observations with common variance.',
      'Independent readings have mean 10 and variance 16. Find mean and variance of their average over 4 readings.',
      ['Linearity gives mean 10. Independent variances add to 4(16)=64 for the sum.', 'Dividing the sum by 4 divides variance by 16, giving variance 4 and standard deviation 2.']
    ],
    'math-reg': [
      'Determine whether the intercept is fixed or fitted. With an intercept, center both variables and use m=Σ(x−x̄)(y−ȳ)/Σ(x−x̄)², then b=ȳ−mx̄. For a fit through the origin use m=Σxy/Σx². Check the residual condition implied by the chosen model.',
      'Fit y=a+bx through the observations (0,1), (1,3), (2,4).',
      ['x̄=1 and ȳ=8/3. The centered cross-product sum is 3 and the squared x-deviation sum is 2.', 'b=1.5 and a=8/3−1.5=7/6. The fitted line passes through the data centroid.']
    ],
    'math-pca': [
      'Center each feature before calculating covariance. If the question specifies standardized features, use their correlation matrix. Eigenvectors are directions, while normalized eigenvalues give fractions of variance explained. Project centered observations onto the chosen directions to obtain scores.',
      'A 2×2 covariance matrix is [[5,0],[0,2]]. What variance fraction does the first component explain?',
      ['The eigenvalues are 5 and 2. The leading component lies along the first feature.', 'Total variance is the trace 7. The first component explains 5/7, about 71.4%.']
    ],
    'math-roots': [
      'Select the algorithm from the information given. For bisection, preserve opposite signs at the endpoints. Newton uses the derivative and can fail near a horizontal tangent. A secant step uses two function values. For linear systems, track row swaps and inspect the residual instead of trusting a small step alone.',
      'Take one Newton step for √10 by solving x²−10=0 from x₀=3.',
      ['f(3)=−1 and f′(3)=6.', 'x₁=3−(−1/6)=19/6≈3.1667.']
    ],
    'math-quadrature': [
      'Check equal spacing and the number of intervals. Composite trapezoids use half-weight end ordinates with factor h. Simpson’s one-third rule needs an even number of equal intervals and uses endpoint weights 1 with alternating interior weights 4 and 2. An odd last interval needs the method specified separately.',
      'Approximate ∫₀² x² dx with ordinates at 0, 1 and 2 using both rules.',
      ['The ordinates are 0,1,4 and h=1. Trapezoids give 1(0/2+1+4/2)=3.', 'Simpson gives (0+4·1+4)/3=8/3, which is exact for this quadratic.']
    ],
    'math-numeric-de': [
      'Keep the slope evaluations on the correct time levels. Euler uses the current slope. Heun predicts with Euler and averages the current and predicted slopes. Multistep methods use past computed points and need initialization. For PDE grids write the boundary values before applying the interior update and check stability.',
      'Use one step of Euler and Heun on y′=y, y(0)=1, with h=0.2.',
      ['Euler predicts y(0.2)=1+0.2(1)=1.2.', 'Heun averages slopes 1 and 1.2, so y(0.2)≈1+0.2(1.1)=1.22.']
    ]
  },
  process: {
    'pc-basis': [
      'Choose a basis that matches the given composition, such as 100 kg for mass percent or 100 mol for mole percent. Convert each constituent separately and normalize only after summing. Before using gas fractions, decide whether water is included in the denominator.',
      'A wet gas contains 12 mol% water and 22 mol% CO₂. Find the CO₂ content on a dry basis.',
      ['On a 100 mol wet basis, 22 mol is CO₂ and 88 mol remains after removing water.', 'The dry CO₂ fraction is 22/88=0.25, or 25 mol%.']
    ],
    'pc-balances': [
      'Draw a boundary with labelled streams and write a balance for each relevant component. Use one species present in known amounts on both sides to find an unknown flow. A total balance is dependent on the full set of component balances, so count independent equations before solving.',
      'Mix 40 kg/h of 10 wt% salt solution with 25 wt% solution to obtain 15 wt%. Find the second flow.',
      ['If it is F, the salt balance is 4+0.25F=0.15(40+F).', 'Thus 0.10F=2 and F=20 kg/h. The product contains 9 kg/h salt in 60 kg/h.']
    ],
    'pc-transient': [
      'Write accumulation as the time derivative of the inventory rather than the concentration alone. For a well-mixed tank, outlet concentration equals tank concentration. At changing volume use d(VC)/dt and the total volume balance. For constant volume and flow the dilution time scale is V/Q.',
      'Fresh water is flushed through a 100 L well-mixed tank at 5 L/min. How long until salt concentration halves?',
      ['At constant volume, dC/dt=−(5/100)C.', 'Set C/C₀=1/2=exp(−0.05t). The time is ln 2/0.05≈13.9 min.']
    ],
    'pc-multiphase': [
      'Identify which species stay in each phase and what the solubility or saturation statement applies to. In crystallization, separate the solvent inventory from the solute in mother liquor. Hydrated crystals remove both solute and water, so write both balances when a hydrate forms.',
      'A solution contains 40 kg solute and 60 kg water. After cooling, solubility is 20 kg solute per 100 kg water. Crystals are anhydrous and no water is lost.',
      ['The 60 kg water holds 0.20(60)=12 kg dissolved solute at equilibrium.', 'Crystals therefore contain 40−12=28 kg solute.']
    ],
    'pc-reaction': [
      'Define A conversion as A consumed over A fed. Product yield may be referred to A fed, A consumed or the theoretical stoichiometric amount. Use a separate extent for each independent reaction and check each species for a nonnegative outlet inventory.',
      'For A+B→2P, feed 10 mol A and 6 mol B. If 4 mol B reacts, find A conversion and P production.',
      ['The extent is 4 mol because one B is used per reaction event. It consumes 4 mol A.', 'A conversion is 4/10=0.40 and P production is 2(4)=8 mol.']
    ],
    'pc-combustion': [
      'Balance C to CO₂ or CO, H to H₂O and finally O. Convert oxygen to air using the stated composition. Percent excess air uses theoretical air for complete combustion as its denominator. Compute dry flue composition after removing water and keeping oxygen and nitrogen.',
      'Burn 1 mol methane with 25% excess air. Air has 21 mol% O₂. Find dry flue O₂.',
      ['Stoichiometry needs 2 mol O₂. Feed 2.5 mol O₂ and 2.5(79/21)≈9.405 mol N₂.', 'Dry gas is 1 CO₂, 0.5 O₂ and 9.405 N₂ mol. Dry O₂ is about 0.5/10.905=4.59 mol%.']
    ],
    'pc-energy': [
      'Choose an enthalpy reference and state how heat and shaft work are signed. With reactions, either use stream enthalpies including heats of formation or use sensible and phase changes plus an explicit heat of reaction. Combining both methods in the same balance double-counts reaction energy.',
      'A 2 kg/s liquid stream is heated by 30 K. Its heat capacity is 4 kJ/(kg·K). Find required heat with negligible losses.',
      ['There is no shaft work or phase change. The specific enthalpy rise is 4(30)=120 kJ/kg.', 'Multiply by the mass rate to get 240 kJ/s, or 240 kW.']
    ],
    'pc-recycle': [
      'Use the whole plant boundary first so internal recycle cancels. Then use local mixer, splitter and reactor boundaries for stream compositions. A splitter gives identical outlet compositions; a separator may not. An inert purge balance can fix purge flow without solving every recycle component.',
      'Fresh feed brings in 3 mol/h of inert. The only inert outlet is a purge with 15 mol% inert. Find the purge rate.',
      ['At steady state the purge must remove 3 mol/h of inert.', 'Purge flow is 3/0.15=20 mol/h. Any inert in recycle remains internal to the plant boundary.']
    ],
    'pc-dof': [
      'List unknown stream quantities, count only independent balances and add specifications for splits, equilibrium or reaction extent. A mole-fraction list includes a summation constraint. Use the Gibbs phase rule for equilibrium intensive variables, not for the total stream-flow degrees of freedom.',
      'For a nonreacting binary mixture at vapour–liquid equilibrium at fixed pressure, how many intensive freedoms remain?',
      ['The Gibbs phase rule gives F=C−P+2=2−2+2=2.', 'Fixing pressure removes one freedom, leaving one. Specifying temperature generally fixes the two equilibrium phase compositions.']
    ]
  },
  thermo: {
    'th-first': [
      'Identify whether mass crosses the boundary, then define the sign convention. For a closed system with work by the system positive, ΔU=Q−W when kinetic and potential changes are negligible. For boundary work integrate external pressure against volume change. A reversible isothermal ideal gas has ΔU=0 even when Q and W are nonzero.',
      'A closed gas receives 12 kJ of heat and performs 5 kJ of work. Find ΔU.',
      ['Take heat into the gas and work by the gas as positive.', 'ΔU=12−5=+7 kJ.']
    ],
    'th-flow': [
      'Write a steady-flow energy balance with inlet and outlet enthalpies, shaft work, heat and any important kinetic or potential terms. For an adiabatic turbine, a drop in enthalpy supplies work. For a throttle with no meaningful heat, work or velocity change, use equal enthalpies. A nozzle primarily exchanges enthalpy for kinetic energy.',
      'An adiabatic turbine carries 4 kg/s. Enthalpy falls from 700 to 550 kJ/kg. Neglect velocity and elevation changes.',
      ['Work per kilogram is h₁−h₂=150 kJ/kg.', 'The output power is 4×150=600 kW.']
    ],
    'th-entropy': [
      'Find the entropy change from the end states using a reversible calculation path. For an ideal gas at constant heat capacities, use cₚ ln(T₂/T₁)−R ln(P₂/P₁). Then use the actual heat transfer at each boundary to get entropy generation. A positive generation signals irreversibility.',
      'One mole of ideal gas doubles its volume in an isothermal free expansion. Find the gas entropy change and entropy generation.',
      ['Use a reversible path between the same states: ΔS=R ln 2≈5.76 J/K.', 'The rigid insulated container exchanges no entropy by heat, so Sgen=ΔS=5.76 J/K.']
    ],
    'th-potentials': [
      'Choose the property with natural variables matching the constraints. For a simple compressible system dG=−S dT+V dP+Σμᵢdnᵢ. Differentiate at fixed variables to read a partial molar property or obtain a Maxwell relation by equating mixed derivatives. At constant T and P chemical equilibrium minimizes G on the feasible composition space.',
      'At fixed temperature, estimate the molar Gibbs-energy increase of an incompressible liquid of molar volume 18 cm³/mol when pressure rises by 10 MPa.',
      ['At fixed T, dg=v dP. Convert 18 cm³/mol to 18×10⁻⁶ m³/mol.', 'Δg≈vΔP=18×10⁻⁶×10⁷=180 J/mol.']
    ],
    'th-eos': [
      'Use absolute pressure and temperature. If an equation of state gives multiple volume roots below the critical temperature, identify liquid and vapour roots based on phase and stability. Compressibility Z compares molar volume with RT/P and can check when ideal gas is an acceptable approximation.',
      'At 300 K and 2 MPa a gas has Z=0.80. Find its molar volume.',
      ['Use v=ZRT/P and P=2×10⁶ Pa.', 'v=0.80(8.314)(300)/(2×10⁶)≈9.98×10⁻⁴ m³/mol, or 0.998 L/mol.']
    ],
    'th-residual': [
      'A residual property compares real and ideal gas at the same T and P. In a pure gas, f=φP and ln φ is the pressure integral of (Z−1)/P at fixed T with φ→1 at low pressure. In a throttle hold enthalpy fixed and use the sign of the Joule–Thomson coefficient to predict the temperature change.',
      'A pure gas has φ=0.85 at 20 bar. Find f and the residual molar Gibbs energy at 300 K.',
      ['f=φP=17 bar. The residual Gibbs energy is RT ln φ.', '8.314(300) ln(0.85)≈−405 J/mol. Use the dimensionless coefficient inside the logarithm.']
    ],
    'th-mixture': [
      'Find partial molar properties by differentiating the total property at fixed T, P and other species amounts. Check the weighted identity M=ΣxᵢM̄ᵢ. An excess property compares the real solution with the ideal solution at the same composition, while residual properties use an ideal gas reference.',
      'A binary liquid has x₁=0.30 and partial molar volumes 20 and 50 cm³/mol. Find its molar volume.',
      ['Use the actual partial molar volumes at the stated composition.', 'v=0.30(20)+0.70(50)=41 cm³/mol.']
    ],
    'th-vle': [
      'At a bubble point the liquid composition is known and the first vapour must normalize. At a dew point the vapour composition is known and the first liquid must normalize. For ideal Raoult behavior at fixed T, use Pbubble=ΣxᵢPᵢsat and 1/Pdew=Σyᵢ/Pᵢsat. In nonideal work, use the fugacity or activity model specified.',
      'An ideal binary has x₁=0.40, P₁sat=80 kPa and P₂sat=30 kPa. Find the bubble pressure and first vapour composition.',
      ['Pbubble=0.40(80)+0.60(30)=50 kPa.', 'The component 1 partial pressure is 32 kPa, so y₁=32/50=0.64.']
    ],
    'th-reacteq': [
      'Write ΔG=ΔG°+RT ln Q and use dimensionless activities referenced to the standard state. At equilibrium Q=K. Use extents to express all activities on the same basis. For a temperature change, use van’t Hoff with the correct enthalpy sign and temperature range.',
      'At a fixed temperature, a reacting mixture has Q=0.2 and K=0.8. Which direction is thermodynamically favoured?',
      ['For the written reaction ΔG=RT ln(Q/K)=RT ln(0.25), which is negative.', 'The forward reaction is favoured until the reaction quotient reaches its equilibrium value, subject to feasibility.']
    ]
  },
  fluids: {
    rheology: [
      'Use the constitutive curve to connect stress and shear rate. For a power-law fluid τ=Kγ̇ⁿ, so apparent viscosity is Kγ̇^(n−1). For a Bingham plastic first compare the available stress with the yield stress. A pipe’s stress rises linearly from zero at its centre to the wall value, so the core can remain unyielded.',
      'A power-law fluid has K=2 Pa·sⁿ and n=0.5. Find stress and apparent viscosity at γ̇=4 s⁻¹.',
      ['Stress is 2×4^0.5=4 Pa.', 'Apparent viscosity is τ/γ̇=1 Pa·s. It falls with increasing shear rate because n<1.']
    ],
    statics: [
      'Trace pressure through each connected static fluid. Moving down adds ρgΔz and moving up subtracts it. Across a curved interface add the pressure jump on the higher-pressure side. For a buoyancy problem use displaced fluid volume and identify whether the object floats or is fully submerged.',
      'An open water column has 0.20 m of oil of density 800 kg/m³ above it. Find gauge pressure 0.30 m below the oil–water interface.',
      ['Start at zero gauge pressure at the free surface. Add both hydrostatic contributions.', 'p=9.81[800(0.20)+1000(0.30)]≈4.51 kPa.']
    ],
    kinematics: [
      'Calculate local acceleration from explicit time change and convective acceleration from spatial gradients along the flow. For incompressible flow check ∇·u=0. A streamline follows the instantaneous velocity field; in steady flow it coincides with a particle trajectory through the same point.',
      'For steady u=(2x,−2y), is the field incompressible, and what is acceleration at (1,1)?',
      ['Divergence is 2−2=0. The local time derivative is zero.', 'Convective acceleration is (4x,4y), so it is (4,4) at (1,1) in consistent units.']
    ],
    momentum: [
      'Choose a control volume and draw pressure forces and support forces in a fixed coordinate system. Apply the momentum-flux change component by component. For a jet use the velocity relative to the intercepting surface where motion changes the mass striking it. Reverse the force sign when reporting force on the hardware.',
      'A steady water jet delivers 3 kg/s at 12 m/s horizontally to a fixed plate that deflects it sideways. Find the horizontal force on the plate.',
      ['The incoming horizontal momentum flux is 36 N. The outgoing horizontal component is zero.', 'The plate exerts −36 N on the water, so the water pushes the plate forward with 36 N.']
    ],
    dimensional: [
      'Count variables and independent base dimensions to find the number of dimensionless groups. Repeating variables must span those dimensions without forming a dimensionless group by themselves. For model testing, match the groups governing the physics and scale measured forces or flow rates consistently.',
      'A 1:4 scale water model must match prototype Froude number. What is its velocity ratio?',
      ['With the same g, Froude similarity requires vmodel/vprototype=√(Lmodel/Lprototype).', 'The velocity ratio is √(1/4)=1/2. This is different from the Reynolds-match speed with the same fluid.']
    ],
    bernoulli: [
      'Write mechanical energy between clearly chosen points using pressure, kinetic and elevation heads. Add pump head and subtract losses for a real pipe. On two large open tanks, free-surface pressure heads cancel and free-surface velocities are often negligible. Use the pressure convention consistently at both ends.',
      'A pump transfers water between open tanks with a 12 m surface elevation difference and 3 m head loss. Find pump head.',
      ['Both surfaces are at atmospheric pressure. Take free-surface velocities as negligible.', 'The pump must supply 12+3=15 m of water head.']
    ],
    pipe: [
      'For fully developed Newtonian laminar flow use the parabolic profile: v(r)=2v̄[1−(r/R)²]. The Darcy factor is 64/Re and the Fanning factor is one-quarter of it. For fixed flow, pressure drop scales with μL/D⁴, while at fixed pressure drop the flow scales with D⁴.',
      'At the same pressure drop, viscosity and length, a laminar tube diameter rises by 25%. Find the new flow ratio.',
      ['Hagen–Poiseuille gives Q∝D⁴ for these fixed conditions.', 'Qnew/Qold=1.25⁴≈2.44. Check that the new flow still lies in the laminar regime.']
    ],
    meters: [
      'Use a pressure or head difference on a common fluid basis before applying the meter relation. For an incompressible orifice or Venturi, include the velocity-of-approach correction and discharge coefficient. A Pitot measurement instead compares local stagnation and static pressures to infer a point velocity.',
      'A Pitot tube in water reads stagnation pressure 8 kPa greater than static. Find local speed.',
      ['Set Δp=ρv²/2, with ρ=1000 kg/m³ and Δp=8000 Pa.', 'v=√(2·8000/1000)=4 m/s.']
    ],
    piping: [
      'For series pipes use the same through-flow and add losses. Parallel branches share the same end-node head difference; use their individual flow–loss equations and then add branch flows. Minor-loss coefficients use the local velocity tied to that fitting or area.',
      'Two parallel laminar branches obey h=3Q₁ and h=6Q₂. The total flow is 9 units. Find the split.',
      ['Equal head drop gives 3Q₁=6Q₂, so Q₁=2Q₂.', 'From Q₁+Q₂=9, the flows are 6 and 3.']
    ],
    draining: [
      'Combine the outlet speed or nozzle relation with dV/dt. For a tank of changing cross-section, substitute dV=A(h)dh before integrating. If inlet flow is present, subtract the outflow from the inflow and check for a steady liquid level.',
      'A cylindrical tank drains by a small bottom orifice with constant discharge coefficient. What fraction of total drain time is spent going from depth h₀/4 to empty?',
      ['With A constant, the drain-time integral is proportional to ∫dh/√h, or √h.', 'The last interval takes √(h₀/4)/√h₀=1/2 of the total time.']
    ],
    pumps: [
      'Find the operating point by equating the pump curve to static head plus losses at the same flow. In series add heads at a common flow; in parallel add flows at a common head. Use absolute suction head when estimating available NPSH, subtracting the vapour-pressure head.',
      'Pump curve H=30−2Q² meets system head H=6+Q² in consistent units. Find Q and H.',
      ['Set 30−2Q²=6+Q², so Q²=8 and Q≈2.83.', 'Substitute into the system curve to get H=14.']
    ],
    turbulent: [
      'Compute Reynolds number and relative roughness before choosing f. Use the appropriate rough-wall correlation or smooth-wall approximation. With Darcy f, head loss is f(L/D)v²/(2g). If f changes with Re, the pressure-loss scaling is not exactly quadratic.',
      'For a smooth pipe using f∝Re⁻¹⁄⁴, how does head loss change when speed doubles at fixed geometry and fluid properties?',
      ['Re doubles, giving fnew/fold=2⁻¹⁄⁴. The velocity-squared term rises by 4.', 'Head loss rises by 2^(7/4)≈3.36.']
    ],
    boundary: [
      'Use local Reynolds number Rex with distance measured from the leading edge. Distinguish momentum and displacement thickness from the conventional 99% thickness. Integrate local wall stress for total plate drag and check whether transition occurs along the plate.',
      'If a laminar flat-plate boundary layer has δ∝√x, what happens to δ and δ/x when x increases by a factor of 4?',
      ['The thickness grows by √4=2.', 'The relative thickness δ/x falls by a factor of 2 because the downstream length quadruples.']
    ],
    particles: [
      'Set drag equal to submerged particle weight at terminal velocity. Use projected area in CD and particle volume in the weight term. If the drag law depends on Reynolds number, check Re after computing the speed. Replace g by the appropriate radial acceleration for a centrifugal settling estimate.',
      'Water contains two spherical particles of the same density, diameters 20 μm and 30 μm. Both settle in the Stokes regime. Compare their terminal speeds.',
      ['All fluid and density terms cancel from the velocity ratio.', 'v₃₀/v₂₀=(30/20)²=2.25.']
    ],
    packed: [
      'Use superficial velocity Q/A in Ergun’s equation. At incipient fluidization, equate pressure drop to the apparent weight of particles per bed area at the same voidage. Above onset, bed expansion changes voidage while pressure drop remains near the bed-weight value for a freely fluidizing bed.',
      'A 1 m bed of particles has voidage 0.45, particle density 2500 kg/m³ and fluid density 1000 kg/m³. Estimate pressure drop at fluidization onset.',
      ['Effective solids weight per volume is (1−0.45)(2500−1000)g.', 'Multiply by bed depth to get ≈8.09 kPa.']
    ],
    agitation: [
      'Use Re=ρND²/μ to decide which power-number scaling applies. At constant Np, P∝N³D⁵. In the laminar regime where NpRe stays constant, P∝μN²D³. Keep geometry and fluid properties consistent before comparing apparatuses.',
      'At constant speed and density, a turbulent impeller diameter increases by 10%. What is the power ratio at unchanged power number?',
      ['Only D⁵ changes in the power equation.', 'Pnew/Pold=1.10⁵≈1.61.']
    ]
  },
  mo: {
    'mo-size': [
      'Identify the basis of the size distribution before averaging. A number mean and a mass-weighted mean generally differ. Convert a cumulative passing table into individual bin fractions by taking differences. For equal-density spheres use 1/Σ(wᵢ/dᵢ) for the surface-volume diameter from mass fractions.',
      'A spherical powder has equal masses at 100 μm and 300 μm, with the same particle density. Find the surface-volume mean.',
      ['Compute Σwᵢ/dᵢ=0.5/100+0.5/300=0.006667 μm⁻¹.', 'The reciprocal is 150 μm. The arithmetic mass-weighted diameter would be 200 μm.']
    ],
    'mo-crush': [
      'Use the size-reduction law named in the question. Kick uses a logarithm of the size ratio, Rittinger uses reciprocal sizes, and Bond uses reciprocal square roots on its stated size basis. Convert to common length units and multiply specific energy by mass throughput for shaft power under the stated efficiency.',
      'Under Kick’s law, reducing feed from 8 mm to 4 mm takes 6 kWh/t. Find energy to reduce 8 mm to 2 mm.',
      ['The reduction ratio changes from 2 to 4. ln 4 is twice ln 2.', 'The specific energy is 12 kWh/t on the same basis.']
    ],
    'mo-settle': [
      'Check whether settling is dilute enough for free settling. Under a stated hindered settling law vₕ=vₜεⁿ, ε is liquid volume fraction. Do the free-settling drag calculation first, then apply the correction using the exponent for that regime.',
      'Free settling speed is 4 mm/s. Estimate hindered speed at liquid fraction 0.80 for n=4.',
      ['The correction factor is (0.80)⁴=0.4096.', 'vₕ=4×0.4096≈1.64 mm/s.']
    ],
    'mo-separate': [
      'Separate grade efficiency from overall recovery. Grade efficiency applies to one bin. Multiply each bin’s feed mass fraction by its recovery and sum for overall collection. To find product grade, divide captured mass of that bin by total captured mass.',
      'Feed contains 30% fines and 70% coarse. A classifier collects 20% of fines and 90% of coarse. Find overall recovery and coarse fraction in the collected stream.',
      ['The collected mass fraction is 0.30(0.20)+0.70(0.90)=0.69.', 'Coarse accounts for 0.63 of feed mass, giving 0.63/0.69≈91.3% of the collected stream.']
    ],
    'mo-beds': [
      'Use the bed-weight condition together with the Ergun equation at the minimum-fluidization voidage. The viscous term scales linearly with superficial velocity and the inertial term quadratically. If a problem neglects inertia, verify afterward that the neglected term is small under the given conditions.',
      'Pressure drop at incipient fluidization is 6 kPa across 0.60 m. If the bed widens while depth and voidage stay the same, what is the onset pressure drop?',
      ['Both particle weight and pressure force scale with cross-sectional area.', 'The pressure drop remains 6 kPa. Total volumetric flow at the same superficial speed increases with area.']
    ],
    'mo-thicken': [
      'Use the surface overflow criterion for an ideal dilute clarifier. Use a solids-flux limit for a thickener when concentrated suspensions settle more slowly. Draw feed, overflow and underflow balances and check whether solids in the overflow are negligible before solving for underflow concentration.',
      'A clarifier handles 9 m³/h. The slowest particle to capture settles at 0.25 mm/s. Estimate minimum surface area.',
      ['Convert the target speed to 0.90 m/h.', 'Set Q/A≤0.90 m/h, giving A≥9/0.90=10 m².']
    ],
    'mo-filter': [
      'At fixed pressure, write t/V=aV+b for constant cake properties. The intercept represents the medium and the slope the cake. Differentiate t=aV²+bV to obtain the instantaneous rate. At constant flow, replace V with Qt to analyse pressure rise.',
      'A constant-pressure run follows t=4V²+2V with t in seconds and V in litres. Find instantaneous filtration rate at V=2 L.',
      ['dt/dV=8V+2=18 s/L at V=2 L.', 'Instantaneous flow is 1/18≈0.0556 L/s. The average V/t is different.']
    ],
    'mo-mix': [
      'Decide whether the question asks for power, power per volume, tip speed or mixing time. These scale by different rules. For turbulent geometrically similar tanks at constant power per volume, use tank volume proportional to impeller diameter cubed and keep Np constant.',
      'A geometrically similar turbulent mixer doubles in linear size at constant power per volume. Find its speed ratio.',
      ['P/V scales as N³D⁵/D³=N³D².', 'Nnew/Nold=2⁻²⁄³≈0.630.']
    ],
    'mo-convey': [
      'Match equipment to the route and solids properties before calculating capacity. A bucket elevator handles a vertical lift, while screws and belts differ in treatment of solids and length. For a lifting duty, start from mass flow times g times vertical rise and include efficiency and other loads as specified.',
      'A bucket elevator raises 2 kg/s by 10 m with overall lifting efficiency 75%. Estimate shaft power for this duty.',
      ['The useful lifting power is 2(9.81)(10)=196.2 W.', 'The shaft must supply 196.2/0.75≈262 W.']
    ]
  },
  heat: {
    conduction: [
      'Choose the geometry before forming resistance. A planar layer uses L/(kA), a cylindrical layer uses ln(r₂/r₁)/(2πkL), and a spherical layer has a reciprocal-radius dependence. Add series resistances for one heat path and add conductances for parallel paths. Find interface temperatures from the drop across the preceding resistance.',
      'Two planar layers of 0.04 m and 0.06 m have conductivities 0.20 and 0.60 W/(m·K). The outer faces differ by 30 K. Find heat flux.',
      ['Their area-normalized resistances are 0.04/0.20=0.20 and 0.06/0.60=0.10 m²·K/W.', 'q″=30/(0.20+0.10)=100 W/m². The first layer has a 20 K drop.']
    ],
    generation: [
      'Write the conduction equation with volumetric generation in the correct geometry. At a symmetry plane, temperature gradient vanishes. Heat leaving the outer surfaces equals total generation in steady state. The internal peak temperature involves both conduction within the solid and any surface-to-fluid temperature drop.',
      'A symmetric slab of half-thickness 0.02 m generates 2×10⁵ W/m³, with k=10 W/(m·K) and both surfaces fixed at 30 °C.',
      ['The centre-to-surface rise is q‴L²/(2k)=2×10⁵(0.02)²/(20)=4 K.', 'The maximum is 34 °C at the centre. Each face carries q‴L=4000 W/m².']
    ],
    insulation: [
      'For a cylindrical surface add logarithmic conduction resistance and outer convection resistance. At fixed h, critical radius is k/h for a cylinder and 2k/h for a sphere. Below critical radius, increased outside area can outweigh extra insulation resistance. Check the bare radius and final radius separately for finite additions.',
      'A wire radius is 1 mm. Insulation has k=0.08 W/(m·K), external h=20 W/(m²·K). At what outer radius is heat loss greatest?',
      ['For the cylinder rcritical=k/h=0.004 m.', 'The maximum occurs at a 4 mm outer radius, or 3 mm added insulation, under the stated constant h assumptions.']
    ],
    fins: [
      'Subtract ambient temperature before solving a fin equation. For uniform cross-section m²=hP/(kA). Choose an insulated, convective or infinite tip condition and keep the fin-area definition consistent. Fin efficiency compares actual heat flow with isothermal-fin flow; effectiveness compares actual heat flow against the bare footprint.',
      'A straight fin has an insulated tip and mL=1.5. Find its efficiency.',
      ['For this geometry and tip condition, ηf=tanh(mL)/(mL).', 'ηf=tanh(1.5)/1.5≈0.603, or 60.3%.']
    ],
    transient: [
      'Calculate Bi using V/Aₛ for the lumped-capacitance check. If Bi is small, the whole solid is represented by one temperature with time constant ρcₚV/(hAₛ). Otherwise use a spatial solution with the prescribed boundary condition and geometry-specific length. An abrupt change of ambient temperature changes the reference difference.',
      'A lumped solid at 90 °C cools in 30 °C air with a 10 min time constant. When does it reach 45 °C?',
      ['Normalized excess temperature is (45−30)/(90−30)=0.25.', 'Use 0.25=e⁻ᵗ⁄¹⁰, yielding t=10 ln 4≈13.9 min.']
    ],
    convection: [
      'Choose the correlation by geometry, forced or natural convection, and local versus mean coefficient. For tube flow distinguish entrance regions from fully developed flow and checks on wall thermal condition. Convert the resulting Nusselt number using h=Nu kfluid/L. Use property temperature and validity limits specified with the correlation.',
      'Air over an isothermal plate has local trailing-edge h=25 W/(m²·K). The stated laminar correlation gives hₓ∝x⁻¹⁄². Find mean h.',
      ['Integrating x⁻¹⁄² from 0 to L gives 2√L. Divide by L.', 'The average is twice the trailing-edge value, or 50 W/(m²·K).']
    ],
    radiation: [
      'First identify whether the problem asks for emission, net exchange or irradiation. Use absolute kelvin temperatures in the fourth-power term. A small diffuse-gray body in a large isothermal enclosure has q=εσA(Ts⁴−Tsur⁴). For several finite surfaces use shape factors and a radiation-network balance.',
      'A gray body of fixed area and emissivity is heated from 300 to 600 K. What is the emitted-power ratio?',
      ['Emission is εσAT⁴. The temperature ratio is 2.', 'The emitted power increases by 2⁴=16. Net exchange would also depend on the surroundings.']
    ],
    viewfactors: [
      'Apply reciprocity AᵢFᵢⱼ=AⱼFⱼᵢ and sum the view factors leaving each surface to one. A convex surface has zero self-view. For diffuse-gray enclosures add surface and space resistances on a consistent area basis. A thin radiation shield adds paths through two emitting surfaces.',
      'In a two-surface enclosure, a 1 m² convex object sits within a 5 m² shell. Find both view factors from the shell.',
      ['The inner object sees only the shell, so F₁₂=1. Reciprocity gives F₂₁=1/5=0.20.', 'The shell sees itself with F₂₂=1−0.20=0.80.']
    ],
    boiling: [
      'Identify the boiling regime from wall superheat and the direction of operation. Nucleate boiling increases heat flux up to CHF. Beyond CHF a vapour layer can cause a large wall-temperature increase under imposed heat flux. Select a correlation only within its applicable regime.',
      'A heater imposes 80 kW/m² on saturated liquid. For the stated conditions CHF is 60 kW/m². Can the surface stay on the stable nucleate-boiling branch at the imposed flux?',
      ['Compare heat flux with the maximum on the stated nucleate-boiling branch.', '80 exceeds 60 kW/m². The specified flux cannot be supplied there under those conditions.']
    ],
    condensation: [
      'Distinguish filmwise and dropwise condensation and use the wall-to-saturation temperature difference. Film coefficients depend on geometry and drainage. When condensation is the main duty and subcooling is negligible, divide heat removal by latent heat to find condensate flow.',
      'Steam condenses while a cooling system removes 45 kW. Its latent heat is 2250 kJ/kg. Find condensate flow.',
      ['With saturated inlet vapour and negligible subcooling, Q̇=ṁλ.', 'ṁ=45/2250=0.020 kg/s.']
    ],
    evaporation: [
      'Close the solute balance first because a nonvolatile solute remains in the product. Subtract product flow from feed to obtain vapour formed. Add sensible feed heating and boiling-point elevation when given. Steam economy uses solvent evaporated divided by fresh steam supplied, even in multiple effects.',
      'Concentrate 100 kg/h from 10 wt% to 25 wt% nonvolatile solute. The unit uses 30 kg/h of fresh steam. Find economy.',
      ['Solute flow is 10 kg/h, so concentrated product is 10/0.25=40 kg/h.', 'Evaporation is 60 kg/h and steam economy is 60/30=2 kg/kg.']
    ],
    exchanger: [
      'Use the hot and cold stream energy balances to find duty and missing temperatures. Pair terminal differences according to flow direction. Calculate LMTD only with the correct end differences and apply a correction factor if needed for a multipass or crossflow exchanger.',
      'A counterflow exchanger has terminal differences 40 and 20 K. For Q=60 kW and U=500 W/(m²·K), find ideal area.',
      ['LMTD=(40−20)/ln(40/20)=28.85 K.', 'A=60000/(500×28.85)≈4.16 m².']
    ],
    ntu: [
      'When outlet temperatures are unknown, calculate each heat capacity rate ṁcₚ, then Cmin, Cmax and NTU=UA/Cmin. Choose the effectiveness formula for the arrangement, then recover duty from εCmin(Th,in−Tc,in) and take outlet temperatures from the individual stream balances.',
      'An exchanger has ε=0.60, Cmin=2 kW/K, Cmax=5 kW/K, and inlet temperature difference 50 K. Find duty and both stream temperature changes.',
      ['Q=0.60(2)(50)=60 kW.', 'The minimum-capacity stream changes by 30 K, and the maximum-capacity stream changes by 12 K.']
    ],
    fouling: [
      'Put inside and outside resistances on the same reference area. When all resistances are already on one area basis, add fouling resistance to 1/Uclean. A lower U raises required area at fixed duty and driving force. Check thermal and pressure-drop limits independently.',
      'Uclean=1000 W/(m²·K). Total fouling resistance on that same area basis is 0.0005 m²·K/W. Find Udirty.',
      ['1/Udirty=0.001+0.0005=0.0015 m²·K/W.', 'Udirty≈667 W/(m²·K). At fixed Q and LMTD, required area increases by 50%.']
    ],
    heatadjacent: [
      'Identify the model from the geometry. For an isothermal compressible gas column, combine the ideal-gas density with dp/dz=−ρg and integrate. For uniformly distributed planar directions, use an arc or angle fraction. A three-dimensional isotropic detector uses a solid-angle fraction instead.',
      'A narrow detector covers a 30° sector around a uniform planar source and records 40 events. Estimate total emissions.',
      ['The detector covers 30/360=1/12 of the directions.', 'The estimate is 40×12=480 emissions.']
    ]
  },
  mass: {
    diffusion: [
      'Decide whether total molar flux vanishes. In equimolar counterdiffusion, use the concentration or mole-fraction gradient directly. With a stagnant carrier, the diffusing species creates a bulk flow, giving a logarithmic driving force. For a transient problem use the diffusion equation and explicit initial and boundary conditions.',
      'In equimolar counterdiffusion, DAB=2×10⁻⁵ m²/s and C=40 mol/m³. A fraction falls from 0.20 to 0.10 across 1 mm.',
      ['For equimolar counterdiffusion Nₐ=DAB C(y₁−y₂)/L.', 'Nₐ=2×10⁻⁵×40×0.10/0.001=0.080 mol/(m²·s) toward the lower fraction.']
    ],
    films: [
      'Identify the basis of each coefficient before combining resistances. With y*=mx and coefficients on compatible fraction bases, 1/Ky=1/ky+m/kx. Convert both driving forces to the same phase. Distinguish film-model D scaling from the square-root dependence in penetration or surface renewal models.',
      'ky=0.20, kx=0.50 and m=2 in compatible units. Find Ky.',
      ['The gas resistance is 1/0.20=5. The liquid resistance on a gas basis is 2/0.50=4.', 'Ky=1/(5+4)=0.111 in the same gas-basis coefficient units.']
    ],
    stages: [
      'Use overall balances to write an operating line and equilibrium data to step ideal stages. Convert to actual stages with the efficiency definition given. Overall efficiency acts on stage count, while Murphree efficiency uses the driving force on a specific tray.',
      'A design needs 8 ideal contacting trays. Overall tray efficiency is 65%; no reboiler or condenser counts as a tray.',
      ['Actual trays must number at least 8/0.65≈12.31.', 'Round upward to 13 trays.']
    ],
    flash: [
      'Write zᵢ=(1−β)xᵢ+βyᵢ and yᵢ=Kᵢxᵢ. For known K values, the Rachford–Rice equation determines vapour fraction β. Check that a root lies between zero and one. If every K is above or below one, a two-phase split is impossible under that model.',
      'A binary flash has z=(0.50,0.50) and K=(2,0.5). Find vapour fraction.',
      ['Solve 0.5(2−1)/(1+β)+0.5(0.5−1)/(1−0.5β)=0.', 'Cross-multiplication gives β=0.5. The phases each sum to one when calculated with this split.']
    ],
    distillation: [
      'Use total and light-component balances before drawing operating lines. For McCabe–Thiele, use feed q to find the q-line, then locate its intersection with the rectifying line. At total reflux stage count is minimum; at minimum reflux the pinch leads to infinitely many ideal stages.',
      'A feed of 100 mol/h contains 40 mol% light component. Distillate is 90% light and bottoms 10% light. Find each product flow.',
      ['D+B=100 and 0.90D+0.10B=40.', 'Substitute B=100−D to get 0.80D=30. D=37.5 and B=62.5 mol/h.']
    ],
    batchdist: [
      'Use the differential Rayleigh balance with the equilibrium vapour of the remaining still liquid. xB changes during collection. The average distillate composition follows a total solute balance and commonly differs from the last vapour composition.',
      'A still starts with 80 mol at xF=0.30. Over the working range y*=2x. How much liquid remains when x reaches 0.15?',
      ['Rayleigh gives ln(F/W) as the integral of dx/(y*−x) from xW to xF. Since y*−x=x, this equals ln(xF/xW)=ln 2.', 'F/W=2, so W=40 mol.']
    ],
    absorption: [
      'Sketch equilibrium and operating lines on the gas or liquid basis specified. At minimum solvent flow a pinch limits the driving force. In packed design compute NTU from the reciprocal local driving force, then multiply by HTU on the same basis. Independently check flooding and hydraulic margin.',
      'A packed absorber needs 4 overall gas-phase transfer units and HOG=0.45 m. Find packing height.',
      ['HTU and NTU use the same overall gas basis.', 'Z=HOG×NOG=0.45×4=1.80 m of packing.']
    ],
    strip: [
      'For ideal dilute stages with y*=mx and constant flows, absorption factor A=L/(mG) and stripping factor S=mG/L are reciprocals. Choose the version consistent with the enriched and lean end conditions. For a single stage, material balance plus equilibrium usually avoids a full Kremser expression.',
      'A single ideal stripping stage receives liquid at x=0.08 and solute-free gas. L=2G, and y*=x. Find outlet x and y.',
      ['The dilute solute balance is 2(0.08)=2x+y after dividing by G.', 'Set y=x from equilibrium to get x=y=0.16/3≈0.0533.']
    ],
    leach: [
      'Track insoluble solid separately and state whether liquid retained with the solid is assumed to have the same concentration as overflow. Write a balance for solute and solvent. If the retention is specified per mass of dry inert solids, multiply by that dry-solid mass before applying dilution.',
      'After perfect mixing, a slurry contains 12 kg dissolved solute in 60 kg total solution. The cake retains 15 kg solution.',
      ['The common solution concentration is 12/60=0.20 by mass.', 'The cake removes 3 kg solute, so the separated liquid carries the other 9 kg.']
    ],
    extraction: [
      'Put equilibrium compositions on a consistent basis. For immiscible solvents and a linear distribution relation, use solvent-free loadings. For partially miscible liquids use ternary tie lines and the lever rule. If extraction repeats with fresh solvent, apply the balance stage by stage to the remaining raffinate.',
      'A feed contains 4 kg solute and 8 kg carrier. Extract it with 10 kg immiscible solvent, with Y*=0.8X on solute-free bases.',
      ['For extracted mass m, Y=m/10 and X=(4−m)/8.', 'm/10=0.8(4−m)/8 gives m=2 kg. Half the solute is extracted.']
    ],
    drying: [
      'Express moisture on a dry-solid basis before integrating. At constant rate, removal is proportional to exposed area and the elapsed time. For falling-rate drying integrate dX/N(X) between actual moisture levels. Include equilibrium moisture when the driving force depends on X−Xeq.',
      'A batch has 10 kg dry solid and 2 m² exposed area. On a constant-rate plateau of 0.50 kg/(m²·h), X drops from 0.30 to 0.20 kg/kg dry solid.',
      ['Moisture removed is 10(0.30−0.20)=1.0 kg.', 'The removal rate is 2(0.50)=1.0 kg/h, giving 1 hour.']
    ],
    humidity: [
      'Find water vapour partial pressure from relative humidity and saturation pressure at the dry-bulb temperature. Then compute Y on the dry-air basis. Dew point uses the temperature whose saturation pressure equals that partial pressure. Use a dry-air mass balance for humidification or cooling-tower water loss.',
      'Air is at 100 kPa and 50% relative humidity. Water saturation pressure at that temperature is 4 kPa. Find humidity ratio.',
      ['Water partial pressure is 0.50(4)=2 kPa.', 'Y=0.622×2/(100−2)≈0.0127 kg water/kg dry air.']
    ],
    adsorption: [
      'Separate equilibrium capacity from dynamic breakthrough. Use the specified Langmuir or Freundlich basis for equilibrium. For a flowing bed, cumulative uptake is inlet minus outlet solute integrated over time. A breakthrough capacity depends on the outlet criterion and can be smaller than equilibrium saturation capacity.',
      'A bed receives 0.10 g/min solute for 30 min before breakthrough, with zero outlet solute during that interval. Find captured mass.',
      ['The capture rate is inlet minus outlet, or 0.10 g/min.', 'Captured mass is 3.0 g at breakthrough. This alone does not give full saturation capacity.']
    ],
    membranes: [
      'Identify whether pressure, concentration or another potential drives the membrane process. In reverse osmosis subtract the osmotic pressure difference from the applied pressure difference before multiplying by permeability. Report measured rejection using the feed and permeate concentrations on the specified basis.',
      'A reverse-osmosis membrane has applied ΔP=25 bar, Δπ=10 bar, and water permeability 2 L/(m²·h·bar). Find water flux.',
      ['Net pressure driving force is 25−10=15 bar.', 'Flux is 2×15=30 L/(m²·h).']
    ],
    crystals: [
      'Read solubility units before writing the balance. A recipe may quote solute per mass of solvent rather than solute mass fraction. Use the final solution at saturation and subtract the dissolved amount from the solute feed. Account for evaporation and crystal water separately.',
      'A solution initially contains 30 kg solute and 90 kg solvent. Evaporation removes 30 kg solvent, then final solubility is 0.25 kg solute/kg solvent.',
      ['There are 60 kg solvent left. It can retain 0.25(60)=15 kg dissolved solute.', 'Anhydrous crystallization yields 30−15=15 kg of solute crystals.']
    ]
  },
  ipc: {
    'ip-measure': [
      'Distinguish a direct measurement from one inferred through a pressure, temperature or electrical signal. Check the calibration range, zero, gain and response time. Differential-head flow meters often have Δp proportional to Q², so a signal linear in pressure is not linear in flow.',
      'A linear 4–20 mA transmitter spans 0 to 200 kPa. What signal represents 75 kPa?',
      ['75 kPa is 75/200=0.375 of the configured span.', 'Add the 4 mA live zero to 0.375(16 mA), giving 10 mA.']
    ],
    'ip-pid': [
      'Start with the measured variable and then identify the instrument function. Trace the sensor signal to its controller and from the controller to the final control element. When using a P&ID drawing, follow the conventions provided for signal lines, local instruments and the equipment tags.',
      'A level transmitter LT-201 sends a signal to LIC-201, which sends a command to LV-201. Identify the measured and manipulated quantities if the valve is on the outlet.',
      ['LT-201 measures vessel level, and LIC-201 indicates and controls it.', 'LV-201 adjusts the outlet valve opening, which manipulates outlet flow.']
    ],
    'ip-model': [
      'Write the full accumulation balance before choosing deviation variables. For a nonlinear function, expand about the steady operating point and keep the first-order derivatives. The constant terms cancel by the steady balance. A coefficient from linearization is local to that operating point.',
      'A tank with area A has A dh/dt=qin−k√h. Linearize about steady level h₀>0.',
      ['The outlet derivative is k/(2√h₀). Use qin,0=k√h₀ to cancel constants.', 'For deviations, A d(Δh)/dt=Δqin−[k/(2√h₀)]Δh.']
    ],
    'ip-state': [
      'Choose independent state variables that carry the system memory. For ẋ=Ax+Bu and y=Cx+Du, the zero-initial-state transfer function is C(sI−A)⁻¹B+D. A nonzero initial state contributes a separate response. Check for cancellations before equating visible transfer poles with all state modes.',
      'For ẋ=−3x+2u and y=x, find the zero-initial-state transfer function and steady gain.',
      ['Transform to (s+3)X=2U and Y=X.', 'G(s)=2/(s+3). At s=0 the gain is 2/3.']
    ],
    'ip-dynamics': [
      'Check the denominator order and pole locations before selecting a response formula. A first-order system reaches 63.2% of its final change in one time constant. For a canonical underdamped second-order model with no zeros, use damping ratio for overshoot and natural frequency with damping for the decay rate.',
      'A first-order process has gain 4 and time constant 3 s. A step of size 2 enters at t=0. Find output deviation at t=3 s.',
      ['Final output deviation is 4×2=8. At one time constant the fraction is 1−exp(−1).', 'The deviation is about 5.06.']
    ],
    'ip-inverse': [
      'Compare the initial response direction with the final change. A right-half-plane zero can cause inverse response in a stable system, while a pure delay leaves the initial output unchanged. For a process reaction curve apply the tangent method at the inflection point to estimate an apparent delay and time constant.',
      'A unit step applied to G(s)=(1−2s)/(s+1) yields what initial and final outputs?',
      ['Y=G/s. The initial value is limₛ→∞ sY=−2 because G has a direct term.', 'The stable final value is limₛ→₀ sY=1. The initial jump is opposite the final response.']
    ],
    'ip-controller': [
      'Use the controller convention shown in the question. Proportional action scales the current error. Integral action accumulates it to eliminate stable steady offset in common regulation problems. Derivative reacts to error slope and can amplify noise. Check whether derivative acts on error or on measurement.',
      'An ideal PI controller has Kc=2 and Ti=4 s. Starting from zero integral state, error stays at +1 for 3 s. Find its output deviation.',
      ['Proportional action gives 2(1)=2 units.', 'Integral action gives (2/4)(1×3)=1.5 units. The total is 3.5 units.']
    ],
    'ip-valves': [
      'Separate the valve’s inherent flow characteristic, defined at a fixed pressure drop, from its installed characteristic. Identify actuator spring position for loss of air. An air-to-open valve with a spring return closes on air failure; selection of controller action still depends on the process gain and signal convention.',
      'With fixed valve pressure drop, an equal-percentage valve has rangeability 100. Increasing normalized stem travel by 0.25 changes flow by what factor?',
      ['In the ideal equal-percentage model the ratio is R^Δtravel.', 'The factor is 100^0.25=√10≈3.16. This assumes constant pressure drop.']
    ],
    'ip-closed': [
      'For negative feedback, form the loop gain L(s) and write the characteristic equation 1+L(s)=0. Test its roots or use the Routh first column. For a stable loop with ordinary unity feedback, compute step offset from the low-frequency loop gain only after confirming stability.',
      'Unity negative feedback uses plant 2/(s+1) and proportional gain K=3. Find the closed-loop pole and unit-step error.',
      ['The closed-loop denominator is s+1+2K=s+7. The pole is −7.', 'The DC loop gain is 6. The stationary unit-step error is 1/(1+6)=1/7.']
    ],
    'ip-frequency': [
      'Evaluate loop gain at s=jω. Phase margin is 180° plus phase at the unity-magnitude crossover. Gain margin is reciprocal magnitude at the −180° phase crossover. Keep radians and degrees distinct and check which crossover the question refers to before reading margins.',
      'At the unity-gain crossover the loop phase is −135°. At the −180° crossover the magnitude is 0.25. Find both margins.',
      ['Phase margin is 180−135=45°.', 'Gain margin is 1/0.25=4, equivalent to about 12.0 dB.']
    ],
    'ip-advanced': [
      'For cascade control close and tune the faster inner loop first. Feedforward uses a measured disturbance and offsets its effect along the manipulated-input path. In a linear model with additive disturbance, ideal cancellation requires Gff=−Gd/Gp before any implementability constraints. Feedback handles mismatch and unmeasured disturbances.',
      'A disturbance adds to the output through Gd=2/(s+1). Manipulated input acts through Gp=4/(s+1). Find ideal feedforward gain.',
      ['Require GpGff+Gd=0 for the measured disturbance.', 'The common dynamics cancel, giving Gff=−2/4=−0.5.']
    ]
  },
  econ: {
    'econ-costs': [
      'Put comparable equipment costs on the same date, scope and capacity basis. Use cost-index ratios for date changes and the capacity exponent on similar equipment. Apply any installation factor on its prescribed cost basis and distinguish fixed capital from working capital.',
      'Equipment cost 100 units at index 500. Estimate cost at index 600 and triple capacity using exponent 0.6.',
      ['Date factor is 600/500=1.2 and capacity factor is 3^0.6≈1.933.', 'Comparable equipment cost is about 100(1.2)(1.933)=232 units.']
    ],
    'econ-depr': [
      'Separate book value, market value and salvage. Straight line spreads depreciable basis across life, while declining balance applies a percentage to the previous book value with any stated floor. Depreciation reduces taxable profit and is added back when converting net accounting earnings to cash flow.',
      'An asset costs 100 units, has salvage 10, life 5 years and straight-line depreciation. Find book value after 3 years.',
      ['Annual depreciation is (100−10)/5=18.', 'Book value is 100−3(18)=46 units.']
    ],
    'econ-cash': [
      'Draw a time line and place capital at year zero, operating cash flows at their stated times, and salvage or working-capital recovery when received. Compare present worth or annual worth at a consistent rate, life and service basis. A uniform annuity factor assumes the payment timing specified by the factor.',
      'A project costs 100 today and pays 50 at the end of each of two years. What additional salvage at year 2 gives zero NPV at 10%?',
      ['Put every cash flow at year 2: the investment compounds to 121 and the year-1 receipt to 55.', 'The remaining balance is 121−55−50=16. The required year-2 salvage is 16 units.']
    ],
    'econ-return': [
      'Read the metric before constructing the calculation. Simple payback accumulates undiscounted cash receipts. IRR sets NPV to zero and a nonconventional cash-flow pattern may have several roots. Break-even output balances revenue with operating cost and is a different question from time to recover investment.',
      'Fixed annual cost is 120,000 units, price is 25 per unit and variable cost is 15 per unit. Find annual break-even volume.',
      ['Each unit contributes 25−15=10 toward fixed cost.', 'Break-even quantity is 120000/10=12000 units/year.']
    ],
    'econ-opt': [
      'Write the objective from every relevant term and convert to one financial period. Express all terms in a shared design variable and state feasible bounds. Solve for stationary points, confirm minimum or maximum, and compare feasible boundaries and discrete equipment sizes.',
      'Minimize annual cost C=20D+80/D over D>0.',
      ['dC/dD=20−80/D², so the stationary diameter is D=2.', 'The second derivative 160/D³ is positive. Cost at D=2 is 80 units.']
    ],
    'econ-equipment': [
      'Close the exchanger or contactor balance before estimating cost. An exchanger must satisfy duty, temperature driving force and pressure-drop constraints. In a multistage operation the operating line determines the required stage count and a pinch can make a chosen design infeasible.',
      'Two feasible exchangers have annualized capital and energy costs (18,12) and (24,5) thousand units. Which has lower annual total?',
      ['Combine both cost components on the same annual basis.', 'The totals are 30 and 29 thousand units, so the second exchanger has the lower total.']
    ],
    'econ-batch': [
      'Draw the operation precedence and equipment availability on a timeline. Single-batch lead time and long-run cycle time differ if operations can overlap across batches. Find the bottleneck and check cleaning, setup and no-wait constraints before claiming a production rate.',
      'Each batch takes 2 h in mixer A and then 3 h in dryer B. There is one of each, buffers are allowed, and setup is negligible. Find first completion and subsequent spacing.',
      ['The first batch finishes after 2+3=5 h.', 'After that, B is the bottleneck and finishes one batch every 3 h.']
    ],
    'econ-project': [
      'A project’s critical path is the longest dependency path. Shortening a task only reduces overall completion time when it affects every critical path or changes which path is critical. For economic alternatives with unequal lives, compare a common service period or annual costs when repeatability is justified.',
      'Parallel project paths have durations 12 and 10 weeks. The first is shortened by 3 weeks. What is the project saving?',
      ['The new durations are 9 and 10 weeks, so the second path becomes critical.', 'Completion goes from 12 to 10 weeks, saving 2 rather than 3.']
    ]
  },
  ct: {
    'ct-syngas': [
      'Classify each step by what it changes. Steam reforming generates H₂ and CO, partial oxidation supplies syngas at a different H₂/CO ratio, and shift consumes CO and steam to make more H₂ and CO₂. Keep steam, dry-gas composition and the H₂/CO ratio on separate calculation bases.',
      'Ideal steam reforming makes 1 mol CO and 3 mol H₂. Half of that CO undergoes water-gas shift. Find the final H₂/CO ratio.',
      ['Shift consumes 0.5 mol CO and adds 0.5 mol H₂.', 'The remaining CO is 0.5 mol and H₂ is 3.5 mol. The ratio is 7.']
    ],
    'ct-acids': [
      'Sketch the sulfuric-acid route as sulfur oxidation, catalytic SO₂ oxidation, and absorption of SO₃. The wet phosphoric-acid route acidulates phosphate rock and separates gypsum. When comparing these routes, use the defining intermediate and coproduct rather than matching a shared reagent name.',
      'Which stream would normally carry calcium sulfate out of a wet-process phosphoric-acid plant?',
      ['Acidulation puts phosphate into the acid solution while calcium forms calcium sulfate.', 'The solids separation removes calcium sulfate as a filter cake, commonly gypsum.']
    ],
    'ct-alkali': [
      'For chlor-alkali, write the electrode half-reactions and follow sodium ions to the alkaline catholyte. In the Solvay process, bicarbonate precipitation precedes calcination to soda ash. Ordinary soda ash is sodium carbonate and caustic soda is sodium hydroxide.',
      'Ideal brine electrolysis consumes 4 mol NaCl with water. How much Cl₂, H₂ and NaOH does the net equation yield?',
      ['Balance 2NaCl+2H₂O→Cl₂+H₂+2NaOH.', 'Doubling gives 2 mol Cl₂, 2 mol H₂ and 4 mol NaOH.']
    ],
    'ct-fertilizer': [
      'Separate ammonia synthesis from its downstream conversion to urea. In a urea balance, combine carbamate formation and dehydration before computing net NH₃ and CO₂ consumption. For fertilizer analysis compare the elements or equivalent oxides on the requested mass basis.',
      'Ignoring recycle and side reactions, find the net feed consumption and water produced to make 3 mol of urea.',
      ['Combining carbamate formation with dehydration gives 2NH₃+CO₂→CO(NH₂)₂+H₂O.', 'Multiply by three. Consumption is 6 mol NH₃ and 3 mol CO₂, producing 3 mol water.']
    ],
    'ct-pulp': [
      'Trace wood fibre and cooking chemicals separately through the Kraft flowsheet. The washed fibre goes to downstream pulp processing. Black liquor carries dissolved material to recovery. Recovered green liquor is causticized to regenerate white liquor, which returns to the digester.',
      'In Kraft recovery, which liquor leaves washing, and which liquor returns to cooking?',
      ['Pulp washing removes spent black liquor containing dissolved wood constituents and inorganic chemicals.', 'White liquor, rich in sodium hydroxide and sodium sulfide, returns to digestion.']
    ],
    'ct-sugar': [
      'For sugar, follow extraction, clarification, evaporation, crystallization and centrifugation. Evaporation removes water; crystallization produces solid sugar. For ethanol, fermentation produces ethanol and CO₂, while downstream separation concentrates or purifies the ethanol already formed.',
      'Why is a centrifuge used after crystallization in a cane-sugar process?',
      ['Crystallization yields solid crystals suspended in mother liquor.', 'Centrifugation separates the crystals from the liquid. It does not generate new sucrose.']
    ],
    'ct-refining': [
      'Distinguish separation by boiling range from a reaction that changes molecules. Use the purpose of each unit to match the name: vacuum distillation for heavy cuts, cracking for lighter products, reforming for higher-octane gasoline components, and hydrotreating for contaminant removal.',
      'A refinery needs to separate a heavy atmospheric residue into boiling cuts while limiting thermal decomposition. Which unit fits?',
      ['The task is a separation by volatility. Lowering pressure lowers the temperatures required to boil the heavy material.', 'Use vacuum distillation. Cracking would change the molecules and produce a different product slate.']
    ],
    'ct-petchem': [
      'Write a one-line feed–intermediate–product route and identify the defining reaction. Benzene alkylation with ethylene gives ethylbenzene, whose dehydrogenation gives styrene. Ethylene oxide belongs to a different ethylene oxidation route and can be converted further to ethylene glycol.',
      'What small molecule is produced along with styrene when ethylbenzene is dehydrogenated?',
      ['Ethylbenzene has formula C₈H₁₀ and styrene has formula C₈H₈. The carbon skeleton is retained.', 'The hydrogen difference leaves as H₂.']
    ],
    'ct-polymers': [
      'Identify monomer functionality and the bonds formed in the repeat unit. Polyethylene consumes the ethylene double bond via addition. A polyester joins bifunctional monomers by ester bonds. When comparing process routes, verify whether the question concerns the mechanism, the monomer or the polymer properties.',
      'Which functional groups form the repeat linkage when a diol reacts with a dicarboxylic acid to make a polyester?',
      ['A hydroxyl group reacts with a carboxylic acid group in esterification.', 'The connecting group is an ester linkage, and water is removed in this direct condensation route.']
    ],
    'ct-materials': [
      'For older product-matching questions, identify the feed, distinctive transformation and final use of each process. Distinguish a furnace product from the final ground material and a raw material from a processing aid. Check whether the question explicitly refers to a legacy route.',
      'A cement plant mixes gypsum with clinker during finish grinding. What property is it chiefly adjusting?',
      ['Clinker contributes the main hydraulic phases. Gypsum supplies sulfate during early hydration.', 'Its primary purpose is to control setting, particularly to limit excessively rapid aluminate reaction.']
    ]
  },
  ga: {
    'ga-grammar': [
      'Find the sentence skeleton and identify what the blank must do. Use the grammatical subject for agreement even when a long phrase intervenes. Once several choices are grammatical, compare the intended idiom and the relationship between clauses.',
      'Choose “is” or “are”: The list of required documents ___ on the desk.',
      ['The subject head is the singular noun “list”. “Of required documents” describes it.', 'Use “is”. The plural noun inside the modifying phrase does not determine agreement.']
    ],
    'ga-vocab': [
      'Translate each option into a plain definition and use contextual signals such as contrast or consequence. For an analogy, state the relationship as a directional sentence before testing the next pair. Reject options that share a topic but reverse or change the relationship.',
      'Complete the analogy: blueprint is to building as recipe is to (ingredient, dish, chef, kitchen).',
      ['A blueprint is a plan for producing a building.', 'A recipe is a plan for producing a dish. The matching relationship is plan to resulting object.']
    ],
    'ga-reading': [
      'Mark the claim in the passage that bears directly on the answer choice. Test who made it, the time period, and any scope words such as some or all. A plausible explanation goes beyond the available evidence if the passage only reports an association.',
      'A passage says ridership rose after fares fell, but also notes a new route opened. Which conclusion follows: fare cuts caused all growth, or ridership rose after both changes?',
      ['The passage reports the timing of two changes and the observed rise.', 'The second conclusion follows. The first claims a causal allocation the passage does not establish.']
    ],
    'ga-ratio': [
      'Write what each percentage is taken of. Successive percentage changes multiply factors and generally do not cancel. For several people working together add work rates on a common time basis. In travel problems use total distance over total time for average speed.',
      'A price rises by 25%, then falls by 20%. What is its net change?',
      ['Start from 100. The increase takes it to 125.', 'The decrease takes 20% of 125, leaving 100. Net change is zero.']
    ],
    'ga-number': [
      'Represent digits by their place values and translate any reversal or divisibility into an equation. For sequences, try difference, ratio and alternating-pattern checks before proposing a rule. When a condition comes from a denominator or square root, check it in the original expression.',
      'A two-digit number is 27 greater than its reversal, and its digits sum to 9. Find the number.',
      ['Let tens digit a and ones digit b. Subtraction gives 9(a−b)=27, so a−b=3.', 'Together with a+b=9, this gives a=6 and b=3. The number is 63.']
    ],
    'ga-count': [
      'Ask whether order matters, whether items can repeat, and whether cases overlap. Use combinations for unordered choices and permutations for ordered arrangements. For “at least one”, try the complement. For overlapping sets use inclusion–exclusion or draw the common region first.',
      'From 4 red balls and 6 blue balls, choose two without replacement. Find the probability of at least one red.',
      ['There are C(10,2)=45 unordered pairs. The no-red pairs number C(6,2)=15.', 'Subtract the complement: 1−15/45=2/3.']
    ],
    'ga-data': [
      'Read units, denominator and time labels before comparing chart values. Use original group sizes for weighted averages. A rise from x% to y% is y−x percentage points and (y−x)/x as a relative change when x is nonzero.',
      'A report shows a completion rate rising from 40% to 50%, while participants increase from 200 to 300. By how much does the number completing rise?',
      ['At first, 0.40×200=80 complete. Later, 0.50×300=150 complete.', 'The number completing rises by 70. The change of 10 percentage points alone does not account for the larger group.']
    ],
    'ga-logic': [
      'Translate each statement into a precise restriction. Draw an order diagram for before/after clues and a small table for assignments. For a “must” statement, try to build a valid counterexample. When using a conditional, its contrapositive is equivalent, while reversing it generally changes the claim.',
      'A is before B. C is after A and before D. Must B be before D?',
      ['The clues constrain A<B and A<C<D. They give no direct order between B and D.', 'A,C,D,B satisfies the clues and has B after D. So B before D is not required.']
    ],
    'ga-space': [
      'Track a marked point together with its orientation. Rotation preserves handedness while a single reflection reverses it. For folded nets, identify which faces meet at edges and which must end up opposite. Coordinate rules can simplify successive planar transforms.',
      'Rotate point (2,1) by 90° anticlockwise about the origin, then reflect it in the x-axis.',
      ['A 90° anticlockwise turn maps (x,y) to (−y,x), so the point becomes (−1,2).', 'Reflection in the x-axis flips the y sign. Final coordinates are (−1,−2).']
    ]
  }
};

const crossSubjectPrerequisites = {
  'math-reg': [['math-opt','Use stationarity to derive the least-squares normal equations.']],
  'math-numeric-de': [['math-roots','Review iterative methods and residual checks.']],
  'pc-multiphase': [['crystals','Use the material balance for mother liquor and solid crystals.']],
  'pc-combustion': [['stoich','Review reaction coefficients and species balances.']],
  'pc-energy': [['th-first','Set a common energy sign convention before adding reaction enthalpy.']],
  'th-vle': [['flash','Use component balances to find the amount of each phase in a flash.']],
  'th-reacteq': [['pc-reaction','Convert the reaction extent into component amounts.']],
  packed: [['dimensional','Use a Reynolds number to assess the viscous and inertial contributions.']],
  'mo-beds': [['packed','Review the Ergun equation and the bed-weight balance.']],
  'mo-mix': [['agitation','Choose the impeller power correlation by flow regime.']],
  evaporation: [['pc-balances','Use the nonvolatile solute as a tie component.']],
  membranes: [['th-potentials','Review the chemical-potential basis for the separation driving force.']],
  'ip-state': [['math-laplace','Review transforms, initial values and rational transfer functions.']],
  'ip-closed': [['ip-state','Read poles from a transfer function or state matrix.']],
  'econ-equipment': [['exchanger','Obtain the exchanger duty, driving force and area.'],['stages','Relate equilibrium stages to the required equipment.']],
  'ct-syngas': [['pc-reaction','Use reaction extent to calculate the change in syngas composition.']],
  'ct-fertilizer': [['pc-basis','Convert elemental amounts to a mass fraction.']],
  'ct-sugar': [['evaporation','Use a solvent and solute balance for the concentration step.']],
  'ga-count': [['math-prob','Review basic probability, counting and conditional events.']],
  'ga-data': [['math-stats','Review weighted averages and interpretation of distributions.']]
};
