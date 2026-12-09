// All lab content lives here. Edit text below; pages update automatically.
// Sources: "siddikilab website information 2026.docx", the PI's CV, and "siddikilab.com.pptx".

export const lab = {
  name: 'Siddiki Lab',
  longName: 'Genomics Research Group',
  tagline: 'Translating Genomes into Diagnostics, Vaccines, and Conservation',
  dept: 'Department of Pathology and Parasitology',
  university: 'Chattogram Veterinary and Animal Sciences University (CVASU)',
  email: 'zsiddiki@gmail.com',
  phone: '+88 0171 771 8884',
  address: 'Zakir Hossain Road, Khulshi, Chittagong-4225, Bangladesh',
  // Web3Forms access key for the contact form; messages go to the professor's inbox.
  // Public by design (it is visible in the page source), so it is safe to keep here.
  formKey: '8452fbf1-d1fb-4c21-8789-7446d7104ccd',
};

// Verbatim from the About section of the content document.
export const about = [
  "Led by Prof. AMAM Zonaed Siddiki in the Department of Pathology and Parasitology at Chattogram Veterinary and Animal Sciences University (CVASU), our Genomics Research Group investigates infectious diseases, host-pathogen interactions, and biodiversity across Bangladesh. Bridging wet-lab biology with advanced computational pipelines, we study protozoan, helminth, and vector-borne pathogens affecting humans, livestock, wildlife, and aquatic ecosystems.",
  "Our core work spans whole-genome, exome, metabolome and mitogenome sequencing, metagenomics, transcriptomics (RNAseq), antimicrobial resistance (AMR) profiling, and country`s only Insect (tick) cell culture propagation facility at CVASU, Bangladesh. From sequencing indigenous species—such as Black Bengal goats, gayals, chicken, carps, and endangered river dolphins—to characterizing vector-borne parasites like Anaplasma, Theileria, and Babesia, Rickettsia, we generate high-resolution genomic resources that inform disease control and conservation. Alongside fundamental discovery, our group develops rapid point-of-care molecular and immunological diagnostics (PCR, LAMP, and lateral flow assays) and explores reverse-vaccinology candidates for field application.",
  "Supported by national and international grants and collaborations, we train postgraduate researchers and students in modern cancer genomics, bioinformatics, molecular diagnostics, and biosafety—translating One Health research into sustainable solutions for animal, human, and environmental health."
];

export const capabilities = [
  'Whole-genome & mitogenome sequencing',
  'Metagenomics & microbiome',
  'Transcriptomics (RNA-seq)',
  'AMR profiling',
  'Tick cell culture',
  'PCR · LAMP · Lateral flow diagnostics',
  'Reverse vaccinology',
  'DNA barcoding',
];

// Text is verbatim from the CV section "Significant research outcome". Short titles were added by the developer.
export const milestones = [
  { year: '2020', title: 'Black Bengal goat genome', text: 'Successful Research on Genome sequencing of Black Bengal goat (2020)' },
  { year: 'COVID-19', title: 'First COVID lab in Chittagong', text: 'Pioneer to establish first COVID Diagnostic Lab in Chittagong (conducting 70,000 RT-PCR tests) under CVASU Diagnostic Lab' },
  { year: '2022', title: 'Halda carps & river dolphin genomes', text: 'Successful Research on Halda river Carps and Blind River Dolphin genome sequence (2022)' },
  { year: '2024', title: 'Halda fish DNA testing kit', text: 'Development of Halda river fish DNA testing Kit (2024) for commercial use/branding of Halda fish products' },
];

// Projects are loaded verbatim from the content document (projects.json).
// Only `tags` below are added by the developer, for the topic filter on the Research page.
import projectsRaw from './projects.json';

const projectTags: Record<number, string[]> = {
  1: ['Genomics', 'Conservation'],
  2: ['Vectors', 'One Health'],
  3: ['Metagenomics', 'Vectors'],
  4: ['Vaccines', 'Bioinformatics'],
  5: ['Barcoding', 'Conservation'],
  6: ['Cell culture', 'Diagnostics', 'Vaccines'],
  7: ['Diagnostics'],
  8: ['Genomics', 'Conservation'],
  9: ['Metagenomics', 'AMR', 'One Health'],
  10: ['AMR', 'One Health'],
  11: ['Parasitology', 'Vaccines', 'Barcoding'],
  12: ['Diagnostics', 'Conservation'],
};

export type Project = {
  n: number; heading: string; title: string; partner: string | null;
  focus: string; collabLabel?: string; collaborators?: string; description: string; tags: string[];
};

// Project 9: the document includes a third party's personal email and phone number in brackets.
// It is left out of the public site on purpose (privacy); everything else is verbatim.
const stripContact = (t?: string) => t?.replace(/\s*\(Research focus:[^)]*\)/, '');

export const projects: Project[] = projectsRaw.map((p) => ({
  ...p,
  collaborators: stripContact(p.collaborators),
  tags: projectTags[p.n] ?? [],
}));

