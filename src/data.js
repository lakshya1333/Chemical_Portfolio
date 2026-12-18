export const profile = {
  name: 'Pahuni Jain',
  role: 'Ph.D. candidate · Chemical Engineering',
  school: 'University of Minnesota — Twin Cities',
  email: 'jain0418@umn.edu',
  linkedin: 'https://www.linkedin.com/in/pahuni-jain',
  tagline: 'Ph.D. candidate in Chemical Engineering. I grow and measure',
  typewriter: ['ultrapure metals.', 'quantum materials.', 'delafossite crystals.', 'Kondo lattices.'],
  marquee: ['PdCoO₂', 'Kondo effect', 'Spin glass', 'Quantum transport', 'Delafossites', 'Dilution refrigerator', 'FIB', 'Chemical vapor transport', 'MOFs', 'Anomalous Hall effect', 'Ultrahigh conductivity'],
  aboutTitle: 'A chemical engineer who grows quantum metals.',
  about: [
    'I’m a Ph.D. candidate in Chemical Engineering at the University of Minnesota, working with Prof. Chris Leighton. My work is on ultrapure metallic delafossites: layered crystals such as PdCoO₂ in which electrons travel with unusually little scattering.',
    'I grow the crystals, shape them into tiny devices with a focused ion beam, and cool them to 50 mK to see what the electrons do. My most recent work looks at how magnetic Cr atoms trigger the Kondo effect and spin-glass freezing inside an otherwise ultraclean metal.',
    'Before Minnesota I studied at IIT Gandhinagar, where I worked on materials for clean water, sensors and storage across labs in India, Canada and Singapore.',
  ],
  photo: '',
  contactTitle: 'Let’s talk quantum materials.',
  contactBlurb: 'Open to collaborations, conversations about delafossites and low-temperature transport, and whatever comes after the Ph.D.',
}

export const stats = [
  { value: 6, label: 'Publications', suffix: '' },
  { value: 3.91, label: 'Graduate GPA / 4.0', decimals: 2 },
  { value: 50, label: 'Lowest temperature (mK)', suffix: ' mK' },
  { value: 16, label: 'Magnetic field (tesla)', suffix: ' T' },
  { value: 3, label: 'Conference talks', suffix: '' },
]

export const education = [
  { degree: 'Ph.D. Chemical Engineering', school: 'University of Minnesota', years: '2023 – Present', score: 3.91, max: 4, note: 'Advisor: Prof. Chris Leighton' },
  { degree: 'M.S. Chemical Engineering', school: 'University of Minnesota', years: '2023 – 2025', score: 3.91, max: 4, note: 'En route to Ph.D.' },
  { degree: 'B.Tech Chemical Engineering', school: 'IIT Gandhinagar', years: '2019 – 2023', score: 9.16, max: 10, note: 'Minor: Materials Science' },
]

export const research = [
  {
    id: 'delafossites',
    tag: 'Current · Ph.D.',
    title: 'Ultrapure metallic delafossites',
    body: 'Growing PdCoO₂ and PdCo₁₋ₓCrₓO₂ single crystals by chemical vapor transport and metathesis/flux, then probing how electrons glide through them with almost no scattering.',
    chips: ['PdCoO₂', 'CVT', 'Metathesis / flux', 'Ultrahigh conductivity'],
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'kondo',
    tag: 'Submitted · 2026',
    title: 'Interlayer Kondo effect & spin-glass freezing',
    body: 'What happens when Cr moments are introduced into an ultraclean metal? Kondo physics between layers, and a spin-glass state at low temperature.',
    chips: ['Kondo', 'Spin glass', 'Dilution fridge'],
    span: 'md:col-span-1',
  },
  {
    id: 'fib',
    tag: 'Nanofabrication',
    title: 'FIB-patterned transport devices',
    body: 'Focused-ion-beam microstructuring of PdCoO₂ crystals to define clean geometries for accurate resistivity measurements.',
    chips: ['FIB', 'Wirebonding', 'Au / Al'],
    span: 'md:col-span-1',
  },
  {
    id: 'mof',
    tag: 'IIT Gandhinagar · 2021–23',
    title: 'MOFs that capture lead from water',
    body: 'Cu-centred metal-organic frameworks with tuned organic linkers: more stable across pH and temperature, reusable, and selective for Pb(II) removal.',
    chips: ['MOF', 'Pb(II) removal', 'SEM-EDX · FTIR · TGA'],
    span: 'md:col-span-2',
  },
  {
    id: 'sensors',
    tag: 'University of Calgary · 2022',
    title: 'MOF-composite gas sensors',
    body: 'Resistive sensors on IDE chips detecting VOCs (styrene, MEK, furan, ethanol), tested for recyclability and repeatability.',
    chips: ['VOC sensing', 'IDE chips', 'MITACS GRI'],
    span: 'md:col-span-2',
  },
  {
    id: 'industry',
    tag: 'Industry',
    title: 'From the lab to the plant',
    body: 'Coated ceramic monoliths for heatless air dryers (Ingersoll Rand) and sodium-sulphate recovery with a $12.1M business case (Hindustan Zinc).',
    chips: ['Adsorption', 'Process optimisation'],
    span: 'md:col-span-2',
  },
]

