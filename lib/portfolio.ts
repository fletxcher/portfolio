// Single source of truth for portfolio content.

export const profile = {
  name: "Fletcher Giddens",
  role: "Data Science Student",
  school: "University of Central Florida",
  github: "https://github.com/fletxcher",
  gpa: "3.7",
  graduation: "May 2027",
}

export const experience = [
  {
    company: "Siemens Energy",
    role: "Combustion R&D Intern",
    period: "June 2026 – Present",
    points: [
      "Trained a random forest classifier (window F1 0.70, sample recall 0.84) that detects 2× more steady-state points across $3.2M of high-pressure rig test data.",
      "Shipped an end-to-end platform that cut rig data turnaround from days to minutes, adopted by 15+ senior engineers and managers.",
      "Built AI agents that automate routine analysis workflows for same-day design decisions.",
    ],
  },
  {
    company: "Siemens Energy",
    role: "Tools & Data Applications Intern",
    period: "June 2024 – June 2026",
    points: [
      "Designed LLM pipelines that parse and rank 500+ resumes into Oracle DB in under 3 hours.",
      "Built a PII redaction system that protects applicant privacy before data reaches downstream LLMs.",
      "Ran 2 cross-team workshops with 11+ global engineers, producing 10+ shipped enhancements to an internal AI assistant.",
    ],
  },
]

export const skillGroups = [
  {
    name: "Machine Learning",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "LangGraph", "pandas", "NumPy", "SciPy"],
  },
  {
    name: "Languages",
    skills: ["Python", "TypeScript", "SQL", "C++", "C", "Java", "R"],
  },
  {
    name: "Simulation",
    skills: ["OpenFOAM", "XFOIL", "gmsh", "ParaView", "Cantera"],
  },
  {
    name: "Full-Stack",
    skills: ["FastAPI", "Next.js", "React", "MongoDB", "PostgreSQL", "Oracle DB", "REST APIs", "pytest"],
  },
  {
    name: "Infrastructure",
    skills: ["AWS", "GCP", "Docker", "Redis", "Linux", "SSH", "Vercel", "Git"],
  },
]

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; lang: string; filename?: string; code: string }

export type Project = {
  slug: string
  title: string
  summary: string
  date: string
  readTime: string
  category: string
  tags: string[]
  status: "Deployed" | "Open source"
  highlight: string
  deployedUrl: string | null
  repoUrl: string
  content: Block[]
}

