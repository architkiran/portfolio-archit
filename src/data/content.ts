export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  github: string
  featured?: boolean
  /** Headline number shown large on the home-page panel */
  metric?: { value: string; label: string }
}

export interface Experience {
  company: string
  role: string
  period: string
  bullets: string[]
}

export interface Education {
  school: string
  degree: string
  period: string
  description: string
}

export interface SkillGroup {
  category: string
  skills: string[]
}

// Ordered by strength for Data Analyst / Data Engineer roles.
// The first 3 are featured; the home page shows the featured ones plus the next 2. All appear on /projects.
export const projects: Project[] = [
  {
    id: 1,
    title: "Payments & Interchange Economics: Margin Leakage Investigation",
    description:
      "Identified $141K in annual margin leakage across a $130M payments portfolio by running variance analysis on interchange spreads for 220 merchants, card networks, and MCC tiers in PostgreSQL, and proposed a segment-level repricing strategy in a 3-page Power BI dashboard.",
    tags: ["PostgreSQL", "Power BI", "Payments", "Financial Analytics", "Pricing Strategy"],
    github: "https://github.com/architkiran/payments-interchange-economics",
    metric: { value: "$141K", label: "annual margin leakage identified" },
    featured: true,
  },
  {
    id: 2,
    title: "Position Break Intelligence System",
    description:
      "Surfaced $8.1M in unreconciled exposure by validating PMS and custodian feeds and classifying 1,560 position-days by severity. Delivered a 3-page Power BI dashboard that flagged unallocated corporate action adjustments as the top break type for immediate audit.",
    tags: ["Python", "SQL", "Power BI", "Fintech", "Reconciliation"],
    github: "https://github.com/architkiran/Position-break-intelligence",
    metric: { value: "$8.1M", label: "unreconciled exposure surfaced" },
    featured: true,
  },
  {
    id: 3,
    title: "KPI Trust Dashboard: Metric Reconciliation",
    description:
      "Reconciled Finance (payments-based) and Growth (item-plus-freight) revenue across 614 days and R$15.7M of Olist orders in DuckDB SQL. The 44% of days that disagreed totaled only R$5.8K (0.04%), so I defined a canonical metric and built a Streamlit drilldown dashboard.",
    tags: ["DuckDB", "SQL", "Streamlit", "Data Quality", "Metric Governance"],
    github: "https://github.com/architkiran/Metric-reconciliation-dashboard-debugging",
    metric: { value: "0.04%", label: "of revenue behind 44% of mismatched days" },
    featured: true,
  },
  {
    id: 4,
    title: "Data Trust Layer",
    description:
      "Data quality and incident detection over real public data: SEC EDGAR filings, ECB euro FX rates, and US Treasury FiscalData. Scheduled collectors land data in PostgreSQL, ten automated data-contract checks run on every refresh, and each incident names the likely cause, the table owner, and the downstream assets affected, using dbt lineage.",
    tags: ["Python", "PostgreSQL", "dbt", "FastAPI", "Docker", "Data Quality"],
    github: "https://github.com/architkiran/DataTrustAnalysis",
    metric: { value: "10", label: "automated data-contract checks" },
  },
  {
    id: 5,
    title: "AWS Financial Data Pipeline",
    description:
      "Batch pipeline for card-style transactions. S3, Lambda, Step Functions, and Glue clean, validate, PII-protect, and model daily files into a star schema published as Parquet for Athena, defined in Terraform. 190 automated tests, including a ground-truth check that quarantines exactly the 250 injected defects and duplicates. Tested locally and against mocked AWS; the Terraform has not yet been applied to a live account.",
    tags: ["Python", "AWS", "Glue", "Athena", "Terraform", "Data Modeling"],
    github: "https://github.com/architkiran/aws-financial-data-pipeline",
    metric: { value: "190", label: "automated tests" },
  },
  {
    id: 6,
    title: "Real-Time Stock & Crypto Trade Pipeline",
    description:
      "Serverless streaming pipeline: live trades from three market-data APIs flow through Kinesis, are validated against a written data contract, land in a bronze, silver, and gold S3 lake, and are served through Athena and Streamlit. A deliberate break-it phase found and fixed 21 bugs, each pinned by a regression test. The nightly quality gate passed 126 of 126 checks over 42 days of data.",
    tags: ["Python", "Kinesis", "Lambda", "Glue", "Athena", "Terraform"],
    github: "https://github.com/architkiran/realtime-stock-data-pipeline",
    metric: { value: "21", label: "bugs found, fixed, and regression-tested" },
  },
  {
    id: 7,
    title: "CityPulse: NYC Taxi Demand Forecasting",
    description:
      "Forecasts yellow-taxi pickups 30 and 60 minutes ahead across 76 NYC zones on 39.6M validated 2024 trips, then tests the forecasts in a fleet repositioning simulator. Tuned LightGBM roughly halves the error of a seasonal-naive baseline (WAPE 16.5% vs 32.8%), with calibrated prediction intervals and a Streamlit dashboard.",
    tags: ["Python", "LightGBM", "DuckDB", "Forecasting", "Streamlit"],
    github: "https://github.com/architkiran/CityPulse",
    metric: { value: "39.6M", label: "validated 2024 trips modeled" },
  },
  {
    id: 8,
    title: "Retail Sales Data Warehouse",
    description:
      "Batch pipeline that turns two years of messy UCI Online Retail transactions (~1M rows) into a validated star schema: explicit handling of cancellations, non-product codes and missing customers, 20 data-quality checks that gate the load, Parquet to DuckDB, and a SQL semantic layer answering business questions.",
    tags: ["Python", "SQL", "DuckDB", "Data Modeling", "Data Quality"],
    github: "https://github.com/architkiran/retail-sales-warehouse",
    metric: { value: "~1M", label: "rows modeled into a validated star schema" },
  },
  {
    id: 9,
    title: "BNPL Under the Microscope",
    description:
      "End-to-end analysis of Klarna's post-IPO collapse and the buy-now-pay-later debt cycle: ingested market data via yfinance and CFPB/NY Fed reports, modeled delinquency and phantom-debt risk, benchmarked KLAR vs AFRM/PYPL/SQ, and published a 6-section Streamlit dashboard with 15+ Plotly charts.",
    tags: ["Python", "Plotly", "Streamlit", "Fintech", "Market Analysis"],
    github: "https://github.com/architkiran/bnpl-analysis",
    metric: { value: "41%", label: "BNPL users who missed a payment in 2025" },
  },
  {
    id: 10,
    title: "Manufacturing Quality Analytics Dashboard",
    description:
      "Cleaned a 100K-row manufacturing dataset through an 8-step Python pipeline, identified a 9.7pp machine defect spread, and built a 3-page Power BI dashboard with DAX measures tracking OEE, scrap cost, and maintenance signals.",
    tags: ["Python", "Power BI", "DAX", "SQL", "Manufacturing Analytics"],
    github: "https://github.com/architkiran/Manufacturing-analytics",
    metric: { value: "9.7pp", label: "machine defect spread found" },
  },
  {
    id: 11,
    title: "MBTA Transit Performance Analytics",
    description:
      "Analysis of Boston MBTA transit performance with PostgreSQL and Python, with BigQuery and Power BI reporting for service reliability.",
    tags: ["PostgreSQL", "Python", "BigQuery", "Power BI", "Transit Analytics"],
    github: "https://github.com/architkiran/mbta-transit-analytics",
  },
  {
    id: 12,
    title: "Corporate Financial Intelligence Dashboard",
    description:
      "Automated financial data collection for 30+ public companies via Python APIs, computed 10+ KPIs (P/E, ROE, margins), and built interactive Plotly visualizations for executive-level trend analysis.",
    tags: ["Python", "Plotly", "APIs", "Financial Analytics", "KPI"],
    github: "https://github.com/architkiran/financial-performance-dashboard",
    metric: { value: "30+", label: "public companies tracked" },
  },
  {
    id: 13,
    title: "Live Traffic Data Analytics (PySpark)",
    description:
      "Engineered distributed PySpark and SQL pipelines processing 2M+ real-time traffic records, performing EDA and anomaly detection to uncover congestion patterns and improve route efficiency by 18%.",
    tags: ["PySpark", "Python", "SQL", "Big Data", "Streaming Analytics"],
    github: "https://github.com/architkiran/Live-Traffic-Data-Analysis",
    metric: { value: "2M+", label: "real-time records processed" },
  },
  {
    id: 14,
    title: "ATLAS: Career Intelligence System",
    description:
      "Private career-intelligence system for international graduates. It discovers early-career data roles across the US, Canada, the UK, and Australia from public ATS feeds, checks posting-time and sponsorship evidence, and ranks roles against a private profile. Runs on scheduled GitHub Actions at zero cost.",
    tags: ["Python", "GitHub Actions", "Data Pipelines", "ETL"],
    github: "https://github.com/architkiran/ATLAS",
  },
  {
    id: 15,
    title: "RecipeRAG: Retrieval-Augmented Recipe Assistant",
    description:
      "Chatbot that answers natural-language recipe questions with semantic search: LangChain retrieval over PostgreSQL + pgvector, local MiniLM embeddings, an OpenAI-compatible LLM, and a Streamlit chat UI. It covers the same retrieval-and-routing problem as my BU Spark chatbot work.",
    tags: ["Python", "LangChain", "PostgreSQL", "pgvector", "RAG"],
    github: "https://github.com/architkiran/RecipeRAG",
  },
  {
    id: 16,
    title: "TasteDNA: Hybrid Movie Recommender",
    description:
      "Hybrid movie recommendation engine on MovieLens 32M, with cold-start research and a Streamlit app. In progress.",
    tags: ["Python", "Recommender Systems", "Streamlit", "MovieLens"],
    github: "https://github.com/architkiran/TasteDNA",
  },
  {
    id: 17,
    title: "EchoTrace: Audio Deepfake Detection",
    description:
      "Audio deepfake forensics engine trained and evaluated on the ASVspoof dataset.",
    tags: ["Python", "Machine Learning", "Audio", "ASVspoof"],
    github: "https://github.com/architkiran/EchoTrace",
  },
  {
    id: 18,
    title: "GENESIS: Autonomous Civilization Simulator",
    description:
      "Local-first browser game where an autonomous civilization gathers, trades, builds, and remembers while you observe, inspect, and intervene. Deterministic engine with invariant tests, a live observatory of world metrics, and Playwright end-to-end tests.",
    tags: ["TypeScript", "Simulation", "Vite", "Playwright"],
    github: "https://github.com/architkiran/GENESIS",
  },
  {
    id: 19,
    title: "Boston-Area Price & Crime Prediction",
    description:
      "A data-driven decision support project analyzing crime rates and housing rent trends to help newcomers and residents make safer, more informed choices in the Boston metro area.",
    tags: ["Python", "Machine Learning", "Regression", "EDA", "Data Analysis"],
    github: "https://github.com/HarshaBeth/Boston-Area-Price-and-Crime-Prediction",
  },
  {
    id: 20,
    title: "Music Review Rating Prediction",
    description:
      "Predicts reviewer ratings (1 to 5) of music releases using metadata and text features. Multi-class classification project evaluated with Macro F1 Score on Kaggle.",
    tags: ["Python", "scikit-learn", "NLP", "Classification", "Kaggle"],
    github: "https://github.com/architkiran/MusicRatingPrediction",
  },
  {
    id: 21,
    title: "EV Charging Network Resilience",
    description:
      "Research-backed project strengthening India's EV charging infrastructure by analyzing OCPP protocol vulnerabilities and proposing resilient, secure deployment frameworks. Won the Best Project Award at national level.",
    tags: ["Security", "OCPP", "Infrastructure Analytics", "Research"],
    github: "https://github.com/architkiran/Safeguarding-Bharat-s-EV-Charging-Networks-Through-OCPP-Protocol-Resilience-",
  },
  {
    id: 22,
    title: "Blockchain-based E-Voting System",
    description:
      "Engineered a secure, transparent, and tamper-resistant e-voting system using blockchain to support integrity, auditability, and public trust in digital elections.",
    tags: ["Blockchain", "Security", "Node.js", "Smart Contracts"],
    github: "https://github.com/architkiran/Blockchain-Based-Voting-",
  },
  {
    id: 23,
    title: "Post-Quantum IoT Framework",
    description:
      "Designed a secure IoT communication framework resilient to quantum-era attacks by integrating post-quantum cryptography (CRYSTALS-Kyber) while optimizing for resource-constrained devices.",
    tags: ["IoT", "Post-Quantum Cryptography", "Security", "Embedded Systems"],
    github: "https://github.com/architkiran/Post-Quantum-Communication-framework-for-IOT-Devices",
  },
]