export const publications = [
  {
    type: 'submitted', year: 2026,
    title: 'Interlayer Kondo effect and spin-glass freezing in the ultrahigh conductivity metallic delafossite PdCo₁₋ₓCrₓO₂',
    authors: 'P. Jain, F. Tutt, Y. Zhang, Y. Tao, S. Sharma, I. Khayr, B. Kaiser, M. Greven, C. Leighton',
    venue: 'Submitted', first: true,
  },
  {
    type: 'submitted', year: 2026,
    title: 'Anomalous compressibility and electronic robustness of metallic delafossite PdCoO₂ under pressure',
    authors: 'C. Peng, P. Jain, T. Harper, C. Leighton, W. Xie',
    venue: 'Submitted',
  },
  {
    type: 'journal', year: 2026,
    title: 'Mechanically exfoliated metallic delafossite PdCoO₂ nanomembranes: Quantum transport and electrical evaluation toward interconnect applications',
    authors: 'C. Zhu, P. Jain, Y. Zhang, J. Koo, W. Sun, Y. Li, A. McLeod, C. Leighton, G. Qiu',
    venue: 'Nano Letters',
  },
  {
    type: 'journal', year: 2025,
    title: 'High-temperature anomalous Hall effect driven by frustrated spin fluctuations in the antiferromagnetic delafossite metal PdCrO₂',
    authors: 'Y. Tao, P. Jain, Y. Zhang, F. Tutt, D. Phelan, C. Balz, S. Hatt, J. Neuefeind, S. Rosenkranz, B. Frandsen, C. Leighton',
    venue: 'Proc. Natl. Acad. Sci. 122, e2524774122',
  },
  {
    type: 'journal', year: 2025,
    title: 'Dual Optical Hyperbolicity of PdCoO₂ and PdCrO₂ Delafossite Single Crystals',
    authors: 'S. Macis, A. D’Arco, E. Del Re, L. Mosesso, M. C. Paolozzi, V. Stagno, A. McLeod, Y. Tao, P. Jain, Y. Zhang, F. Tutt, M. Centini, M. C. Larciprete, C. Leighton, S. Lupi',
    venue: 'Adv. Funct. Mater. 25, 2512820',
  },
  {
    type: 'journal', year: 2023,
    title: 'Linker mediated enhancement in reusability and regulation of Pb(II) removal mechanism of Cu-centered MOFs',
    authors: 'P. Goyal*, D. Menon*, P. Jain, P. Prakash, S. K. Misra',
    venue: 'Separation and Purification Technology (Elsevier)',
  },
  {
    type: 'talk', year: 2026,
    title: 'Interlayer Kondo effect and spin-glass freezing in PdCo₁₋ₓCrₓO₂',
    authors: 'P. Jain et al.',
    venue: 'Magnetism & Magnetic Materials (MMM) · Honolulu, HI', first: true,
  },
  {
    type: 'talk', year: 2026,
    title: 'Kondo effect and spin glass freezing in PdCo₁₋ₓCrₓO₂ metallic delafossite',
    authors: 'P. Jain et al.',
    venue: 'APS Global Physics Summit · Denver, CO', first: true,
  },
  {
    type: 'talk', year: 2022,
    title: 'Linker mediated improvement in stability of Cu-centered MOFs for enhanced Pb(II) removal from water',
    authors: 'P. Goyal*, D. Menon*, P. Jain, P. Prakash, S. K. Misra',
    venue: '7th Int. Conf. on Multifunctional, Hybrid and Nanomaterials · Genoa, Italy',
  },
]

