# Dental Design Research

**Dental Design Research** is an independent research initiative focused on understanding workflows, tools, and collaboration in modern dental design and digital dentistry.

The project explores how dental clinics, laboratories, and CAD/CAM designers work today — identifying challenges, gaps, and opportunities for improvement through structured research and data analysis.

---

## Website

Official website:  
https://dentaldesignresearch.com

This site is hosted using **GitHub Pages** and serves as the public landing page for the research project.

---

## Research Focus

The research currently focuses on:

- Dental CAD/CAM workflows  
- Collaboration between clinics, labs, and designers  
- Communication challenges and handoff processes  
- Tools and software used in dental design  
- Operational and scalability pain points  

All research is **non-clinical** and does not involve patient data.

---

## Research Ethics & Privacy

- Participation in surveys and interviews is voluntary  
- No patient or protected health information (PHI) is collected  
- Responses are analyzed in aggregated and anonymized form  
- Data is used strictly for research and exploratory purposes  

More details are available on the website’s **Research Ethics** page.

---

## Repository Structure
/
├── index.html # Main landing page
├── sitemap.xml # Sitemap for search engines
├── og-image.jpg # Open Graph image
└── CNAME # Custom domain configuration


---

## Deployment

This repository is deployed automatically via **GitHub Pages**.

- Branch: `main`
- Deployment source: root directory
- Custom domain configured via `CNAME`

---

## Contact

For questions or research inquiries, please contact:

**info@dentaldesignresearch.com**

---

## License

Content and materials in this repository are provided for informational and research purposes only.  
All rights reserved.


## Local styles and assets

The site serves its fonts, background image, Tailwind CSS, and Brevo form stylesheet from `assets/`. After changing Tailwind classes in an HTML file, rebuild the committed CSS with:

```sh
npm ci
npm run build:css
```

The Brevo form and chat, Google Analytics, and reCAPTCHA still require their respective external services. Font license files are in `assets/fonts/`.
