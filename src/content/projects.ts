// Project content. Every number comes from PRODUCT.md, the resume or the linked repo README. Do not invent.
const gh = (r: string) => `https://github.com/khushalsingh999267/${r}`;

export interface Decision { title: string; risk: string; rejected: string; accepted: string }
export interface Metric { value: string; label: string; source: string }

export interface Flagship {
  slug: string;
  index: string;
  title: string;
  short: string;
  track: 'Bioinformatics + data engineering' | 'Bioinformatics';
  problem: string;
  tradeoff: string;
  metric: Metric;
  tags: string[];
  stages: string[];
  stripNote?: string;
  repo?: string;
  repoPrivate?: boolean;
  paper?: string;
  // Case-study page
  scope: string;
  decisions: Decision[];
  verify: { lang: string; code: string; note: string };
  results: Metric[];
  findings: string[];
  built: string;
  limits: string[];
  status: string;
}

export const flagships: Flagship[] = [
  {
    slug: 'amr-sewage-platform',
    index: '01',
    title: 'Sewage resistome data platform',
    short: 'AMR for Beginners',
    track: 'Bioinformatics + data engineering',
    problem:
      "Sewage carries a whole city's resistance genes, which makes it a cheap early-warning system for antimicrobial resistance. Turning raw sewage metagenomes into trends people can trust needs a bioinformatics pipeline and a tested warehouse working as one system.",
    tradeoff:
      'Three layers of data-quality checks (Postgres constraints, Dagster asset checks, ~50 dbt tests) instead of QC in notebooks. More setup, but bad data fails loudly before it reaches a chart.',
    metric: { value: '2 / 2', label: 'planted carbapenemase trends recovered (blaOXA-48, blaNDM-1)', source: '12 synthetic spike-in samples · 3 sites × 4 months' },
    tags: ['Nextflow DSL2', 'fastp', 'KMA', 'PostgreSQL', 'dbt', 'Dagster', 'Docker Compose', 'GitHub Actions', 'pytest'],
    stages: ['ENA / spike-in', 'fastp', 'KMA', 'Postgres', 'dbt', 'Dagster'],
    repo: gh('amr-for-beginners'),
    repoPrivate: true,
    scope:
      'A complete, laptop-sized platform: fetch sewage metagenomes (real from ENA, or synthetic with a known answer), align reads to ~3,200 ResFinder genes, load to a modelled Postgres schema, transform with dbt into resistance-gene levels by site over time, and orchestrate it all with Dagster. Not a production surveillance system.',
    decisions: [
      {
        title: 'Dagster over Airflow',
        risk: 'Lineage and data-quality results scattered across tools, so nobody can see which table a failed check affects.',
        rejected: 'Airflow, which schedules tasks rather than the data assets they produce.',
        accepted: "Dagster's asset model maps onto tables and files that should exist, and every dbt test shows up as a visible check. Smaller ecosystem than Airflow.",
      },
      {
        title: 'KMA for alignment',
        risk: 'ResFinder is a redundant database, so general-purpose aligners split reads across near-identical alleles.',
        rejected: 'Bowtie2 or BWA against the gene catalogue.',
        accepted: 'KMA, built for redundant gene databases and used by the Global Sewage Surveillance Project. One more specialist tool to pin and containerise.',
      },
      {
        title: 'Idempotent loader',
        risk: 'Re-running a pipeline step double-counts gene hits.',
        rejected: 'Append-only inserts with manual clean-up.',
        accepted: 'A Python loader proven idempotent by database tests (load twice, same rows). Needs natural keys on every table.',
      },
    ],
    verify: {
      lang: 'bash',
      code: 'git clone https://github.com/khushalsingh999267/amr-for-beginners.git\ncd amr-for-beginners\ndocker compose up --build\n# pipeline container exits 0 when every check passes\n# Dagster UI: http://localhost:3000',
      note: 'Needs Docker, ~4 GB RAM and 5 GB disk. First build 5–10 minutes. A spike-in integration test asserts each gene family is recovered within 20% of the planted truth.',
    },
    results: [
      { value: '~3,200', label: 'ResFinder genes indexed', source: 'pinned ResFinder version' },
      { value: '~50', label: 'dbt data tests', source: 'staging → intermediate → marts' },
      { value: '6', label: 'Dagster asset checks', source: 'QC coverage, read retention, zero-hit samples' },
      { value: '42', label: 'pytest tests', source: 'unit, database and spike-in integration' },
    ],
    findings: [
      "The hospital site's planted rising carbapenemase trend (blaOXA-48, blaNDM-1) is recovered by the marts.",
      'CI runs lint, unit and database tests, a real end-to-end pipeline run and a Docker build on every push.',
      'An ENA mode runs the same chain on a handful of real public sewage metagenomes.',
    ],
    built: 'Designed and built end to end: schema, Nextflow pipeline, loader, dbt models, Dagster assets and checks, CI, and an 11-chapter learning guide.',
    limits: [
      'Subsampled to 200k reads per sample: common genes are found, rare ones will be missed.',
      'FPKM per total fragments is simple; published work often normalises per 16S rRNA reads.',
      'Gene families come from a name rule, not the CARD ontology.',
      'Trends are a slope over a few points, not a significance test.',
    ],
    status: 'Active · Dec 2026',
  },
  {
    slug: 'germline-variant-triage',
    index: '02',
    title: 'Germline variant calling & ClinVar triage',
    short: 'clinvar-snakemake-pipeline',
    track: 'Bioinformatics',
    problem:
      'A clinical-style variant pipeline is only as good as its benchmark. Calls need scoring against a truth set, and the shortlist needs rules a reviewer can read and challenge.',
    tradeoff:
      'Two callers (GATK and bcftools) scored with hap.py on GIAB stratifications instead of trusting one. Double the calling compute, but the error analysis can say where and why calls fail.',
    metric: { value: '95.0%', label: 'SNV F1, GATK HaplotypeCaller', source: 'GIAB HG002 chr20 · 11.8× · NISTv4.2.1 confident regions' },
    tags: ['Snakemake', 'bwa-mem2', 'GATK', 'bcftools', 'hap.py', 'SnpEff', 'ClinVar', 'gnomAD', 'pytest'],
    stages: ['GIAB reads', 'fastp', 'bwa-mem2', 'GATK + bcftools', 'hap.py', 'SnpEff + ClinVar', 'Triage'],
    repo: gh('clinvar-snakemake-pipeline'),
    scope:
      'FASTQ to a benchmarked, annotated and triaged variant list for one GIAB sample on chromosome 20, sized to run on a laptop. The triage is a rule-based filter inspired by ACMG/AMP evidence codes. Not for clinical use.',
    decisions: [
      {
        title: 'Logic in a tested package, not inline scripts',
        risk: 'Metrics, error classification and triage rules buried in Snakemake run blocks with no tests.',
        rejected: 'Inline Python in rules.',
        accepted: 'A typed package (src/cvpipe) with 63 unit tests. More files, but every rule is checkable on its own.',
      },
      {
        title: 'Remote tabix for gnomAD',
        risk: 'Downloading full gnomAD would dwarf the rest of the pipeline.',
        rejected: 'A full gnomAD VCF or VEP cache.',
        accepted: 'Allele frequencies read by remote tabix for the 1,101 candidate sites only. Depends on the remote host being up.',
      },
      {
        title: 'Leave a known flaw unfixed',
        risk: 'Tuning the QC gate on the benchmark sample would overfit it.',
        rejected: 'Adding an allele-balance check tuned on HG002.',
        accepted: 'Documented that low-VAF artefacts reach Tier 2. Worse numbers, honest benchmark.',
      },
    ],
    verify: {
      lang: 'bash',
      code: 'git clone https://github.com/khushalsingh999267/clinvar-snakemake-pipeline\ncd clinvar-snakemake-pipeline\nconda env create -f environment.yml && conda activate cvsm\nmake test         # 63 unit tests\nmake test-run     # 3.9 MB committed test set, ~35 s\nmake run CORES=8  # full chr20 run → results/report/report.html',
      note: 'Linux or WSL2 (x86_64). Every source URL, version and MD5 is pinned and verified on download. CI runs lint, unit tests and the tiny dataset end to end.',
    },
    results: [
      { value: '95.0%', label: 'SNV F1 · GATK', source: 'recall 92.4%, precision 97.8%' },
      { value: '94.6%', label: 'SNV F1 · bcftools', source: 'recall 90.8%, precision 98.8%' },
      { value: '81.8%', label: 'Indel F1 · GATK', source: '70% of truth indels sit in difficult regions' },
      { value: '26 m 50 s', label: 'full run on a laptop', source: 'i5-1145G7, 8 threads, peak RAM 2.74 GB' },
    ],
    findings: [
      'Missed SNVs outside difficult regions have median depth 6 vs 11 for correct calls: depth is the main limit at 11.8×.',
      'Missed indels are 10.9× enriched in homopolymers ≥ 7 bp; in easy sequence GATK indel recall is 93.3%.',
      'Every scorable Tier 2 (predicted LoF) call was a false positive (3 of 3): at low coverage a LoF filter enriches for artefacts, so tiered calls need orthogonal confirmation.',
    ],
    built: 'Designed and built the workflow, the cvpipe package and its tests, the error analysis and the HTML report.',
    limits: [
      'One sample, one chromosome, ~12×. The chr20-only reference has no decoys, which inflates false positives in segmental duplications.',
      'Metrics apply only to GIAB confident regions; real-world error rates are higher.',
      'Generic hard filters (no VQSR), not tuned on this sample.',
      'Triage uses proxies for a handful of ACMG criteria: no gene-disease validity, phenotype or segregation.',
    ],
    status: 'Active · Dec 2026',
  },
  {
    slug: 'dhaka-gut-resistome',
    index: '03',
    title: 'Longitudinal gut resistome in Dhaka',
    short: 'MSc dissertation, published',
    track: 'Bioinformatics',
    problem:
      'Little longitudinal data shows how routine, unregulated antibiotic use affects gut microbiome stability and resistance-gene reservoirs in healthy adults living in high-exposure, low-resource settings like Dhaka.',
    tradeoff:
      'A Snakemake workflow on the AIRE Slurm cluster instead of hand-run batch scripts. More structure upfront, but ~200 GB of reads can be re-run step by step and extended to new samples.',
    metric: { value: '+0.21', label: 'median Shannon diversity change (p = 0.0025)', source: '111 stool samples · ~200 GB paired-end Illumina' },
    tags: ['Snakemake', 'Slurm', 'AIRE HPC', 'Kraken2/Bracken', 'MetaPhlAn4', 'AMR++', 'HUMAnN', 'R vegan'],
    stripNote: 'Snakemake on Slurm · AIRE HPC · peer-reviewed',
    stages: ['Illumina reads', 'QC + host depletion', 'Kraken2 / MetaPhlAn4', 'AMR++', 'Diversity (R)'],
    paper: 'https://doi.org/10.3390/microorganisms14030527',
    scope:
      'MSc dissertation at the University of Leeds (supervisor Dr Suparna Mitra), now extended into a cohort study. Automated QC, host depletion, taxonomic profiling and resistance-gene quantification, with alpha and beta diversity analysis in R.',
    decisions: [
      {
        title: 'Workflow manager on the cluster',
        risk: 'Hundreds of GB of reads processed by ad-hoc scripts that cannot be resumed or audited.',
        rejected: 'Hand-submitted Slurm batch scripts.',
        accepted: 'Snakemake with Slurm submission, so failed jobs re-run alone and new samples slot in. Learning curve for rule-level resource tuning.',
      },
    ],
    verify: {
      lang: 'text',
      code: 'Paper: doi.org/10.3390/microorganisms14030527\nData: 111 stool samples from healthy volunteers in Dhaka (cohort data, not public)',
      note: 'The cohort data are not public, so this project is verified through the peer-reviewed paper rather than a runnable repository.',
    },
    results: [
      { value: '111', label: 'stool samples processed', source: '~200 GB paired-end Illumina' },
      { value: '+0.21', label: 'median Shannon change', source: 'p = 0.0025' },
      { value: '186', label: 'samples in the extension', source: '62 volunteers, longitudinal' },
    ],
    findings: [
      'Unexpected microbiome resilience in antibiotic-exposed individuals: median Shannon diversity rose by 0.21.',
      'A 3.37% bloom in Faecalibacterium prausnitzii, and Blastocystis eliminated (0%) in exposed individuals.',
      'Published in MDPI Microorganisms (2026). The extension produces per-sample resistome tables tracking resistance-gene burden over time.',
    ],
    built: 'Built the Snakemake pipeline and ran the analysis; co-authored the paper with my supervisor.',
    limits: ['Cohort data cannot be shared, so the pipeline is not published as a runnable repository.', 'Extension to 186 samples is ongoing.'],
    status: 'Ongoing · cohort extension',
  },
  {
    slug: 'venetoclax-rnaseq',
    index: '04',
    title: 'Venetoclax resistance in mantle cell lymphoma',
    short: 'Bulk RNA-seq, HBL-2',
    track: 'Bioinformatics',
    problem:
      'Lymphoma cells acquire resistance to the BCL2 inhibitor venetoclax. Which genes and pathways change in resistant cells, and what happens to the BCL2-family apoptosis regulators?',
    tradeoff:
      'Salmon quasi-mapping plus tximport instead of full genome alignment. Much less HPC time for a 3 vs 3 design, at the cost of having no BAMs for splice-level follow-up.',
    metric: { value: '~5×', label: 'lower BCL2 in resistant cells; MCL1 unchanged', source: 'PRJNA477352 · 3 sensitive vs 3 resistant' },
    tags: ['Trim Galore', 'Salmon', 'tximport', 'DESeq2', 'apeglm', 'clusterProfiler', 'ARC4 HPC'],
    stripNote: 'ARC4 HPC · pinned conda env · CI smoke test',
    stages: ['ENA FASTQ', 'Trim Galore', 'Salmon', 'tximport', 'DESeq2', 'GO enrichment'],
    repo: gh('RNA-seq-Analysis-of-Venetoclax-Resistance-in-Mantle-Cell-Lymphoma-HBL-2-Cells'),
    scope:
      'Bulk RNA-seq of parental (sensitive) HBL-2 cells against a venetoclax-resistant derived line, three DMSO-treated replicates each, from public data. First run on the Leeds ARC4 cluster as an MSc project in 2025, then re-packaged with a conda environment and a CI smoke test.',
    decisions: [
      {
        title: 'Shrunken fold changes',
        risk: 'With three replicates, low-count genes produce huge, noisy fold changes that dominate rankings.',
        rejected: 'Raw DESeq2 MLE fold changes.',
        accepted: 'apeglm shrinkage for ranking and plots. Shrinkage pulls some real large effects toward zero.',
      },
    ],
    verify: {
      lang: 'bash',
      code: 'conda env create -f environment.yml && conda activate venetoclax-rnaseq\nbash tests/run_smoke_test.sh            # synthetic data, ~1 min\nbash scripts/00_download_fastq.sh       # 4.4 GB from ENA\nTHREADS=8 bash scripts/01_trim_galore.sh\nTHREADS=8 bash scripts/02_salmon_index.sh\nTHREADS=8 bash scripts/03_salmon_quant.sh\nRscript analysis/deseq2_go_analysis.R',
      note: 'Sample titles, GSM IDs and read counts were checked against the ENA API and match the original Trim Galore reports.',
    },
    results: [
      { value: '6', label: 'public samples (3 vs 3)', source: 'BioProject PRJNA477352' },
      { value: '~5×', label: 'lower BCL2 in resistant cells', source: 'DESeq2, Derived vs Parent' },
    ],
    findings: [
      'BCL2, the drug target, is about five times lower in resistant cells.',
      'Near loss of pro-apoptotic PMAIP1 (NOXA) and lower TCF4; MCL1 unchanged.',
      'B cell receptor signalling and chemotaxis pathways enriched.',
    ],
    built: 'Ran the analysis on ARC4 and in RStudio as an MSc project, then packaged it with pinned versions and a smoke test.',
    limits: [
      'Tool versions from the original HPC run were not all recorded; the repo lists the re-tested versions.',
      'Result tables from the original run were not saved; findings are read from the original figures.',
      'Three replicates per group, single-end reads.',
    ],
    status: 'Complete · 2025 analysis, repackaged 2026',
  },
];