export const skills = [
  { group: 'Synthesis & processing', color: '#7cf0d0', items: [
    { s: 'CVT', n: 'Chemical vapor transport', d: 'Single-crystal growth of delafossites' },
    { s: 'Mx', n: 'Metathesis / flux growth', d: 'Bulk crystal and powder synthesis' },
    { s: 'FIB', n: 'Focused ion beam', d: 'Microstructuring devices from single crystals' },
    { s: 'Wb', n: 'Wirebonding', d: 'Gold and aluminium bonds' },
  ]},
  { group: 'Characterisation', color: '#8aa8ff', items: [
    { s: 'XRD', n: 'Powder X-ray diffraction', d: 'Phase and structure' },
    { s: 'SCX', n: 'Single-crystal XRD', d: 'Crystal structure' },
    { s: 'SEM', n: 'Scanning electron microscopy', d: 'Morphology' },
    { s: 'EDS', n: 'Energy-dispersive spectroscopy', d: 'Elemental composition' },
    { s: 'IR', n: 'FTIR spectroscopy', d: 'Bonding and linkers' },
    { s: 'UV', n: 'UV-visible spectroscopy', d: 'Absorbance' },
    { s: 'TGA', n: 'Thermogravimetric analysis', d: 'Thermal stability' },
  ]},
  { group: 'Physical properties', color: '#ffb184', items: [
    { s: 'ρ', n: 'Electrical resistivity', d: 'Transport down to 50 mK' },
    { s: 'Cp', n: 'Specific heat', d: 'Thermal properties' },
    { s: 'VSM', n: 'Vibrating sample magnetometry', d: 'Magnetisation' },
    { s: 'χac', n: 'AC susceptibility', d: 'Spin dynamics, glassiness' },
    { s: '50mK', n: 'Dilution refrigerator', d: '50 mK – 4 K' },
    { s: '16T', n: 'He-flow cryostat', d: '4 – 300 K, fields to 16 T' },
  ]},
]

