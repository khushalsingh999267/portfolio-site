// Profile facts. Source: master resume (project files). Keep in sync with PRODUCT.md.
export const site = {
  name: 'Khushal Singh',
  role: 'Bioinformatics & data engineer',
  location: 'Leeds, UK',
  visa: 'UK Graduate Visa, valid to Feb 2028',
  email: 'khushalsingh.2209@gmail.com',
  github: 'https://github.com/khushalsingh999267',
  githubUser: 'khushalsingh999267',
  linkedin: 'https://www.linkedin.com/in/khushal99',
  orcid: '', // TODO(Khushal): add ORCID iD, e.g. 'https://orcid.org/0000-0000-0000-0000'
  paper: {
    citation:
      'Singh, K. & Mitra, S. (2026). Operationalising Genomic Surveillance for Antimicrobial Resistance in Low-Resource Settings: A One Health Perspective from Bangladesh. Microorganisms 14(3), 527.',
    url: 'https://doi.org/10.3390/microorganisms14030527',
  },
};

export const experience = [
  {
    role: 'Data Engineer',
    org: 'Alfa Masons Pvt. Ltd., India',
    span: '6 months',
    detail: 'Automated Python, PySpark and Airflow ETL over 10+ GB of batch data a day, cutting manual preparation time by 45%.',
  },
  {
    role: 'Data Analyst Intern',
    org: 'Paper Town Capitals Pvt. Ltd., India',
    span: '1 year 2 months',
    detail: 'Near-real-time market data pipelines (60% less memory), SQL consolidation across trading platforms, Power BI dashboards.',
  },
];

export const education = [
  { degree: 'MSc Precision Medicine: Genomic Data Science', org: 'University of Leeds', span: '2024–2025', note: 'GBP 5,000 scholarship' },
  { degree: 'MSc Microbial Biotechnology', org: 'Panjab University', span: '2020–2022', note: 'First Class' },
  { degree: 'BSc (Hons) Botany', org: 'University of Delhi', span: '2017–2020', note: 'First Class Honours' },
];

// Things genuinely in progress (from the resume). No invented plans.
export const now = [
  'Extending the Dhaka resistome pipeline from 111 to 186 longitudinal samples from 62 volunteers, with AMR++ gene calling.',
  'Building the interactive lab on this site: pipeline DAGs, an in-browser SQL warehouse and a genome viewer.',
];