export const experience: Experience[] = [
  {
    company: "BU Spark",
    role: "Data Analyst",
    period: "Jan 2026 – May 2026",
    bullets: [
      "Diagnosed intent misclassifications through root-cause error analysis across a 200-query validation dataset, redesigning semantic detection logic to optimize chatbot query routing accuracy",
      "Built an automated Pandas workflow to validate 5,000+ support tickets, reducing invalid category tags from 42% to under 12% and cutting downstream compute costs by 40%",
      "Analyzed resolution bottlenecks across ~5,000 tickets in SQL and Pandas, finding that misrouted tier-1 triage steps drove 65% of resolution delays, and built Power BI dashboards that helped stakeholders prioritize automated agent routing rules",
    ],
  },
  {
    company: "Millicent Technologies",
    role: "Data Analyst Intern",
    period: "Jan 2025 – Jul 2025",
    bullets: [
      "Cut reporting turnaround by 30% and enabled same-day data availability across 3 business units by diagnosing recurring pipeline ingestion delays in 100K+ daily records and redesigning the workflow with engineering and operations leads",
      "Built 8 Tableau and Excel dashboards adopted by 1,200+ users, consolidating scattered KPI requests into a single source of truth for data quality and engagement tracking",
      "Aligned conflicting KPI definitions across 3 business units by leading requirements sessions with 5 cross-functional stakeholders, creating one governance standard",
    ],
  },
]