export const timeline = {
  research: [
    { when: 'Nov 2023 – Present', title: 'Graduate Research Assistant', org: 'University of Minnesota · Prof. Chris Leighton', pts: [
      'Synthesised PdCoO₂ and PdCo₁₋ₓCrₓO₂ by metathesis/flux and chemical vapor transport.',
      'Characterised structure with SEM-EDX, PXRD and SCXRD.',
      'Fabricated FIB devices on PdCoO₂ crystals for accurate electronic transport.',
      'Measured electronic, thermal and magnetic properties across wide temperature and field ranges.' ] },
    { when: 'Aug 2021 – Apr 2023', title: 'Independent research · MOF stability', org: 'IIT Gandhinagar · Prof. Superb Misra', pts: [
      'Synthesised Cu-centred MOFs with different linkers; mapped morphology, composition and structure.',
      'Tested stability across pH and temperature to find the best MOF for lead adsorption.' ] },
    { when: 'Aug – Dec 2021', title: 'Industrial project · heatless dryer desiccants', org: 'Ingersoll Rand', pts: [
      'Studied chemistry controlling water uptake of activated alumina.',
      'Coated cordierite monoliths with alumina slurries of varied density; recommended coated monoliths to boost dryer efficiency.' ] },
    { when: 'Jan – Apr 2021', title: 'Independent research · heavy-metal ion detection', org: 'IIT Gandhinagar · Prof. Chinmay Ghoroi', pts: [
      'Reviewed fluoride and mercury detection methods; learned fluorescence-sensor synthesis.',
      'Verified excitation/absorbance wavelengths with UV-Vis and spectrofluorimetry.' ] },
  ],
  internships: [
    { when: 'Oct – Dec 2022', title: 'Paper-based MOF batteries', org: 'Nanyang Technological University, Singapore · Prof. Fan Hongjin', pts: [
      'Reviewed zinc-based paper batteries as portable, biodegradable energy storage.',
      'Aimed to swap anodes for MOF composites to improve stability and energy density.' ] },
    { when: 'May – Jul 2022', title: 'MOF nanocomposite chemical sensors', org: 'University of Calgary, Canada · Prof. Sam Kim · MITACS GRI', pts: [
      'Built gas sensors on IDE chips for VOCs: styrene, MEK, furan, ethanol.',
      'Analysed electrical response for recyclability and repeatability.' ] },
    { when: 'May – Jul 2021', title: 'Sodium sulphate recovery & value generation', org: 'Hindustan Zinc Ltd. · Central R&D Lab', pts: [
      'Market research on sodium sulphate demand across industries.',
      'Built a business case worth a potential $12.1M revenue from mixed salt.',
      'Proposed plant optimisation to raise pure sodium sulphate recovery.' ] },
  ],
  teaching: [
    { when: 'Jan – May 2026', title: 'Teaching Assistant · Chemical Engineering Thermodynamics', org: 'University of Minnesota · 110 students', pts: ['Weekly office hours; graded assignments, midterms and the final.'] },
    { when: 'Jan 2024 – May 2026', title: 'Teaching Assistant · Junior ChE Laboratory', org: 'University of Minnesota · 80 students', pts: ['Graded weekly lab reports, including supplementary experimental data and analysis.'] },
    { when: 'Jan – Apr 2023', title: 'Teaching Assistant · Fluid Mechanics', org: 'IIT Gandhinagar · 145 students', pts: ['One-on-one doubt clearing, tutorials, question design and grading.'] },
    { when: 'Dec 2022 – Jan 2023', title: 'Mentor · Peer-Assisted Learning', org: 'IIT Gandhinagar', pts: ['Online tutorials for junior students; taught English to students from non-English backgrounds.'] },
  ],
}

export const awards = [
  { icon: 'gold', title: 'Gold Medal · Outstanding Research', sub: 'B.Tech, July 2023', body: 'Best research among a cohort of 210 undergraduates.' },
  { icon: 'silver', title: 'Institute Silver Medal', sub: 'Chemical Engineering, July 2023', body: 'Second-highest GPA in the 2023 chemical engineering batch.' },
  { icon: 'star', title: 'MITACS GRI Award', sub: 'University of Calgary, 2022', body: 'Fully funded summer research internship.' },
  { icon: 'star', title: 'NTU-India Connect', sub: 'Nanyang Technological University, 2022', body: 'Selected for a research internship in Singapore.' },
  { icon: 'book', title: 'Prof. M.H. Divekar Scholarship', sub: 'IIT Gandhinagar, 2022–23', body: 'Highest grade in chemical engineering, junior year.' },
  { icon: 'book', title: 'Academic Excellence Scholarship', sub: '2021-22 & 2022-23', body: 'Highest grade in the respective years.' },
  { icon: 'book', title: 'Dean’s List', sub: 'Semesters III – VIII', body: 'Six semesters of academic excellence.' },
]

export const extras = [
  { t: 'Lab Safety Officer', o: 'Leighton Research Group, UMN', w: '2026 – Present' },
  { t: 'Senior Member, Basketball Team', o: 'IIT Gandhinagar', w: '2019 – 2023' },
  { t: 'Editor & Content Writer', o: 'Torque, institute magazine', w: '2020 – 2022' },
  { t: 'Member, Professional Development Council', o: 'IIT Gandhinagar', w: '2020 – 2021' },
  { t: 'Marketing Executive', o: 'Blithchron, annual cultural fest', w: '2020 – 2021' },
]

export const defaults = { profile, stats, education, research, publications, skills, timeline, awards, extras }
