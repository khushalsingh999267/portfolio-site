// Flagship project data. Every number here is from PRODUCT.md / the linked repo. Do not invent.
export interface Flagship {
  slug: string;
  index: string;
  title: string;
  problem: string;
  tradeoff: string;
  metric: { value: string; label: string; source: string };
  tags: string[];
  repo?: string;
  paper?: string;
  track: 'Bio + Data' | 'Bioinformatics' | 'Data';
}

const gh = (r: string) => `https://github.com/khushalsingh999267/${r}`;

export const flagships: Flagship[] = [
  {
    slug: 'amr-sewage-platform',
    index: '01',
    title: 'Sewage resistome data platform',
    problem:
      "Sewage carries a whole city's resistance genes. Turning raw sewage metagenomes into trustworthy AMR trends needs a bioinformatics pipeline and a tested warehouse working as one system.",
    tradeoff:
      'Dagster asset checks plus ~50 dbt tests over a single Postgres schema, rather than ad-hoc notebook QC: more setup, but every layer fails loudly before a trend reaches a chart.',
    metric: { value: '2 / 2', label: 'planted carbapenemase trends recovered (blaOXA-48, blaNDM-1)', source: '12 synthetic spike-in samples, 3 sites × 4 months' },
    tags: ['Nextflow DSL2', 'KMA', 'PostgreSQL', 'dbt', 'Dagster', 'Docker Compose', 'GitHub Actions'],
    repo: gh('amr-for-beginners'),
    track: 'Bio + Data',
  },
  {
    slug: 'germline-variant-triage',
    index: '02',
    title: 'Germline variant calling & ClinVar triage',
    problem:
      'Clinical-style variant pipelines are only as good as their benchmark. Calls need scoring against a truth set, and the shortlist needs rules a reviewer can read.',
    tradeoff:
      'Two callers (GATK and bcftools) scored with hap.py on GIAB stratifications, instead of trusting one caller: double the compute, but error analysis can point at depth and homopolymers.',
    metric: { value: '95.0%', label: 'SNV F1, GATK HaplotypeCaller', source: 'GIAB HG002 chr20, ~11.8× depth, NISTv4.2.1' },
    tags: ['Snakemake', 'bwa-mem2', 'GATK', 'bcftools', 'hap.py', 'SnpEff', 'pytest'],
    repo: gh('clinvar-snakemake-pipeline'),
    track: 'Bioinformatics',
  },
  {
    slug: 'dhaka-gut-resistome',
    index: '03',
    title: 'Longitudinal gut resistome in Dhaka',
    problem:
      'Little longitudinal data shows how routine, unregulated antibiotic use affects gut microbiome stability and resistance-gene reservoirs in healthy adults in low-resource settings.',
    tradeoff:
      'Snakemake on Slurm with per-rule resources, rather than one big batch script: more upfront structure, but ~200 GB re-runs only the steps that changed.',
    metric: { value: '+0.21', label: 'median Shannon diversity change (p = 0.0025)', source: '111 stool samples, ~200 GB paired-end Illumina' },
    tags: ['Snakemake', 'Slurm', 'Kraken2/Bracken', 'MetaPhlAn4', 'AMR++', 'R vegan'],
    paper: 'https://doi.org/10.3390/microorganisms14030527',
    track: 'Bioinformatics',
  },
  {
    slug: 'venetoclax-rnaseq',
    index: '04',
    title: 'Venetoclax resistance in mantle cell lymphoma',
    problem:
      'Lymphoma cells acquire resistance to the BCL2 inhibitor venetoclax. Which genes and pathways change in resistant cells?',
    tradeoff:
      'Salmon quasi-mapping with tximport instead of STAR alignment: far less HPC time for a 3 vs 3 design, at the cost of no BAMs for splice-level follow-up.',
    metric: { value: '~5×', label: 'lower BCL2 in resistant cells; MCL1 unchanged', source: 'PRJNA477352, 3 sensitive vs 3 resistant' },
    tags: ['Salmon', 'tximport', 'DESeq2', 'clusterProfiler', 'ARC4 HPC'],
    repo: gh('RNA-seq-Analysis-of-Venetoclax-Resistance-in-Mantle-Cell-Lymphoma-HBL-2-Cells'),
    track: 'Bioinformatics',
  },
];

export const stack = [
  { layer: 'Workflow & orchestration', tools: ['Snakemake', 'Nextflow', 'Slurm', 'Dagster', 'Airflow'] },
  { layer: 'Omics & bioinformatics', tools: ['GATK', 'bcftools', 'Salmon', 'DESeq2', 'MetaPhlAn4', 'Scanpy'] },
  { layer: 'Data platform', tools: ['PostgreSQL', 'dbt', 'PySpark', 'BigQuery', 'DuckDB'] },
  { layer: 'Reproducibility & CI', tools: ['Docker', 'Conda', 'GitHub Actions', 'pytest'] },
];
