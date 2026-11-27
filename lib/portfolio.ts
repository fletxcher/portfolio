// Single source of truth for portfolio content.

export const profile = {
  name: "Fletcher Giddens",
  role: "Data Science Student",
  school: "University of Central Florida",
  tagline:
    "I build machine learning models for engineering problems, from physics-informed neural networks and combustion surrogates to AI agents that run real solvers. Currently a Combustion R&D intern at Siemens Energy.",
  email: "fletxcher@gmail.com",
  github: "https://github.com/fletxcher",
}

export const stats = [
  {
    label: "GPA",
    value: "3.7",
    delta: "B.S.",
    note: "Data Science, UCF",
    sub: "Expected May 2027",
  },
  {
    label: "Rig Data Turnaround",
    value: "99.2%",
    delta: "faster",
    note: "Days down to minutes",
    sub: "Adopted by 15+ engineers & managers",
  },
  {
    label: "Surrogate Speedup",
    value: "~1000×",
    delta: "R² 0.99",
    note: "Ignition-Net vs. direct simulation",
    sub: "Seconds down to milliseconds",
  },
  {
    label: "Resumes Processed",
    value: "500+",
    delta: "< 3 hrs",
    note: "LLM parsing and ranking pipeline",
    sub: "Structured into Oracle DB",
  },
]

// Headline metrics from the three projects and the Siemens classifier.
export const modelMetrics = [
  { model: "Ignition-Net (R²)", value: 0.99 },
  { model: "BreakPoint (R²)", value: 0.96 },
  { model: "Rig classifier (recall)", value: 0.84 },
  { model: "Rig classifier (window F1)", value: 0.7 },
]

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

export const projects: Project[] = [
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
    deployedUrl: null,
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
