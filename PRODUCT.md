# PRODUCT.md — Positioning and flow brief

Read this before writing any UI or copy. Real content only: never invent metrics, testimonials, logos or employers.

## Who this is for

**Owner:** Khushal Singh, Leeds, UK. MSc Precision Medicine: Genomic Data Science (University of Leeds, 2024–2025). UK Graduate Visa valid until 20 Feb 2028.

**Target roles (in priority order):**
1. Bioinformatics Engineer (junior)
2. Data Engineer (junior)
3. Analytics Engineer
4. DataOps Engineer

**Positioning thesis:** an engineer who builds reproducible pipelines where biology and data engineering meet: Snakemake and Nextflow workflows that are benchmarked and tested, feeding modelled, tested warehouses (dbt, Dagster, PostgreSQL).

Draft hero line (refine, keep the specificity):
> Bioinformatics & data engineer. I build reproducible genomics pipelines and the tested data platforms they feed.

## Visitor personas

| Persona | Time on site | What they need to see |
|---|---|---|
| Technical recruiter | ~6 seconds | Role titles, location and visa, a resume PDF one click away, recognisable tools (Snakemake, Nextflow, dbt, Airflow, PySpark, Docker) |
| Engineering lead / hiring manager | ~3 minutes | One project they can inspect deeply: architecture, a trade-off, how it is verified, honest limits, the repo |

## Flagship projects (3 + 1)

1. **AMR for Beginners: sewage resistome data platform** — Nextflow (DSL2) → fastp, KMA vs ~3,200 ResFinder genes → PostgreSQL → dbt → Dagster, Docker Compose, GitHub Actions. ~50 dbt tests, 6 Dagster asset checks, DB constraints. Recovers a planted rising carbapenemase trend (blaOXA-48, blaNDM-1) on 12 synthetic spike-in samples (3 sites × 4 months). ENA mode for real data. Bridges bio + DE: the lead flagship. Repo: `amr-for-beginners` (currently private; must be public before launch, otherwise no repo link).
2. **Germline variant calling & ClinVar triage** — Snakemake, bwa-mem2, GATK HaplotypeCaller + bcftools, hap.py vs GIAB HG002 chr20 (~11.8×) with stratifications, SnpEff + ClinVar + gnomAD, rule-based triage in a tested Python package (63 unit tests). SNV F1 95.0% (GATK), 94.6% (bcftools); indel F1 81.8% (GATK). ~27 min on a laptop, single HTML report. Not for clinical use. Repo: `clinvar-snakemake-pipeline`.
3. **Longitudinal gut resistome, Dhaka (MSc dissertation, published)** — Snakemake on Slurm (AIRE HPC), ~200 GB paired-end Illumina, 111 stool samples, extending to 186 samples / 62 volunteers. Kraken2/Bracken, MetaPhlAn4, AMR++. Median Shannon +0.21 (p = 0.0025). Paper: Singh & Mitra (2026), MDPI Microorganisms, doi:10.3390/microorganisms14030527. Link the paper; no public repo.
4. **Venetoclax resistance RNA-seq (HBL-2)** — Trim Galore → Salmon (GENCODE v44) → tximport → DESeq2 (apeglm) → clusterProfiler on ARC4 HPC; public data PRJNA477352, 3 vs 3. BCL2 ~5× lower in resistant cells, near loss of PMAIP1 (NOXA), MCL1 unchanged. Repo: `RNA-seq-Analysis-of-Venetoclax-Resistance-in-Mantle-Cell-Lymphoma-HBL-2-Cells`.

**Secondary (compact list, not flagships):** ChIP-seq pipeline (Snakemake/SLURM, synthetic test data only, say so), Gut microbiome & colon ageing (GSE278548), Retail intelligence dashboard (SQLite/Streamlit, ABC analysis), DNA promoter classifier.

**Excluded:** transcriptomics-biomarker-pipeline (synthetic data with AUC 1.000 invites doubt), tutorial/training repos.

## Experience (for About / timeline)
- Data Engineer, Alfa Masons Pvt. Ltd., India (6 months): Python, PySpark, Airflow ETL, >10 GB/day, manual prep time −45%.
- Data Analyst Intern, Paper Town Capitals, India (1 yr 2 mo): near-real-time market data pipelines (memory −60%), SQL, Power BI.

## Six-part section flow (home page)
1. Floating pill nav + framed hero (name, "Open to roles" dot, Projects / Lab / Notes / About, Resume PDF button; thesis; CTAs "Open the lab" and "GitHub").
2. Selected work: 4 flagship case studies, alternating 60/40 visual/text. Each: problem headline, one named trade-off, one real metric, tags, links to deep-dive and repo.
3. Interactive lab: pipeline DAG (React Flow) + DuckDB-WASM SQL over AMR gold marts + IGV.js on ClinVar chr20 variants. Lazy-mounted, fixed height.
4. Engineering currency: GitHub activity and pinned repos fetched at build time with static fallback.
5. Stack bento grouped by layer: Workflow & orchestration · Omics & bioinformatics · Data platform & warehouse · Reproducibility & CI. Each tool links to the project that used it.
6. About + contact: short human bio, publication, ORCID (to be supplied), GitHub, LinkedIn, copy-email button, 90-day learning roadmap.

## Case-study page template
Problem (biological/business, not tool-first) → Architecture (diagram) → Decisions (risk, rejected alternative, accepted trade-off) → Verification (exact commands, dataset accession, expected output, a failure case caught) → Results → Authorship & limits (what I built, what AI helped with and how I checked it, maintenance status, not implemented / not verified).

## Non-goals
No login, no blog routes without posts, no testimonials, no client logos, no skill percentage bars, no fake metrics, no "passionate" copy.

## Open items for Khushal
- ORCID iD.
- Make `amr-for-beginners` public (or accept no repo link).
- Final resume PDF to serve at /resume.pdf (the master resume has a "To confirm" section to resolve first).