export const pi = {
  name: 'Prof. Dr. AMAM Zonaed Siddiki',
  fullName: 'Abu Md. Abdul Momen Zonaed Siddiki',
  role: 'Principal Investigator · Professor, Department of Pathology and Parasitology, CVASU',
  photo: 'images/people/siddiki.jpg',
  bio: [
    'Prof. Siddiki is a molecular parasitologist and bioinformatician with more than 26 years in higher education and research. He joined CVASU in 2000 and has been a full Professor since 2013. He founded and leads the Genomics Research Group, has mentored more than two dozen postgraduate researchers, and has secured competitive national and international grants for genomics, diagnostics and One Health research.',
    'He has served CVASU as Director of Research and Extension, Coordinator of Advanced Studies and Research, Head of the Department of Pathology and Parasitology, and member of the University Syndicate. He is Vice-President of the Bangladesh Society for Bioinformatics and General Secretary of the South Asian Parasitology Network.',
  ],
  education: [
    { degree: 'PhD, Molecular Parasitology', where: 'University of Liverpool, UK', year: '2006' },
    { degree: 'MS, Veterinary Parasitology', where: 'Bangladesh Agricultural University', year: '2000' },
    { degree: 'DVM', where: 'Bangladesh Agricultural University', year: '1999' },
  ],
  fellowships: [
    'US Fulbright Visiting Scholar, Computational Biology Institute, George Washington University (2016)',
    'USDA Norman E. Borlaug Fellow, Washington State University (2014)',
    'Commonwealth Academic Fellow, University of Liverpool (2012–13)',
    'DAAD Visiting Fellow, Leipzig University (2015)',
    'Endeavour Postdoctoral Fellow, University of Melbourne (2010)',
    'ICGEB Postdoctoral Fellow, Trieste, Italy (2008–09)',
  ],
  links: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=XRMWHuoAAAAJ&hl=en' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0003-2990-4022' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Amam-Siddiki' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amam-siddiki-724689221/' },
    { label: 'CVASU profile', href: 'https://cvasu.ac.bd/user-profile/29' },
  ],
};

export type Member = { name: string; slug: string; degree: string; role: string; work: string };

// Verbatim from the People section of the content document, in the same order.
export const members: Member[] = [
  { name: 'Md. Habib Ullah Masum', slug: 'habib-ullah-masum', degree: 'MS, BSc in Microbiology', role: 'Research Associate', work: 'Tick gut metagenome project' },
  { name: 'Ebne Foysal', slug: 'ebne-foysal', degree: 'BSc in Zoology', role: 'MS thesis', work: 'Developing suitable protocol for identification of unique genetic markers of Halda carps' },
  { name: 'Samira Naz', slug: 'samira-naz', degree: 'BSc in Zoology', role: 'MS thesis', work: 'Developing mitogenome database of Carps from different rivers of Bangladesh and their comparison with Halda carps' },
  { name: 'Rehana Parvin', slug: 'rehana-parvin', degree: 'Doctor of Veterinary Medicine (DVM)', role: 'Phd candidate', work: 'Whole genome analysis of Echinococcosis sp' },
  { name: 'Homaira Pervin Heema', slug: 'homaira-pervin-heema', degree: 'Doctor of Veterinary Medicine (DVM)', role: 'Faculty, Dept. of Pathology and Parasitology', work: 'Molecular detection of Anaplasma sp.' },
  { name: 'Aklima Akter Anny', slug: 'aklima-akter-anny', degree: 'Doctor of Veterinary Medicine (DVM)', role: 'MS thesis', work: 'Anaplasma vaccine development.' },
  { name: 'Meemtaheena Zaman', slug: 'meemtaheena-zaman', degree: 'BSc in Biochemistry and biotechnology', role: 'MS thesis', work: 'Chromosome level de novo whole genome assembly of indigenous hilly chicken of Bangladesh' },
  { name: 'Zebunnahar Yasmin', slug: 'zebunnahar-yasmin', degree: 'Doctor of Veterinary Medicine (DVM)', role: 'PhD candidate', work: 'Molecular characterization of Giardia and Cryptosporidium of diarheic calf and hospitalized children' },
];

// From the "Acknowledgements" slide in siddikilab.com.pptx
export const acknowledgements = [
  'Dr. Sabrian Elias and team', 'Genomic Research Group, CVASU',
  'Prof. Keith Crandall, Computational Biology Institute, The George Washington University, USA',
  'Dr. Jessica Kissinger, University of Georgia, Atlanta, USA',
  'Prof. Qu Jiang, Northwest A and F university, China',
];

export const partnerLogos = [
  { src: 'images/partners/gwu.jpg', alt: 'The George Washington University' },
  { src: 'images/partners/usda.jpg', alt: 'USDA' },
  { src: 'images/partners/fulbright.jpg', alt: 'Fulbright' },
  { src: 'images/partners/heqep.jpg', alt: 'HEQEP, University Grants Commission of Bangladesh' },
];

export const media = [
  {
    outlet: 'Prothom Alo',
    date: '19 November 2026',
    title: 'সংকট পেরিয়ে সমৃদ্ধির সন্ধানে',
    summary: 'Op-ed by Prof. Siddiki on the challenges facing agriculture and livestock in Chattogram: salinity, land loss, feed costs and vector-borne diseases, and the coordinated action needed.',
    image: 'images/media/prothom-alo-2026.jpg',
    lang: 'bn',
  },
  {
    outlet: 'The Daily Star',
    date: '1 September 2025',
    title: 'A ‘pawsitive’ step: Using gene testing to improve cats’ health',
    summary: 'Prof. Siddiki and Nanziba Nawar on how genetic testing can help detect inherited diseases in domestic cats in Bangladesh.',
    image: 'images/media/daily-star-2025.jpg',
    lang: 'en',
  },
  {
    outlet: 'Dainik Purbokone',
    date: '18 November 2021',
    title: 'কার্প জাতীয় মাছের জীবনরহস্য উন্মোচন',
    summary: 'Editorial welcoming the genome sequencing of Halda river carps, with Prof. Siddiki of CVASU among the researchers.',
    image: 'images/media/purbokone-2021.jpg',
    lang: 'bn',
  },
];