const allProjects: Project[] = [
  {
    slug: "icarus",
    title: "Icarus",
    summary:
      "An AI engineering assistant that runs real aerodynamics solvers from a chat window and shows every tool call it makes.",
    date: "2026-11-04",
    readTime: "6 min read",
    category: "AI Agents",
    tags: ["LangGraph", "FastAPI", "Next.js", "MongoDB", "Git"],
    status: "Deployed",
    highlight: "8+ tools · 4 model providers",
    deployedUrl: "https://icarus-eta-eight.vercel.app",
    repoUrl: "https://github.com/fletxcher/icarus",
    content: [
      { type: "h2", text: "The idea" },
      {
        type: "p",
        text: "Engineering analysis tools are powerful but unfriendly. To get one airfoil polar you need to know XFOIL's command language; to run a CFD case you need a meshed OpenFOAM case directory. Icarus puts an agent in front of those tools: you describe what you need (a NACA profile, a polar at some Reynolds number, a CFD run) and it runs the real solvers and shows its reasoning, each tool call with its result, and the answer.",
      },
      { type: "h2", text: "Architecture" },
      {
        type: "ul",
        items: [
          "frontend: a Next.js and shadcn/ui chat interface that renders each reply as it streams, including the model's reasoning and every tool call.",
          "backend: a FastAPI service that stores chats in MongoDB and runs a LangGraph agent.",
          "workstation: scripts that install and run the solvers (XFOIL, OpenFOAM, gmsh, ParaView) on a separate simulation machine.",
        ],
      },
      { type: "h2", text: "The agent loop" },
      {
        type: "p",
        text: "The agent is a small LangGraph graph: a model node that may call tools, looping until it produces an answer. The model is chosen per request, so the same graph works across four model providers. Tool failures are reported back to the model instead of aborting the turn, which lets it recover from a bad solver input on its own.",
      },
      {
        type: "code",
        lang: "python",
        filename: "agent/graph.py",
        code: `graph = StateGraph(MessagesState)
graph.add_node("agent", call_model)
# Report every tool failure back to the model instead of aborting the turn.
graph.add_node("tools", ToolNode(tools, handle_tool_errors=True))
graph.add_edge(START, "agent")
graph.add_conditional_edges("agent", tools_condition)
graph.add_edge("tools", "agent")
return graph.compile()`,
      },
      { type: "h2", text: "Tools" },
      {
        type: "p",
        text: "Each tool is a typed wrapper around a solver, with a Pydantic schema the model has to fill in. Beyond a single XFOIL polar, a search tool sweeps dozens of NACA 4-digit candidates and ranks them by best lift-to-drag ratio, which turns an open-ended design question into one tool call.",
      },
      {
        type: "code",
        lang: "python",
        filename: "agent/tools.py",
        code: `StructuredTool.from_function(
    coroutine=run_xfoil_polar,
    name="run_xfoil_polar",
    description=(
        "Run an XFOIL viscous analysis of a NACA airfoil over a range of "
        "angles of attack. Returns CL, CD, CM and L/D per angle. Takes seconds."
    ),
    args_schema=PolarRequest,
)`,
      },
      { type: "h2", text: "Running agent-generated code safely" },
      {
        type: "p",
        text: "The agent can write and run code, which is exactly the kind of thing you do not want on the machine that holds user data. Generated code runs in a sandbox on an e2-micro VM, and I wrote a suite of adversarial escape tests (more than 10) to confirm the sandbox blocks them.",
      },
      { type: "h2", text: "Shipping it" },
      {
        type: "p",
        text: "The app is deployed on Vercel as two services, a Next.js frontend and a FastAPI backend, behind a single set of rewrites. It supports Google sign-in, stores each user's model API keys encrypted, and is covered by 200+ automated tests.",
      },
      {
        type: "code",
        lang: "json",
        filename: "vercel.json",
        code: `{
  "services": {
    "backend":  { "root": "backend",  "framework": "fastapi" },
    "frontend": { "root": "frontend", "framework": "nextjs" }
  },
  "rewrites": [
    { "source": "/api/(.*)", "destination": { "service": "backend" } },
    { "source": "/(.*)",     "destination": { "service": "frontend" } }
  ]
}`,
      },
    ],
  },
  {
    slug: "spectra",
    title: "Spectra",
    summary:
      "A benchmark for finding steady operating points in noisy gas turbine data and grouping them into named regimes, built on a Cantera simulator.",
    date: "2026-10-07",
    readTime: "8 min read",
    category: "Time Series",
    tags: ["Python", "Cantera", "scikit-learn", "indsl", "Parquet"],
    status: "Open source",
    highlight: "200 simulated runs · 181,530 steady points",
    deployedUrl: null,
    repoUrl: "https://github.com/fletxcher/spectra",
    content: [
      { type: "h2", text: "The question" },
      {
        type: "p",
        text: "SPECTRA stands for Steady Point Extraction and Clustering for Transient Regime Analysis. Gas turbines rarely sit still: demand moves, operators re-dispatch, and disturbances come and go. If you want to learn from the periods when a unit is genuinely at a steady operating point, you first have to find them in noisy sensor data, then work out which of those points belong together. I wanted to know how well off-the-shelf methods do at both jobs.",
      },
      { type: "h2", text: "Phase 1: simulating labelled data" },
      {
        type: "p",
        text: "Real plant data has no ground truth, so I built it. Each run simulates one gas turbine combustion chamber as a 0-D Cantera reactor network (GRI-Mech 3.0 chemistry, CH4/H2 fuel blends) for 30 days at 15 second resolution, following realistic grid demand for one of nine world regions. Engine parameters are Latin-hypercube sampled across 200 runs.",
      },
      {
        type: "ul",
        items: [
          "Irregular dispatch: about 580 setpoint changes per run, each ramped at 2 to 6% of full load per minute.",
          "1 to 3 disturbances a day: load runbacks, fuel-heating-value shifts and combustion-dynamics oscillations.",
          "Continuous AGC wander, modelled as an Ornstein-Uhlenbeck process on load.",
          "Every sample carries a ground-truth steady label, plus a noisy observed trace to score detectors against.",
        ],
      },
      {
        type: "p",
        text: "A solving trick made this tractable. The combustor's residence time is a few milliseconds, about 1000 times shorter than the sample interval, so each sample is solved directly for steady state instead of integrating through time. It matches full time integration to 0.012 K at the 99th percentile and cut a run from about 24 minutes to about 100 seconds.",
      },
      { type: "h2", text: "Phase 2: detecting steady windows" },
      {
        type: "p",
        text: "The goal was to detect continuous steady windows of at least 60 seconds in the noisy trace. The ground truth requires every sample in the preceding 60 seconds to be steady, which is a time-based rolling AND.",
      },
      {
        type: "code",
        lang: "python",
        filename: "src/eval/labels.py",
        code: `def steady_window_label(is_steady: pd.Series, window_seconds: int = WINDOW_SECONDS) -> pd.Series:
    """True at t iff \`is_steady\` has been continuously True for every sample
    in the preceding \`window_seconds\` (a time-based rolling AND)."""
    as_int = is_steady.astype(int)
    rolling_min = as_int.rolling(f"{window_seconds}s").min()
    return rolling_min.fillna(0).astype(bool)`,
      },
      {
        type: "p",
        text: "I ran all eight univariate detectors in Cognite's indsl library, plus calibrated variants and an always-steady baseline, over four channels on 195 runs. Accuracy and F1 are misleading here: 93.5% of samples are truly steady, so a detector that always says steady scores an F1 of 0.965 without detecting anything. The headline metric is MCC (Matthews correlation coefficient), where any constant predictor scores exactly 0.",
      },
      { type: "h2", text: "What I found" },
      {
        type: "p",
        text: "The honest result is a negative one. No detector reliably finds steady windows on this data: the best overall MCC was 0.22 (ED-Pelt change-point detection), and no balanced accuracy exceeded 0.573.",
      },
      {
        type: "ul",
        items: [
          "The detectors resolve hours but the transients last minutes. ED-Pelt segments ran a median of 85 minutes, while the true transient gaps had a median length of 2 minutes.",
          "One day of data scored the same as a full month, within 0.05 MCC for the best method per channel.",
          "Region made no difference. Difficulty is set by AGC amplitude and sensor noise.",
          "Chamber pressure is useless to every method, since the controller holds it near target.",
          "An earlier, idealised dataset gave great F1 scores that did not survive realistic data. The plateaus were so clean that any detector could find them.",
        ],
      },
      { type: "h2", text: "Phase 3: grouping steady points" },
      {
        type: "p",
        text: "Using the ground-truth steady windows, each contiguous stretch becomes one steady point summarised by its mean temperature, pressure, flows, equivalence ratio, load, NOx and CO. That gives 181,530 points across the 200 runs. Each run is clustered independently with HDBSCAN, which picks the number of clusters itself and flags ambiguous points as noise, and cross-checked against KMeans with k chosen by silhouette score.",
      },
      {
        type: "code",
        lang: "python",
        filename: "src/cluster/cluster.py",
        code: `X_scaled = StandardScaler().fit_transform(points[FEATURE_COLUMNS].to_numpy())

min_cluster_size = max(3, len(points) // 20)
hdb_labels = HDBSCAN(min_cluster_size=min_cluster_size).fit_predict(X_scaled)

best_k, best_score, best_labels = None, -1.0, None
for k in k_range:
    labels = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X_scaled)
    score = silhouette_score(X_scaled, labels)
    if score > best_score:
        best_k, best_score, best_labels = k, score, labels`,
      },
      {
        type: "p",
        text: "Clusters are then ranked by mean load fraction and given readable names (Minimum Load through Peak Load), so a run that resolves into two regimes and one that resolves into six use consistent vocabulary. KMeans settled on k=2 for 194 of 200 runs because the steady points fill the load range almost continuously. HDBSCAN found 2 to 5 regimes and correctly left fuel-shift and runback plateaus out of the load bands.",
      },
      { type: "h2", text: "Limits" },
      {
        type: "p",
        text: "This is a simplified model built to generate realistic shapes of transient and steady behaviour, not a validated performance or emissions tool. It is a single well-stirred reactor, the combustor starts pre-ignited, and the 0-D NOx and CO values should be read as relative trends rather than compliance-grade figures.",
      },
    ],
  },
  {
    slug: "axc1d",
    title: "AXC1D",
    summary:
      "A 1D meanline axial compressor design tool that predicts off-design performance in seconds, with a guided web workflow for building input decks.",
    date: "2026-09-08",
    readTime: "6 min read",
    category: "Engineering Software",
    tags: ["Python", "FastAPI", "Next.js", "Tailwind", "shadcn/ui"],
    status: "Deployed",
    highlight: "NASA STGSTK method · seconds per sweep",
    deployedUrl: "https://axc1d.vercel.app",
    repoUrl: "https://github.com/fletxcher/axc1d",
    content: [
      { type: "h2", text: "What it does" },
      {
        type: "p",
        text: "AXC1D predicts how a multistage axial compressor performs away from its design point: at different speeds, flows and blade settings. It is a Python implementation of the 1D meanline stage-stacking method from NASA Technical Paper 2020 (1982), STGSTK by Ronald J. Steinke. It trades the cost of 3D CFD for estimates that take seconds, and the method is documented to land within 3 to 5% of test data. It is not a substitute for 3D CFD.",
      },
      { type: "h2", text: "Stage stacking" },
      {
        type: "p",
        text: "The method collapses the 3D blade flow into one meanline at the RMS radius. Each stage is described by a pressure rise curve psi(phi) and an efficiency curve eta(phi), both functions of flow coefficient. Stages are stacked so that each outlet feeds the next inlet, and a mass-flow iteration enforces continuity.",
      },
      {
        type: "ul",
        items: [
          "Read the geometry, blade angles, design points and option flags.",
          "Work out design-point velocity triangles and reference phi, psi and eta for every stage.",
          "Build each stage's eta(phi) and psi(phi) characteristics, applying off-design corrections for flow deviation, blade reset and speed where flagged.",
          "For every case and flow point, step through the stages: look up eta and psi, compute the velocity triangles, then the exit total temperature and pressure, and carry continuity forward.",
        ],
      },
      { type: "h2", text: "Characteristic curves" },
      {
        type: "p",
        text: "Where a stage has no measured curve, the solver builds one around its design point. The efficiency curve falls off quadratically toward stall at 60% of design flow and toward choke at 140%, with efficiency dropping to 90% and 80% of its design value at those limits.",
      },
      {
        type: "code",
        lang: "python",
        filename: "backend/services.py",
        code: `def cseta(self):
    """Stage adiabatic efficiency curve vs. flow coefficient."""
    phi_stall_fraction = 0.6
    phi_choke_fraction = 1.4
    for i in range(self.nsta):
        phi_d, eta_d = self.phiref[i], self.etaref[i]
        phi_s, phi_c = phi_d * phi_stall_fraction, phi_d * phi_choke_fraction
        eta_s, eta_c = 0.9 * eta_d, 0.8 * eta_d
        ...
                if phi <= phi_d:
                    xx = min(1.0, max(0.0, (phi_d - phi) / (phi_d - phi_s)))
                    eta = eta_d - (eta_d - eta_s) * xx ** 2
                else:
                    xx = min(1.0, max(0.0, (phi - phi_d) / (phi_c - phi_d)))
                    eta = eta_d - (eta_d - eta_c) * xx ** 2`,
      },
      { type: "h2", text: "Architecture" },
      {
        type: "p",
        text: "The solver lives in a FastAPI service with Pydantic schemas, and a Next.js 16 workspace talks to it. The frontend posts an input deck to the solve endpoint and renders the results it gets back. The request and response shapes are defined once on each side and kept in sync.",
      },
      {
        type: "code",
        lang: "python",
        filename: "backend/services.py",
        code: `def run_analysis(cfg: AnalysisConfig) -> AnalysisResults:
    """Full stage-stacking performance sweep."""
    start = time.perf_counter()
    sweep = Solver().run(api_config_to_solver_dict(cfg))
    runtime_ms = round((time.perf_counter() - start) * 1000)
    return _map_sweep_to_results(sweep, cfg, runtime_ms)`,
      },
      { type: "h2", text: "The workspace" },
      {
        type: "p",
        text: "An input deck for a compressor has a lot of numbers, so the frontend breaks it into a seven-step guided workflow: parameters, deviation flags and units, gas properties, per-stage geometry, efficiency and bleed tables, characteristic curve points, and a review step with readiness checks before you run. Steps can be revisited in any order, and the deck and last results persist in the browser.",
      },
      {
        type: "p",
        text: "The results page shows compressor and efficiency maps with one line per case, a per-stage explorer of outlet total pressure and temperature, and the full operating-point table, with JSON, CSV and text export.",
      },
      { type: "h2", text: "Limits" },
      {
        type: "p",
        text: "A meanline model only knows what its empirical correlations know, so it is a fast tool for exploring a design space and narrowing candidates, not a final answer. Persisted runs live in an in-process store, which is the one place a database would slot in later.",
      },
    ],
  },
  {
    slug: "raven",
    title: "Raven",
    summary:
      "A live aircraft globe whose forecasts correct themselves as they are scored, with per-flight fuel, emissions and punctuality estimates.",
    date: "2026-11-27",
    readTime: "7 min read",
    category: "Continual Learning",
    tags: ["Python", "FastAPI", "Next.js", "MapLibre", "Cantera", "PostgreSQL"],
    status: "Open source",
    highlight: "Test-time adaptation · live OpenSky feed",
    deployedUrl: null,
    repoUrl: "https://github.com/fletxcher/raven",
    content: [
      { type: "h2", text: "What it is" },
      {
        type: "p",
        text: "Raven is a live globe of aircraft over the contiguous US. Every flight is a dot coloured by altitude; click one and the map zooms in, follows it smoothly between feed updates and draws its forecast path. Underneath is a pipeline that predicts where each aircraft will be, scores itself against what actually happened, and adjusts.",
      },
      { type: "h2", text: "Forecasts that adapt" },
      {
        type: "p",
        text: "The base model is a constant-velocity forecast at 30, 60 and 120 seconds. On its own it is blind to manoeuvres and to anything systematic in how the fleet is moving. So I wrapped it in a test-time adaptation layer: every forecast is stored, and when the true position arrives after the target time, the error becomes a training signal. This is delayed supervision, with no labels needed beyond waiting.",
      },
      {
        type: "p",
        text: "The correction is learned in each aircraft's own frame (along-track and cross-track), scaled by distance flown, at two speeds. A slow global correction per horizon absorbs fleet-wide shift, and a fast per-aircraft correction picks up that plane's current manoeuvre. Updates are Huber-clipped so a single sharp turn cannot drag the correction around.",
      },
      {
        type: "code",
        lang: "python",
        filename: "adaptation/tta.py",
        code: `def _correction(self, icao: str, h: int) -> tuple[float, float]:
    g = self.s.global_theta[h]
    a = self.s.per_aircraft.get((icao, h), (0.0, 0.0))
    c = [max(-self.max_frac, min(self.max_frac, g[i] + a[i])) for i in range(2)]
    return c[0], c[1]`,
      },
      {
        type: "p",
        text: "A Page-Hinkley detector watches the normalised base error and flags drift, so the system can tell when the traffic it is predicting has changed character.",
      },
      {
        type: "code",
        lang: "python",
        filename: "adaptation/tta.py",
        code: `def update(self, x: float) -> bool:
    self.n += 1
    self.mean += (x - self.mean) / self.n
    self.cum += x - self.mean - self.delta
    self.cum_min = min(self.cum_min, self.cum)
    drift = (self.cum - self.cum_min) > self.threshold
    if drift:
        self.n, self.mean, self.cum, self.cum_min = 0, 0.0, 0.0, 0.0
    return drift`,
      },
      { type: "h2", text: "How well does it work?" },
      {
        type: "p",
        text: "Modestly, and I would rather say so. Replayed over 24 minutes of recorded traffic, adaptation beats the baseline by about 2% at each horizon. I also tried adding a turn-rate feature, measured that it made things worse, and dropped it.",
      },
      { type: "h2", text: "Fuel, emissions and punctuality" },
      {
        type: "ul",
        items: [
          "Jet emissions come from the ICAO Engine Emissions Databank (via OpenAP), extended to cruise with Boeing Fuel Flow Method 2.",
          "Turboprops, helicopters and piston engines use a Cantera combustor model calibrated against turbofans, and are labelled low confidence. On 20 turbofans the fit had never seen, NOx was typically within 1.3x and CO within 1.4x, though the worst tenth can be several times off.",
          "On-time probability comes from a model trained on 12 months of US DOT data. On a month it never saw it reaches an AUC of 0.69, covering only the 12 US reporting carriers.",
          "Aircraft details come from the FAA registry and OpenSky's aircraft database, with owner names and addresses deliberately not imported.",
        ],
      },
      {
        type: "p",
        text: "Roughly 57% of aircraft in a US snapshot get a fuel model. Newer engines such as the A320neo and 737 MAX read 15 to 35% below published burn rates, so those numbers are lower bounds.",
      },
      { type: "h2", text: "Architecture" },
      {
        type: "p",
        text: "A FastAPI backend polls OpenSky, runs the forecasting and adaptation, and serves the estimators. A Next.js 16 frontend with shadcn/ui and MapLibre draws the globe. Data lives in SQLite today, with PostgreSQL schemas and a migration script ready. OpenSky's free tier allows 400 credits a day, so with no account the feed refreshes about every 16 minutes, and the app says so when it hits the limit instead of failing silently.",
      },
      { type: "h2", text: "Status" },
      {
        type: "p",
        text: "Raven runs locally but is not deployed. The backend assumes a persistent filesystem and runs the poller as a background loop, which does not survive serverless hosting, so finishing the move to PostgreSQL and running the poller as an always-on worker are the open steps.",
      },
    ],
  },
  {
    slug: "breakpoint",
    title: "BreakPoint",
    summary:
      "A physics-informed neural network that predicts the stress-strain curve of a 3D-printed part from four print settings.",
    date: "2026-04-19",
    readTime: "5 min read",
    category: "Physics-Informed ML",
    tags: ["PyTorch", "Streamlit", "Plotly", "Git"],
    status: "Deployed",
    highlight: "R² 0.96 · RMSE 1.95 MPa",
    deployedUrl: "https://breakpoint-ml.streamlit.app/",
    repoUrl: "https://github.com/fletxcher/breakpoint",
    content: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "How strong a 3D-printed (FDM) part is depends heavily on how it was printed. Infill density, layer height, nozzle temperature and print speed all change the stress-strain curve, and the only way to measure it is to print a specimen and break it. BreakPoint predicts the whole curve from those four parameters.",
      },
      { type: "h2", text: "A small dataset needs physics" },
      {
        type: "p",
        text: "I only had tensile tests for five print configurations (100 samples), far too little for a plain neural network to learn sensible behaviour between them. So the model is told the physics: stress is zero at zero strain, stress never decreases as strain increases, and stress is never negative. These constraints are added to the loss and enforced during training.",
      },
      {
        type: "code",
        lang: "python",
        filename: "src/architecture.py",
        code: `def physics_loss(self, x_bc, x_mono, lambda_bc=0.1, lambda_mono=0.1, lambda_pos=0.1):
    # boundary condition: stress(strain = 0) = 0
    l_bc = (self.forward(x_bc) ** 2).mean()

    # monotonicity: d(stress)/d(strain) >= 0
    x_mono = x_mono.requires_grad_(True)
    stress = self.forward(x_mono)
    grad = torch.autograd.grad(stress.sum(), x_mono, create_graph=True)[0]
    l_mono = torch.relu(-grad[:, -1]).mean()  # last column is strain

    # non-negativity: stress >= 0
    l_pos = torch.relu(-stress).mean()

    return lambda_bc * l_bc + lambda_mono * l_mono + lambda_pos * l_pos`,
      },
      {
        type: "p",
        text: "The monotonicity term is the interesting one: it uses autograd to take the derivative of the network's output with respect to strain, then penalises any negative slope.",
      },
      { type: "h2", text: "Model and training" },
      {
        type: "p",
        text: "The network is a 4-layer MLP with SELU activations that takes the four print parameters plus a strain value and returns a stress in MPa. It is trained with AdamW and a plateau scheduler, and the total loss is the MSE against measured stress plus the physics terms above. To stop it memorising five configurations, I add Gaussian noise to the print parameters during training and clamp them to their valid ranges.",
      },
      {
        type: "code",
        lang: "python",
        filename: "src/train.py",
        code: `data_loss = criterion(preds, y_batch)
phys_loss = model.physics_loss(x_bc, x_mono)

# total loss = data loss + physics loss
loss = data_loss + phys_loss
loss.backward()`,
      },
      { type: "h2", text: "Results" },
      {
        type: "p",
        text: "On held-out data the model reaches a validation R² of 0.96 with an RMSE of 1.95 MPa, and predicts peak tensile stress within 8.5% on average. It is deployed as a Streamlit app where you set the four print parameters and get the predicted curve.",
      },
    ],
  },
  {
    slug: "ignition-net",
    title: "Ignition-Net",
    summary:
      "A small neural network that replaces a combustion solver, predicting adiabatic flame temperature about 1000× faster.",
    date: "2026-06-22",
    readTime: "5 min read",
    category: "Surrogate Modelling",
    tags: ["PyTorch", "Cantera", "scikit-learn", "Git"],
    status: "Open source",
    highlight: "R² 0.99 · ~1000× faster",
    deployedUrl: null,
    repoUrl: "https://github.com/fletxcher/ignition-net",
    content: [
      { type: "h2", text: "Motivation" },
      {
        type: "p",
        text: "Combustion calculations with a detailed reaction mechanism are accurate but slow. A single Cantera equilibrium solve takes about a second, which makes large parameter sweeps or real-time use impractical. Ignition-Net is a surrogate: a lightweight MLP that predicts adiabatic flame temperature from initial temperature, pressure and equivalence ratio in under a millisecond.",
      },
      { type: "h2", text: "Generating the training data" },
      {
        type: "p",
        text: "There is no dataset for this, so I made one. I swept a full grid of 25 values for each input (400 to 1000 K, 5 to 40 atm, equivalence ratio 0.5 to 2.0) and solved each point with Cantera using the JetSurF 2.0 mechanism. That gives 15,625 samples.",
      },
      {
        type: "code",
        lang: "python",
        filename: "src/dataset.py",
        code: `temperatures = np.linspace(400.0, 1000.0, num=25)  # K
pressures    = np.linspace(5.0,   40.0,   num=25)  # atm
phis         = np.linspace(0.5,   2.0,    num=25)  # equivalence ratio

variables = itertools.product(temperatures, pressures, phis)
for t0, p_atm, phi in tqdm(variables, total=25**3):
    aft = compute_adiabatic_flame_temperature(
        t0=t0, p_atm=p_atm, phi=phi,
        fuel=fuel, oxidizer=oxidizer, mechanism=mechanism,
    )
    data.append({"t0": t0, "p_atm": p_atm, "phi": phi, "aft": aft})`,
      },
      { type: "h2", text: "The model" },
      {
        type: "p",
        text: "The network is deliberately tiny: three linear layers with ReLU activations. Inputs are standardised with a scaler fit on the training split and saved alongside the weights so that inference applies the same transform.",
      },
      {
        type: "code",
        lang: "python",
        filename: "src/architecture.py",
        code: `class IgnitionNet(nn.Module):
    def __init__(self, input_dims, output_dims):
        super().__init__()
        self.model = nn.Sequential(
            nn.Linear(input_dims, 32),
            nn.ReLU(),
            nn.Linear(32, 32),
            nn.ReLU(),
            nn.Linear(32, output_dims),
        )

    def forward(self, x):
        return self.model(x)`,
      },
      { type: "h2", text: "Results" },
      {
        type: "ul",
        items: [
          "R² of 0.99 on held-out data.",
          "Roughly 1000× faster than the direct simulation: seconds of solver time become milliseconds.",
          "Errors are largest at very lean and very rich mixtures, where the temperature surface is steepest.",
        ],
      },
      { type: "h2", text: "Limitations" },
      {
        type: "p",
        text: "A surrogate is only trustworthy inside the region it was trained on. Ignition-Net is valid for the input ranges above and for the single surrogate fuel it was trained with; extrapolating beyond that is unreliable.",
      },
    ],
  },
]

// oldest to newest
export const projects: Project[] = [...allProjects].sort((a, b) =>
  a.date.localeCompare(b.date)
)

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
