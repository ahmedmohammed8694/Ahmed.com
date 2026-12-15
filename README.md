# Mohammed Ahmed - Professional Portfolio Website & Resume

A modern, high-converting, and executive-level personal portfolio website and ATS-compliant dual-version resume built with modern web technologies.

---

## 🌟 Live Features & Architecture

- **Executive Aesthetic:** Tailored Dark Mode (default) with smooth Light Mode toggle.
- **Dynamic Micro-Interactions:** Smooth scrolling, intersection observers, active navigation indicators, and counter animations.
- **Hero & Value Proposition:** High-contrast headline, availability badge, quick-action CTAs, and portrait frame.
- **4 Key Career Metrics:** 8+ Years Total Experience (5+ EdTech & SaaS), 97% CSAT, 95% Retention, 95% CRM Automation.
- **Curated Case Studies & Filter Tabs:** Interactive filtering for CRM Automation, Retention & Growth, and Program Delivery.
- **Career Timeline & Education:** Chronological track covering roles at iamneo, Turito, Vedantu, Destination Insurance, and Tata Business Services, paired with MCA & B.Sc. credentials.
- **Visual Skills Matrix:** Categorized skill cards with animated progress indicators.
- **Certifications & Honors:** Reveal 11 Accelerator, Corporate RNR Awards, and State-Level Workshops.
- **Interactive Contact Form & Direct Channels:** Client-side validation, direct email/phone links, and mailto integration.
- **Integrated Resume System:**
  - `Mohammed_Ahmed_Resume.pdf`: Publication-quality 2-page print-ready PDF.
  - `resume.html`: Dedicated web resume with dedicated `@media print` styling.
  - `resume.md`: Plaintext ATS-compatible markdown version.

---

## 📁 Repository Structure

```text
├── index.html                 # Main Portfolio Single-Page Application
├── style.css                  # Custom Vanilla CSS Design System & Responsive Layout
├── script.js                  # Theme Toggle, Filter Tabs, Nav Observer & Form Logic
├── resume.html                # Interactive & Print-Ready Web Resume
├── resume.md                  # ATS-Optimized Markdown Resume
├── Mohammed_Ahmed_Resume.pdf  # Verified 2-Page Executive PDF
└── assets/                    # Media Assets & Placeholders
    ├── profile-placeholder.svg# Default Hero Portrait Placeholder
    ├── project-crm.svg        # CRM Automation Banner
    ├── project-upskilling.svg # Enterprise Delivery Banner
    ├── project-dashboard.svg  # Retention Dashboard Banner
    └── project-insurance.svg  # Insurance Advisory Banner
```

---

## 📸 Asset Checklist & Customization

To personalize the website with your real photos and screenshots, simply drop your files into the `assets/` folder with the following recommended specs:

| File Name | Placement | Recommended Format | Recommended Dimensions | Description |
| :--- | :--- | :--- | :--- | :--- |
| `assets/profile.jpg` | Hero Portrait | JPG or PNG | **800 × 800 px** (1:1 Square) | High-resolution professional headshot with clean background. |
| `assets/project1.png` | Project Card 1 (CRM) | PNG or WebP | **1200 × 675 px** (16:9 Landscape) | Screenshot of your CRM pipeline, automation trigger, or workflow diagram. |
| `assets/project2.png` | Project Card 2 (Delivery) | PNG or WebP | **1200 × 675 px** (16:9 Landscape) | Screenshot or graphic of program delivery milestones / dashboard. |
| `assets/project3.png` | Project Card 3 (Retention) | PNG or WebP | **1200 × 675 px** (16:9 Landscape) | Screenshot of your Excel / Google Sheets retention & KPI tracking model. |
| `assets/project4.png` | Project Card 4 (Insurance) | PNG or WebP | **1200 × 675 px** (16:9 Landscape) | Mockup or process diagram of consultative advisory flow. |

*(Note: The website is currently loaded with sleek SVG vector placeholders so it works out of the box with zero broken images until you swap in your photos.)*

---

## 🚀 How to Run & Deploy

### 1. Run Locally
Because this project uses vanilla HTML, CSS, and JavaScript with no external build step:
- Simply double-click `index.html` to open it in any web browser (Chrome, Edge, Firefox, Safari).
- Or run a local development server:
  ```bash
  # Using Python:
  python -m http.server 8080

  # Or using Node.js:
  npx serve .
  ```
  Then open `http://localhost:8080` in your browser.

### 2. Deploy to Vercel (1-Click)
1. Push this repository to your GitHub account (`git push origin main`).
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import this repository. Since it is static HTML, no build configuration is required.
4. Click **Deploy**. Your custom portfolio is live worldwide with free SSL.

### 3. Deploy to Cloudflare Pages
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages**.
2. Select **Create application** > **Pages** > **Connect to Git**.
3. Select your repository.
4. Set **Build command** to empty and **Build output directory** to `./`.
5. Click **Save and Deploy**.