export const education: Education[] = [
  {
    school: "Boston University",
    degree: "Master of Science, Computer Science",
    period: "Sep 2025 – Jan 2027 (Expected)",
    description:
      "Coursework in algorithms, distributed systems, applied data science, cloud computing, and data engineering at scale. Projects focus on data pipelines, data quality, and predictive analytics.",
  },
  {
    school: "Ramaiah Institute of Technology",
    degree: "Bachelor of Engineering, Computer Science & Engineering",
    period: "Dec 2021 – Jun 2025",
    description:
      "Built a foundation in data structures, operating systems, networks, and blockchain. Led projects in IoT security, traffic data analysis, and post-quantum frameworks. Received the Best Project Award.",
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: "Analytics & Statistics",
    skills: ["SQL", "Python", "Pandas", "NumPy", "R", "Excel", "Statistical Analysis", "A/B Testing", "Hypothesis Testing", "EDA", "Predictive Analytics", "Forecasting"],
  },
  {
    category: "BI & Visualization",
    skills: ["Power BI", "Tableau", "DAX", "Looker", "Plotly", "Streamlit", "Dashboard Development", "Reporting Automation"],
  },
  {
    category: "Databases & Cloud",
    skills: ["PostgreSQL", "MySQL", "DuckDB", "BigQuery", "Snowflake", "Redshift", "Databricks", "AWS", "GCP"],
  },
  {
    category: "Data Engineering",
    skills: ["ETL/ELT Pipelines", "PySpark", "dbt", "AWS Glue", "Athena", "Kinesis", "Terraform", "Docker", "Data Modeling", "Data Quality Checks"],
  },
  {
    category: "Tools & Methods",
    skills: ["Git", "Jira", "REST APIs", "Data Validation", "Data Reconciliation", "Technical Documentation", "Data Storytelling"],
  },
]

export const contact = {
  email: "architkiran@gmail.com",
  linkedin: "https://linkedin.com/in/archit-kiran-kumar-403610243",
  github: "https://github.com/architkiran",
}
