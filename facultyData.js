// FACULTY & STAFF DATA - the only place to edit people.
// Each person: name, role, contact, links, photo (avatarSrc = file in assets/), and `sections` for the Details page.
// `card: {...}` = extra things shown ONLY on the home-page card (research focus, photo position/zoom, or a different phone/role).
// To add a person: copy one entry, give it a new id, and add the id to ORDER at the bottom.
(function(){
if (window.FACULTY_DATA) return;
const SECTION_ORDER = [
  ["education", "Educational Qualification"],
  ["research", "Area of Research"],
  ["teaching", "Teaching Domain"],
  ["publications", "Publications (Journals & Conference)"],
  ["patents", "Patents"],
  ["workshops", "Workshop & Seminars"],
  ["projects", "Projects / Consultancy"],
  ["experience", "Professional Experience"],
  ["membership", "Professional Membership"],
  ["extension", "Extension Activity"]
];

const FACULTY = {
  "gyana-ranjan-mohanty": {
    card: {},
    name: "Gyana Ranjan Mohanty", initials: "GM",
    role: "Head of the Department · Assistant Professor", spec: "MSc, NET",
    phone: "9040634349", emails: ["1gyana5@gmail.com", "physics.vdu@gmail.com"],
    links: [{ label: "numericalmethods.in (personal website)", url: "https://numericalmethods.in/" }],
    cv: "cv/gyana-ranjan-mohanty.pdf", avatarSrc: "assets/hod.jpg",
    sections: {
      teaching: "Quantum Mechanics, Advanced Quantum Mechanics, Statistical Mechanics, Computer Programming and Numerical Analysis.",
      publications: `<ol><li>Rath, A. R., Kar, P., Nanda, B. B., &amp; Mohanty, G. R. (2026). Characterization of Amino Acid&ndash;Drug Interactions in Aqueous Tetracycline Hydrochloride Systems Using Volumetric, Acoustic, and Viscometric Approaches. <em>Journal of Chemical &amp; Engineering Data</em>. <a href="https://doi.org/10.1021/acs.jced.5c00601" target="_blank" rel="noopener">DOI</a></li></ol>`
    }
  },
  "aishwarya-madhuri": {
    card: {"researchFocus": "nanomaterials science, thin-film deposition & characterization, DC magnetron sputtered metal nitrides, Al-based ternary alloys for industrial hard-coating applications", "objectPosition": "center 5%"},
    name: "Dr. Aishwarya Madhuri, PhD", initials: "AM", role: "Assistant Professor (Guest Faculty)", spec: "Ph.D. (Physics), NIT Manipur; M.Sc. Physics; GATE 2021",
    phone: "9938312969", emails: ["aishwaryamadhuri99@gmail.com"],
    links: [
      { label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=Uq09PUUAAAAJ&hl=en" },
      { label: "ResearchGate profile", url: "https://www.researchgate.net/profile/Aishwarya-Madhuri?ev=hdr_xprf" }
    ],
    cv: "cv/aishwarya-madhuri.pdf", avatarSrc: "assets/aishwarya-madhuri.jpg",
    sections: {
      education: `<table style=\"width:100%;border-collapse:collapse;font-size:14.5px;\">
        <tr><td style=\"padding:4px 8px 4px 0;\"><strong>Ph.D.</strong></td><td style=\"padding:4px 8px;\">Physics</td><td style=\"padding:4px 8px;\">NIT Manipur</td><td style=\"padding:4px 8px;\">2025</td><td style=\"padding:4px 0;\">Awarded 17 Mar 2025</td></tr>
        <tr><td style=\"padding:4px 8px 4px 0;\"><strong>M.Sc.</strong></td><td style=\"padding:4px 8px;\">Physics (Electronics specialization)</td><td style=\"padding:4px 8px;\">Fakir Mohan University, Balasore</td><td style=\"padding:4px 8px;\">2020</td><td style=\"padding:4px 0;\">CGPA 7.5</td></tr>
        <tr><td style=\"padding:4px 8px 4px 0;\"><strong>B.Sc.</strong></td><td style=\"padding:4px 8px;\">Physics</td><td style=\"padding:4px 8px;\">Nayagarh Autonomous College (Utkal University)</td><td style=\"padding:4px 8px;\">2018</td><td style=\"padding:4px 0;\">CGPA 8.87, 1st class honours with distinction</td></tr>
        <tr><td style=\"padding:4px 8px 4px 0;\"><strong>Higher Secondary</strong></td><td style=\"padding:4px 8px;\">&mdash;</td><td style=\"padding:4px 8px;\">Nayagarh Autonomous College (CHSE, Odisha)</td><td style=\"padding:4px 8px;\">2015</td><td style=\"padding:4px 0;\">74.67%</td></tr>
        <tr><td style=\"padding:4px 8px 4px 0;\"><strong>Matriculation</strong></td><td style=\"padding:4px 8px;\">&mdash;</td><td style=\"padding:4px 8px;\">Saraswati Vidya Mandir, Khurda (BSE, Odisha)</td><td style=\"padding:4px 8px;\">2013</td><td style=\"padding:4px 0;\">86.83%</td></tr>
      </table><p style=\"margin:12px 0 4px;\"><strong>Ph.D. dissertation:</strong> <em>Atomic Coordination, Mechanical Stability and Surface Analysis of Ternary AlN-based Thin Films: Implications for Hard Coating Application</em>. Supervisor: Dr. Bibhu Prasad Swain, Associate Professor, NIT Manipur; Co-supervisor: Dr. Mukul Gupta, Scientist-G, UGC-DAE CSR Indore.</p><p style=\"margin:8px 0 4px;\"><strong>Qualified exam:</strong> GATE 2021 (Physics), score 378, marks 34.33.</p><p style=\"margin:8px 0 4px;\"><strong>Fellowships:</strong></p><ul><li>Ministry of Education (MoE), Govt. of India fellowship (Aug 2021 &ndash; Nov 2024)</li><li>e-Medhabruti fellowship, Odisha State Govt., Higher Education Department (2015&ndash;2020)</li><li>Junior Merit Scholarship, Odisha State Govt. (2013&ndash;2015)</li><li>National Rural Talent Scholarship, Govt. of Odisha (2010)</li></ul>`,
      research: "Nanomaterials science, thin-film deposition and characterization, DC magnetron sputtered metal nitrides, Al-based ternary alloys for industrial hard-coating applications. Technical skills: magnetron sputtering, XRD, SIMS and other instrument handling.",
      teaching: "Mentoring Master's students in projects. Research guidance: 20 B.Sc. (Physics) and 7 M.Sc. (Physics) students.",
      publications: `<p><strong>(i) Journal Articles</strong></p><ol>
        <li>Madhuri, A., Jena, S., Gupta, M., &amp; Swain, B. P. (2023). Tweaking the mechanical stability of Al<sub>1-x</sub>W<sub>x</sub>N ternary nitride alloys for hard coating applications, and study on their structural, photoluminescence and surface chemical analysis. <em>Journal of Alloys and Compounds</em>, 968, 171854. <a href="https://doi.org/10.1016/j.jallcom.2023.171854" target="_blank" rel="noopener">DOI</a> (IF= 6.3)</li>
        <li>Madhuri, A., Singh, A. K., Gupta, A., Gupta, M., &amp; Swain, B. P. (2024). Microstructure and corrosion properties of Al<sub>1-x</sub>W<sub>x</sub>N coatings for potential use in gas turbine blades. <em>Surface and Coatings Technology</em>, 494, 131311. <a href="https://doi.org/10.1016/j.surfcoat.2024.131311" target="_blank" rel="noopener">DOI</a> (IF= 6.1)</li>
        <li>Madhuri, A., Gupta, M., &amp; Swain, B. P. (2025). A Study on Surface-Interface Regulation and Tribomechanical Performance: Al<sub>1-x</sub>Cu<sub>x</sub>N Ternary Nitride Coatings. <em>Surfaces and Interfaces</em>, 64, 106407. <a href="https://doi.org/10.1016/j.surfin.2025.106407" target="_blank" rel="noopener">DOI</a> (IF= 6.3)</li>
        <li>Madhuri, A., Jena, S., Dutta, S., &amp; Swain, B. P. (2024). Evolution of Electroless Cu/Cu<sub>x</sub>O Nanostructured Thin Films: Study of Surface Fractal, Tuning Band Gap and Electronic Structure. <em>Arabian Journal for Science and Engineering</em>, 50, 6789&ndash;6800. <a href="https://doi.org/10.1007/s13369-024-09283-0" target="_blank" rel="noopener">DOI</a> (IF= 2.9)</li>
        <li>Madhuri, A., Jena, S., Gupta, M., &amp; Swain, B. P. (2023). Nitrogen flow rate dependent atomic coordination, phonon vibration and surface analysis of DC magnetron sputtered nitrogen rich-AlN thin films. <em>Physica B: Condensed Matter</em>, 666, 415141. <a href="https://doi.org/10.1016/j.physb.2023.415141" target="_blank" rel="noopener">DOI</a> (IF= 2.8)</li>
        <li>Jena, S., Madhuri, A., Gupta, M., &amp; Swain, B. P. (2024). Comparative assessment and experimental analysis of atomic coordination and mechanical properties of sputter deposited Ti-rich TiN, TiC, and TiCN thin films. <em>Journal of Alloys and Compounds</em>, 1002, 175217. <a href="https://doi.org/10.1016/j.jallcom.2024.175217" target="_blank" rel="noopener">DOI</a> (IF= 6.3)</li>
        <li>Jena, S., Madhuri, A., Gupta, M., &amp; Swain, B. P. (2023). Investigation of interfacial and interdiffusion study of Ti<sub>2</sub>N MXene phase from TiN/Ti multilayers. <em>Thin Solid Films</em>, 780, 139969. <a href="https://doi.org/10.1016/j.tsf.2023.139969" target="_blank" rel="noopener">DOI</a> (IF= 2)</li>
        <li>Jena, S., Madhuri, A., Dutta, S., &amp; Swain, B. P. (2024). Investigation of structural, phonon modes and electronic environment of GaP: Si nanostructure thin films. <em>Physica B: Condensed Matter</em>, 677, 415664. <a href="https://doi.org/10.1016/j.physb.2024.415664" target="_blank" rel="noopener">DOI</a> (IF= 2.8)</li>
        <li>Dutta, S., Madhuri, A., Jena, S., Laha, S., &amp; Swain, B. P. (2025). Electronic environments, optical and electrochemical properties of FeAlO<sub>x</sub>/reduced graphene oxide nanocomposites. <em>Physica B: Condensed Matter</em>, 705, 417078. <a href="https://doi.org/10.1016/j.physb.2025.417078" target="_blank" rel="noopener">DOI</a> (IF= 2.8)</li>
        <li>Dutta, S., Madhuri, A., Jena, S., Laha, S., &amp; Swain, B. P. (2024). Optical, corrosion resistance and electrochemical properties of Fe<sub>3</sub>O<sub>4</sub>-Ag<sub>2</sub>O/rGO nanocomposites for supercapacitive behaviour. <em>Applied Physics A</em>, 130(10), 719. <a href="https://doi.org/10.1007/s00339-024-07888-8" target="_blank" rel="noopener">DOI</a> (IF= 2.8)</li>
        <li>Dutta, S., Madhuri, A., Jena, S., &amp; Swain, B. P. (2024). Investigation of chemical network, electronic environments and electrochemical performance of Fe<sub>3</sub>O<sub>4</sub>/ZnO/rGO nanocomposites. <em>Bulletin of Materials Science</em>, 47(4), 280. <a href="https://doi.org/10.1007/s12034-024-03353-7" target="_blank" rel="noopener">DOI</a> (IF= 2.1)</li>
        <li>Sahoo, S. K., Madhuri, A., Saini, A., Jena, S., Devi, P. S., Laha, S., &amp; Swain, B. P. (2023). Correlation of microstructural and chemical bonding of FeNi-rGO nanocomposites. <em>Journal of Alloys and Metallurgical Systems</em>, 4, 100035. <a href="https://doi.org/10.1016/j.jalmes.2023.100035" target="_blank" rel="noopener">DOI</a></li>
        <li>Saini, A., Madhuri, A., Sahoo, S. K., Devi, P. S., Jena, S., Laha, S., &amp; Swain, B. P. (2024). Investigation of microstructural, chemical bonding and optical properties of Fe-Cu/rGO nanocomposites. <em>Journal of Alloys and Metallurgical Systems</em>, 5, 100053. <a href="https://doi.org/10.1016/j.jalmes.2023.100053" target="_blank" rel="noopener">DOI</a></li>
      </ol>
      <p><strong>(ii) Book Chapters</strong></p><ol>
        <li>Madhuri, A., Jena, S., &amp; Swain, B. P. (2023). Transition Metal Nitrides as Energy Storage Materials. In <em>Energy Materials: Structure, Properties and Applications</em> (pp. 57-75). Springer Nature Singapore. <a href="https://doi.org/10.1007/978-981-99-3866-7_2" target="_blank" rel="noopener">DOI</a></li>
        <li>Madhuri, A., Swain, B. P., &amp; Jena, S. (2025). Applications of sputtered nanostructured thin films. In <em>Nanostructured Thin Film Deposition by Sputtering</em> (pp. 169-204). Woodhead Publishing. <a href="https://doi.org/10.1016/B978-0-443-29892-9.00006-X" target="_blank" rel="noopener">DOI</a></li>
        <li>Madhuri, A., Parthasarathy, S., &amp; Swain, B. P. (2025). Mechanism of the Wettability of Coating Materials. In <em>Advances in Mechanical Coating</em> (pp. 137-163). Springer Nature Singapore. <a href="https://doi.org/10.1007/978-981-96-7484-8_5" target="_blank" rel="noopener">DOI</a></li>
        <li>Parthasarathy, S., Madhuri, A., Swain, B.P. (2025). Adhesion and Surface Modification of Coating Materials. In <em>Advances in Mechanical Coating</em>. Springer, Singapore. <a href="https://doi.org/10.1007/978-981-96-7484-8_4" target="_blank" rel="noopener">DOI</a></li>
        <li>Dutta, S., Madhuri, A., Swain, B.P. (2025). Engineering Coating Materials. In <em>Advances in Mechanical Coating</em>. Springer, Singapore. <a href="https://doi.org/10.1007/978-981-96-7484-8_3" target="_blank" rel="noopener">DOI</a></li>
        <li>Dutta, S., Madhuri, A., Jena, S., Swain, B.P. (2025). Graphene-based Metal and Metal Oxide Composites: Potential Candidates for Electronics and Optoelectronics. In <em>Graphene&ndash;Metal Oxide Composites</em>, Royal Society of Chemistry, ch. 11, pp. 282-309. <a href="https://doi.org/10.1039/9781837673391-00282" target="_blank" rel="noopener">DOI</a></li>
        <li>Dutta, S., Madhuri, A., Swain, B.P. (2025). Tribological Properties of Coating Materials. In <em>Advances in Mechanical Coating</em>. Springer, Singapore. <a href="https://doi.org/10.1007/978-981-96-7484-8_9" target="_blank" rel="noopener">DOI</a></li>
        <li>Jena, S., Madhuri, A., Swain, B. P. (2025). Introduction to sputtering. In <em>Nanostructured Thin Film Deposition by Sputtering</em> (pp. 1-35). Woodhead Publishing. <a href="https://doi.org/10.1016/B978-0-443-29892-9.00001-0" target="_blank" rel="noopener">DOI</a></li>
        <li>Parthasarathy, S., Das, D. K., Patnaik, P., Madhuri, A., Das, N., Nayak, S. K., &amp; Barik, G. (2025). Synergistic Effects of Nanomaterials in Drug Delivery, Biosensing, and Tissue Engineering. In <em>Exploring Nanomaterial Synthesis, Characterization, and Applications</em> (pp. 351-378). IGI Global Scientific Publishing. <a href="https://doi.org/10.4018/979-8-3693-6326-3.ch016" target="_blank" rel="noopener">DOI</a></li>
      </ol>`,
      workshops: `<ul>
        <li>Presented &ldquo;Substrate dependent fractal behaviors of Hot Wire Chemical Vapor Deposited Hydrogenated Silicon Thin Films&rdquo;, International Conference on Advanced Functional Materials and Devices (AFMD-2024), Nanotechnology Research Centre (NRC), SRM Institute of Science and Technology, Kattankulathur, Tamil Nadu.</li>
        <li>Presented &ldquo;DC magnetron sputtered Al<sub>1-x</sub>W<sub>x</sub>N ternary nitride alloys for hard coating applications&rdquo;, Three-Day National Workshop on Recent Advancements in Semiconductor Devices (NWRASD) 2024, Dept. of ECE, PDPM Indian Institute of Information Technology, Design and Manufacturing, Jabalpur.</li>
        <li>Participated in the SERB-sponsored workshop on Raman Spectroscopy: Basic, Experimental and Theoretical Methods, Department of Physics, Manipur University.</li>
      </ul>`,
      membership: "Reviewer, Elsevier journal <em>Vacuum</em>.",
      experience: `<ul>
        <li>Guest faculty (Assistant Professor), Department of Physics, Vikram Dev University, Jeypore, Odisha (Jan 2026 &ndash; Present).</li>
        <li>Guest lecturer, Department of Physics, Model Degree College, Boudh, Odisha (July 2025 &ndash; Jan 2026).</li>
      </ul>`
    }
  },
  "paramananda-padhi": {
    card: {"researchFocus": "Fluid Dynamics, Bio-Physics, Quantum Computing, Numerical Methods", "personName": "Dr. Paramananda Padhi, PhD"},
    name: "Paramananda Padhi, PhD", initials: "PP", role: "Assistant Professor (Guest Faculty)", spec: "",
    phone: "9439335979", emails: ["cfdphy@outlook.com"], links: [{ label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=NRxgZFYAAAAJ&hl=en" }],
    cv: "cv/paramananda-padhi.pdf", avatarSrc: "assets/paramananda-padhi.jpg",
    sections: {
      research: "Fluid Dynamics, Bio-Physics, Quantum Computing, Numerical Methods.",
      publications: `<ol>
        <li>Paramananda Padhi, S Udhayakumar, T V S Sekhar and R Sivakumar, &ldquo;Thermo-magneto-convection and mechanism of multiple eddy formation due to the applied magnetic field in a lid-driven cavity&rdquo;, <em>Eng. Res. Express</em> 3, 015013 (2021).</li>
        <li>P Mohanraj, Paramananda Padhi, and R Sivakumar, Enhanced higher order modulational instability in Parity-Time symmetric Fiber Bragg Grating system with modified saturable nonlinearity, <em>Journal of the Optical Society of America B</em>. <a href="https://doi.org/10.1364/JOSAB.471171" target="_blank" rel="noopener">DOI</a></li>
        <li>Paramananda Padhi, T V S Sekhar and R Sivakumar, &ldquo;Mechanism of heat transfer in Buoyancy driven nano-fluid flow&rdquo;, <em>Engineered Science</em> (Under Review).</li>
        <li>Paramananda Padhi, T V S Sekhar and R Sivakumar, &ldquo;Mechanism of Thermo-magneto convection in Buoyancy driven nano-fluid flow&rdquo;, <em>Engineering Research Express</em> (Under Review).</li>
      </ol>`
    }
  },
  "santilata-sahoo": {
    card: {"researchFocus": "Experimental Condensed Matter Physics, Thin Films, Photodetector, Adsorption Activity"},
    name: "Dr. Santilata Sahoo, PhD", initials: "SS", role: "Assistant Professor (Guest Faculty)", spec: "M.Sc. in Physics, CSIR NET (LS), GATE, GSET",
    phone: "7735682240", emails: [],
    links: [{ label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=S1469rEAAAAJ&hl=en" }],
    cv: "cv/santilata-sahoo.pdf", avatarSrc: "assets/santilata-sahoo.jpg",
    sections: {
      research: "Experimental Condensed Matter Physics, Thin Films, Photodetector, Adsorption Activity.",
      publications: `<ol>
        <li>Santilata Sahoo, Vishva Jain, D. V. Shah, R. Das, Aditi Pathak, &ldquo;Effect of Mo doping in vanadium pentoxide (V<sub>2</sub>O<sub>5</sub>) for dye degradation&rdquo;, <em>Journal of Crystal Growth</em>, 627 (2023) 127491. <a href="https://doi.org/10.1016/j.jcrysgro.2023.127491" target="_blank" rel="noopener">DOI</a></li>
        <li>Santilata Sahoo, Vishva Jain, D. V. Shah, R. Das, Aditi Pathak, Ramyaranjan Das, Adhish V. Raval, &ldquo;Effect of annealing on properties of facile grown V<sub>2</sub>O<sub>5</sub> nanoparticles and its application&rdquo;, <em>Journal of Materials Science: Materials in Electronics</em> 35, no. 22 (2024): 1548. <a href="https://doi.org/10.1007/s10854-024-13250-8" target="_blank" rel="noopener">DOI</a></li>
        <li>Sahoo, Santilata, Vishva Jain, Ramyaranjan Das, Dimple V. Shah, &ldquo;Facile synthesis of pure V<sub>2</sub>O<sub>5</sub> and mixed oxide V<sub>2</sub>O<sub>5</sub>-WO<sub>3</sub> nanoparticle and its photo-detection application&rdquo;, <em>Physica Scripta</em> 100, no. 12 (2025): 125949.</li>
        <li>Santilata Sahoo, R. Das, Vishva Jain, D. V. Shah, &ldquo;Effect of thermal annealing on the structural evolution and electrical behaviour of facile-synthesised V<sub>2</sub>O<sub>5</sub> nanoparticles&rdquo;, <em>Journal of Materials Science: Materials in Electronics</em> (Accepted).</li>
        <li>Jain, V. M., Santilata Sahoo, Ajay D. Zanpadiya, D. V. Shah, &ldquo;Synthesis of pure V<sub>2</sub>O<sub>5</sub> and V&ndash;Mo mixed oxide nanoparticles and their adsorption activity&rdquo;, <em>International Journal of Modern Physics B</em> (2025): 2550202. <a href="https://doi.org/10.1142/S0217979225502029" target="_blank" rel="noopener">DOI</a></li>
        <li>Jain, V. M., Zanpadiya, A. D., Doshi, Y. N., Sahoo, S., Shah, D. V. (2025), &ldquo;Synthesis and study of facile grown WO<sub>3</sub> nanoparticles and its feasible adsorption activity&rdquo;, <em>International Journal of Modern Physics B</em>, 39(29n30), 2550259. <a href="https://doi.org/10.1142/S0217979225502595" target="_blank" rel="noopener">DOI</a></li>
        <li>Aditi Pathak, Yash N. Doshi, Dimple V. Shah, Hiren N. Desai, Piyush B. Patel, Santilata Sahoo, &ldquo;Optimizing the Performance of (Sb<sub>0.2</sub>Sn<sub>0.8</sub>)<sub>0.5</sub>(S<sub>0.9</sub>Se<sub>0.1</sub>)<sub>0.5</sub> Crystal-Based Self-Powered Photodetectors&rdquo;, <em>Journal of Crystal Growth</em> (2023): 127494. <a href="https://doi.org/10.1016/j.jcrysgro.2023.127494" target="_blank" rel="noopener">DOI</a></li>
        <li>Pathak, Aditi, Yash N. Doshi, Dimple V. Shah, Hiren N. Desai, Piyush B. Patel, Santilata Sahoo, Adhish V. Raval, &ldquo;Advancing photodetection capabilities via Pb-induced modifications in SnSe crystals&rdquo;, <em>Journal of Materials Science: Materials in Electronics</em> 35, no. 18 (2024): 1197. <a href="https://doi.org/10.1007/s10854-024-12944-3" target="_blank" rel="noopener">DOI</a></li>
        <li>Yadav, Sunita J., Israr Ahmed Shaikh, Santilata Sahoo, D. V. Shah, &ldquo;Investigating the structural and magnetic properties of Fe<sub>3</sub>Se<sub>4</sub> nanoparticles and its photocatalytic application&rdquo;, <em>Physica B: Condensed Matter</em> 691 (2024): 416358. <a href="https://doi.org/10.1016/j.physb.2024.416358" target="_blank" rel="noopener">DOI</a></li>
        <li>Yadav, S. J., Shaikh, I. A., Sahoo, S., Shah, D. V. (2025), &ldquo;Photocatalytic performance and structural properties of Fe<sub>7</sub>Se<sub>8</sub> nanoparticles synthesized by solid-state reaction method&rdquo;, <em>Journal of Materials Science: Materials in Electronics</em>, 36(23), 1462. <a href="https://doi.org/10.1007/s10854-025-15563-8" target="_blank" rel="noopener">DOI</a></li>
        <li>Lad, M. U., Raval, K., Sahoo, S. P., Vaja, C. R. (2024), &ldquo;Studies of Structural and Optical Properties of Nickel Chloride and Glycine Doped Potassium Hydrogen Phthalate (KHP) Crystal&rdquo;, <em>Key Engineering Materials</em>, 995, 67&ndash;73.</li>
        <li>Agrawal, N. S., Vyas, P. R., Patel, I. B., Shah, D. V., Sahoo, S. (2026), &ldquo;Investigating optical, mechanical and thermal properties of pristine glycine LiNO<sub>3</sub> and doped samples&rdquo;, <em>International Journal of Modern Physics B</em>, 2650090.</li>
      </ol>`,
      patents: `<ol>
        <li>Santilata Sahoo, Sunita Jeetubhai Yadav, Aditi Pathak, Yash N. Doshi, Vishva M. Jain, Dimple V. Shah, Design Patent: Application No. 422343-001, CBR Number 211817, CBR Date 04/07/2024 (Design Accepted and Published).</li>
        <li>Vishva Mahavir Jain, Yash N. Doshi, Santilata Sahoo, Rahul Hasmukhlal Shah, Maunik Jani, Dimple Shah, Design Patent: Application No. 459361-001, CBR Number 207984, CBR Date 19/05/2025 (Design Accepted and Published).</li>
      </ol>`
    }
  },
  "preeti-das": {
    card: {"researchFocus": "Biosensor, Fiber Optic Sensor, Nano photonics", "objectPosition": "center"},
    name: "Dr. Preeti Das, PhD", initials: "PD", role: "Assistant Professor (Guest Faculty)", spec: "",
    phone: "7205681268", emails: ["das.preetidas.preeti@gmail.com"],
    links: [{ label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=GvAlstwAAAAJ&hl=en" }],
    cv: "cv/preeti-das.pdf", avatarSrc: "assets/preeti-das.jpg",
    sections: {
      education: `<table style="width:100%;border-collapse:collapse;font-size:14.5px;">
        <tr><td style="padding:4px 8px 4px 0;"><strong>Ph.D.</strong></td><td style="padding:4px 8px;">Physics (Materials Physics)</td><td style="padding:4px 8px;">Berhampur University</td><td style="padding:4px 8px;">2025</td><td style="padding:4px 0;">Awarded</td></tr>
        <tr><td style="padding:4px 8px 4px 0;"><strong>M.Phil.</strong></td><td style="padding:4px 8px;">Physics</td><td style="padding:4px 8px;">Berhampur University</td><td style="padding:4px 8px;">2017</td><td style="padding:4px 0;">Passed</td></tr>
        <tr><td style="padding:4px 8px 4px 0;"><strong>M.Sc.</strong></td><td style="padding:4px 8px;">Physics</td><td style="padding:4px 8px;">Berhampur University</td><td style="padding:4px 8px;">2014</td><td style="padding:4px 0;">First Class</td></tr>
        <tr><td style="padding:4px 8px 4px 0;"><strong>B.Sc. (Hons)</strong></td><td style="padding:4px 8px;">Physics (Honours)</td><td style="padding:4px 8px;">Berhampur University</td><td style="padding:4px 8px;">2012</td><td style="padding:4px 0;">First Class Distinction</td></tr>
        <tr><td style="padding:4px 8px 4px 0;"><strong>+2 Science</strong></td><td style="padding:4px 8px;">Physics, Chemistry, Math, Stats</td><td style="padding:4px 8px;">CHSE, Odisha</td><td style="padding:4px 8px;">2009</td><td style="padding:4px 0;">First Division</td></tr>
        <tr><td style="padding:4px 8px 4px 0;"><strong>10th (HSCE)</strong></td><td style="padding:4px 8px;">General Subjects</td><td style="padding:4px 8px;">BSE, Odisha</td><td style="padding:4px 8px;">2007</td><td style="padding:4px 0;">First Division</td></tr>
      </table>
      <p style="margin:10px 0 0;font-size:14.5px;"><strong>Ph.D. Thesis:</strong> Spinel and Perovskite Oxides for Sensing Application.</p>`,
      research: "Optical fiber-based sensors; materials physics and nanotechnology (spinel &amp; perovskite oxides); biosensors (non-invasive blood glucose, sialic acid sensing for cancer detection); surface plasmon resonance and interferometry-based gas/chemical sensors.",
      experience: `<ul>
        <li>Assistant Professor (Guest Faculty) &mdash; Department of Physics, Vikram Dev University (June 2026 &ndash; Present).</li>
        <li>Assistant Professor (Guest Faculty) &mdash; Department of Mathematics, Central University of Odisha, Koraput (July 2025 &ndash; May 2026).</li>
        <li>Assistant Professor (Guest Faculty) &mdash; Department of Physics, Khallikote Unitary University, Berhampur (June 2024 &ndash; April 2025).</li>
        <li>Guest Faculty &mdash; Department of Physics, Vikram Dev Autonomous College, Jeypore (Sessions: 2017&ndash;2018, 2018&ndash;2019, July 2019 &ndash; Sept 2019).</li>
        <li>Guest Faculty &mdash; Department of Physics, S.B. Rath Govt. (Auto) Women&rsquo;s College, Berhampur (July 2016 &ndash; March 2017).</li>
      </ul>`,
      workshops: `<ul>
        <li>Poster Presentation: &ldquo;Tailored Co<sub>3</sub>O<sub>4</sub> Nanoparticle-Coated Optical Fibers for Enhanced Sialic Acid Sensing: An Application towards Cancer Detection&rdquo; &mdash; International Conference on Advanced Functional Materials and Devices (AFMD-2024), SRM Institute of Science and Technology, Feb 26&ndash;29, 2024.</li>
        <li>Paper Presentation: &ldquo;An Ultra-Sensitive Acetone Detection in Co<sub>3</sub>O<sub>4</sub> Tailored Nanostructures-Coated Optical Fibers at Room Temperature&rdquo; &mdash; 7th International Conference on Nanoscience and Nanotechnology (ICONN-2023), SRM IST, March 27&ndash;29, 2023.</li>
        <li>Poster Presentation &amp; Award: &ldquo;Enhanced Acetone Gas Detection Using LaFeO<sub>3</sub> and Cobalt-Doped LaFeO<sub>3</sub> Coated Optical Fiber Sensors&rdquo; &mdash; Research Scholars&rsquo; Conclave, Berhampur University, Sept 28, 2024. Secured 1st Position in Physiochemical Sciences.</li>
        <li>Poster Presentation &amp; Award: &ldquo;Enhanced Acetone Sensing at Room Temperature using Tailored Co<sub>3</sub>O<sub>4</sub> Nanostructures-Coated Optical Fibers: An Application towards Non-invasive Blood Glucose Sensor&rdquo; &mdash; Research Scholars&rsquo; Conclave, Berhampur University, Sept 23, 2023. Secured 2nd Position.</li>
      </ul>`,
      publications: `<ol>
        <li>P. Das, B. C. Behera, S. K. Panigrahy, A. K. Sahu, S. K. Tripathy, &ldquo;Enhanced acetone sensing at room temperature using tailored Co<sub>3</sub>O<sub>4</sub> nanostructures-coated optical fibers: An application towards non-invasive blood glucose sensor&rdquo;, <em>Surfaces and Interfaces</em>, 41, 103256.</li>
        <li>P. Das, B. C. Behera, S. P. Dash, A. N. ESR, K. D. B, N. K. Sahoo, S. K. Tripathy, &ldquo;Co<sub>3</sub>O<sub>4</sub> Magnetic Nanoparticles-Coated Optical Fibers for Sensing Sialic Acid&rdquo;, <em>ACS Applied Nano Materials</em>, 5 (7), 8973&ndash;8981.</li>
        <li>D. Bhuvanesh, A. N. ESR, P. Praveen, P. Das, S. K. Tripathy, B. C. Behera, &ldquo;Investigation of glucose sensing via controlled copper concentration in CuO for non-enzymatic glucose biosensor&rdquo;, <em>ECS Journal of Solid State Science and Technology</em>, 12 (11), 117004.</li>
        <li>S. K. Panigrahy, P. Das, S. K. Tripathy, &ldquo;Agricultural soil health monitoring using photonic crystal fiber based on combined principles of surface plasmon resonance and interferometry for lead ion detection&rdquo;, <em>Journal of Nanophotonics</em>, 17 (3), 036013.</li>
        <li>N. Pattanayak, P. Das, M. R. Sahoo, P. Panda, M. Pradhan, K. Pradhan, et al., &ldquo;Glucose sensing using pristine and Co-doped hematite fiber-optic sensors: Experimental and DFT analysis&rdquo;, <em>Langmuir</em>, 41 (13), 8866&ndash;8875.</li>
        <li>K. C. Nayak, A. K. Sahu, P. Das, S. K. Tripathy, &ldquo;Performance enhancement of Co<sub>3</sub>O<sub>4</sub>@rGO nanocomposite-coated optical fiber for acetone sensing&rdquo;, <em>AIP Conference Proceedings</em>, 3198 (1), 020038.</li>
        <li>A. K. Sahu, K. C. Nayak, P. Das, S. K. Tripathy, &ldquo;Tailoring Co<sub>3</sub>O<sub>4</sub>@ZnO Nano Composite Coating for Acetone Detection Using Unclad Optical Fiber Sensor at Room Temperature&rdquo;, <em>2023 IEEE Workshop on Recent Advances in Photonics (WRAP)</em>, 1&ndash;3.</li>
        <li>P. Das, B. C. Behera, A. K. Sahu, A. N. ESR, S. K. Tripathy, &ldquo;Enhanced Optical Sensing of Sialic Acid using a Flattened Balloon-Shaped Fiber Functionalized with Co<sub>3</sub>O<sub>4</sub> Nanoparticles&rdquo;, <em>Optics Communications</em>, 133705.</li>
      </ol>`
    }
  },
  "lipsa-rani-karna": {
    card: {"researchFocus": "Thin Film, Perovskite Solar Cell — Fabrication and Characterizations, SCAPS-1D"},
    name: "Dr. Lipsa Rani Karna, PhD", initials: "LK", role: "Assistant Professor (Guest Faculty)", spec: "M.Sc., GATE",
    phone: "9439228362", emails: ["lipsaranikarna1997@gmail.com"],
    links: [{ label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=N7BPtwQAAAAJ&hl=en" }],
    cv: "cv/lipsa-rani-karna.pdf", avatarSrc: "assets/lipsa-rani-karna.jpg",
    sections: {
      research: "Thin Film, Perovskite Solar Cell &mdash; Fabrication and Characterizations, SCAPS-1D.",
      publications: `<ol>
        <li>Karna, L. R., Upadhyay, R., Ghosh, A. All-inorganic perovskite photovoltaics for power conversion efficiency of 31%. <em>Scientific Reports</em>, vol. 13, p. 15212, 2023.</li>
        <li>Karna, L. R., Upadhyay, R., Ghosh, A. Numerical investigation on non-toxic double perovskites A2(BB')X6 for all inorganic efficient photovoltaics. <em>Solar Energy</em>, vol. 281, p. 112843, 2024.</li>
        <li>Karna, L. R., Upadhyay, R., Ghosh, A. Defect controlled photovoltaic performances in HTL-free inorganic Bi-based perovskite-inspired solar cells. <em>Materials Chemistry and Physics</em>, vol. 349, p. 131837, 2025.</li>
      </ol>`,
      workshops: `<ul>
        <li>Advanced Training program on Nanofabrication and Characterization Techniques in Photovoltaic Cell module, supported by MoE, Govt. of India, at CNSE, IISc Bangalore, 17-27 May 2022.</li>
        <li>Workshop on Electronic Structure Calculations for Molecules and Materials, sponsored by SERB, DST, at Dept. of Physics, Bharathiar University, 17-24 April 2023.</li>
        <li>Oral presentation, International Conference on Advanced Materials for Emerging Technologies (ICAMET-2023), Netaji Subhas University of Technology, New Delhi, May 4-6, 2023.</li>
        <li>Oral presentation, International Conference on Recent Advances in Science and Technology, IITyam India Academy, New Delhi, Nov 4-5, 2023.</li>
        <li>Oral presentation, International Conference on Recent Advances in Materials and Computational Methods (ICRAMCM-2024), Arignar Anna Govt. Arts &amp; Science College, Karaikal, 23-24 Oct 2024.</li>
        <li>Poster presentation, Emerging Trends in Advanced Materials (ETAM-2025), CSIR-Central Glass &amp; Ceramic Research Institute, Kolkata, Feb 06-07, 2025.</li>
        <li>1st Hands-on-Training Program on Density Functional Theory Computations of Advanced Materials (DFT-Advanced), Centre for Advanced Computational Research, Delhi (online), 17-26 Dec 2025.</li>
      </ul>`,
      experience: "Guest faculty at the Department of Physics, Sonepur College, Sonepur, Odisha, from 14/08/25 to 30/04/26."
    }
  },
  "gopal-hansdah": {
    card: {"researchFocus": "III-Nitride Semiconductors, Pyroelectric Effects & Thermal Transport, Optoelectronic Applications", "objectPosition": "center"},
    name: "Dr. Gopal Hansdah, PhD", initials: "GH", role: "Assistant Professor (Guest Faculty)", spec: "",
    links: [{ label: "Google Scholar profile", url: "https://scholar.google.com/citations?hl=en&user=kEYnK4QAAAAJ&view_op=list_works&sortby=pubdate" }, { label: "ResearchGate profile", url: "https://www.researchgate.net/profile/Gopal-Hansdah" }],
    phone: "9668811405", emails: ["gopalhansdah25@gmail.com"],
    cv: "cv/gopal-hansdah.pdf", avatarSrc: "assets/gopal-hansdah.jpg",
    sections: { research: "III-Nitride Semiconductors, Pyroelectric Effects & Thermal Transport, Optoelectronic Applications." }
  },
  "alok-ranjan-sahoo": {
    card: {"researchFocus": "Density Functional Theory, Electronic Spin Transport, NEGF, 2D Materials", "objectPosition": "center"},
    name: "Dr. Alok Ranjan Sahoo, PhD", initials: "AS", role: "Assistant Professor (Guest Faculty)", spec: "",
    links: [{ label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=nNCrPp4AAAAJ&hl=en" }],
    phone: "9444129475", emails: [],
    cv: "cv/alok-ranjan-sahoo.pdf", avatarSrc: "assets/alok-ranjan-sahoo.jpg",
    sections: { research: "Density Functional Theory, Electronic Spin Transport, NEGF, 2D Materials." }
  },
  "bikash-chandra-swain": {
    card: {"researchFocus": "Single-Molecule Biophysics"},
    name: "Dr. Bikash Chandra Swain, PhD", initials: "BS", role: "Assistant Professor (Guest Faculty)", spec: "",
    phone: "9438763890", emails: [],
    links: [
      { label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=85MmpgkAAAAJ&hl=en" },
      { label: "Personal website", url: "https://bikashbiophy.github.io/" }
    ], cv: "cv/bikash-chandra-swain.pdf", avatarSrc: "assets/bikash-chandra-swain.jpg",
    sections: { research: "Single-Molecule Biophysics." }
  },
  "paresh-samal": {
    card: {"role": "Laboratory Assistant-cum-Storekeeper"},
    name: "Paresh Samal", initials: "PS", role: "LASK, Department of Physics",
    spec: "",
    phone: "7008521058", emails: ["pareshsamal.ps@gmail.com"], links: [], cv: null, avatarSrc: "assets/paresh-samal.jpg",
    sections: {
      education: "<ul><li>M.Sc. Physics &mdash; College of Basic Science &amp; Humanities, OUAT</li><li>B.Sc. &mdash; Fakir Mohan University</li><li>CHSE &mdash; Bhadrak Junior College</li></ul>"
    }
  },
  "dhabaleswar": {
    card: {},
    name: "Shri Dhabaleswar Nayak", initials: "SD", role: "Junior Assistant cum DEO", spec: "", phone: "7008216298", emails: [], links: [], cv: null, avatarSrc: "assets/dhabaleswar.jpg",
    sections: {
      education: "<ul><li>M.A. Philosophy &mdash; Vikram Dev University, Jeypore</li><li>B.A. Philosophy &mdash; Vikram Deb (Auto.) College, Jeypore</li><li>+2 Arts &mdash; Vikram Deb (Auto.) College, Jeypore</li><li>10th &mdash; Govt. High School, Jeypore</li></ul>"
    }
  },
  "kamal-lochan": {
    card: {"objectPosition": "center 15%", "zoom": "1.3"},
    name: "Shri Kamal Lochan Nayak", initials: "KL", role: "Support Staff", spec: "", phone: "9439839668", emails: [], links: [], cv: null, avatarSrc: "assets/kamal-lochan.jpg"
  },
  "ashutosh-lenka": {
    card: {"role": "Post Graduate Teacher (PGT) \u2013 Physics"}, noDetails: true,
    name: "Ashutosh Lenka", initials: "AL", role: "Post Graduate Teacher (PGT) \u2013 Physics, Vikram Dev Higher Secondary School",
    spec: "", phone: "", emails: [], links: [], cv: null, avatarSrc: "assets/ashutosh-lenka.jpg", sections: {}
  },
  "subham-prasad-biswas": {
    card: {"role": "Post Graduate Teacher (PGT) \u2013 Physics (Guest Faculty)"}, noDetails: true,
    name: "Subham Prasad Biswas", initials: "SB", role: "Post Graduate Teacher (PGT) \u2013 Physics (Guest Faculty), Vikram Dev Higher Secondary School",
    spec: "", phone: "9556530672", emails: ["subhamprbiswas@gmail.com"], links: [], cv: null, avatarSrc: "assets/subham-prasad-biswas.jpg", sections: {}
  },
  "dushmant-naik": {
    card: {"role": "Post Graduate Teacher (PGT) \u2013 Physics"}, noDetails: true,
    name: "Dushmant Naik", initials: "DN", role: "Post Graduate Teacher (PGT) \u2013 Physics, Vikram Dev Higher Secondary School",
    spec: "", phone: "", emails: [], links: [], cv: null, avatarSrc: "assets/dushmant-naik.jpg", sections: {}
  }
};

const ORDER = {
  "faculty": [
    "gyana-ranjan-mohanty",
    "aishwarya-madhuri",
    "paramananda-padhi",
    "santilata-sahoo",
    "preeti-das",
    "lipsa-rani-karna",
    "gopal-hansdah",
    "alok-ranjan-sahoo",
    "bikash-chandra-swain"
  ],
  "support": [
    "paresh-samal",
    "kamal-lochan",
    "dhabaleswar"
  ],
  "hss": [
    "ashutosh-lenka",
    "subham-prasad-biswas",
    "dushmant-naik"
  ]
};

window.FACULTY_DATA = { SECTION_ORDER, FACULTY, ORDER };
window.dispatchEvent(new Event('facultydata-ready'));
})();