export const secondary = [
  { title: 'ChIP-seq analysis pipeline (hg38)', note: 'Snakemake + SLURM, MACS2 narrow/broad per sample, DiffBind. Validated on synthetic test data only.', repo: gh('chipseq-analysis-pipeline') },
  { title: 'Gut microbiome and colon ageing', note: 'Snakemake RNA-seq on GSE278548: microbial status, not age, drives colon expression.', repo: gh('gut-microbiome-and-colon-ageing') },
  { title: 'Retail intelligence dashboard', note: 'CSV → SQLite ingestion, ABC segmentation of 3,000+ products, Streamlit.', repo: gh('retail-intelligence-dashboard') },
  { title: 'DNA promoter classifier', note: '6-mer tokenisation, neural network, reproducible with Snakemake, served with Flask.', repo: gh('DNA-CLASSIFIER') },
];

// Stack by operational layer; each tool points at the project that used it.
export const stack: { layer: string; span: 1 | 2; tools: { name: string; slug?: string }[] }[] = [
  { layer: 'Workflow & orchestration', span: 2, tools: [
    { name: 'Snakemake', slug: 'germline-variant-triage' }, { name: 'Nextflow DSL2', slug: 'amr-sewage-platform' },
    { name: 'Slurm', slug: 'dhaka-gut-resistome' }, { name: 'Dagster', slug: 'amr-sewage-platform' }, { name: 'Airflow' } ] },
  { layer: 'Omics & bioinformatics', span: 1, tools: [
    { name: 'GATK', slug: 'germline-variant-triage' }, { name: 'bcftools', slug: 'germline-variant-triage' },
    { name: 'KMA', slug: 'amr-sewage-platform' }, { name: 'Salmon', slug: 'venetoclax-rnaseq' },
    { name: 'DESeq2', slug: 'venetoclax-rnaseq' }, { name: 'MetaPhlAn4', slug: 'dhaka-gut-resistome' }, { name: 'Scanpy' } ] },
  { layer: 'Data platform', span: 1, tools: [
    { name: 'PostgreSQL', slug: 'amr-sewage-platform' }, { name: 'dbt', slug: 'amr-sewage-platform' },
    { name: 'PySpark' }, { name: 'BigQuery' }, { name: 'SQL' } ] },
  { layer: 'Reproducibility & CI', span: 2, tools: [
    { name: 'Docker Compose', slug: 'amr-sewage-platform' }, { name: 'Conda (pinned envs)', slug: 'germline-variant-triage' },
    { name: 'GitHub Actions', slug: 'germline-variant-triage' }, { name: 'pytest', slug: 'amr-sewage-platform' } ] },
];
