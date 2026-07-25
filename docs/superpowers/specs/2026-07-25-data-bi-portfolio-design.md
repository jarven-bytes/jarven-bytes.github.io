# Data & BI Portfolio Design

## Goal

Create a recruiter-facing personal portfolio for Jiawen Lei that positions him as a Data & BI Professional. The site should communicate cross-industry capability, with healthcare as the deepest domain strength, and give recruiters a quick way to understand his experience, credentials, and contact options.

## Publishing Target

- GitHub repository: `leiwen1994/leiwen1994.github.io`
- Public site: `https://leiwen1994.github.io`
- Hosting: GitHub Pages, using the free `github.io` subdomain.

## Audience And Positioning

- Primary audience: recruiters and hiring managers for Data Analyst, BI Analyst, and BI Developer roles.
- Primary headline: `Data & BI Professional`.
- Positioning: a hybrid analytics and business-intelligence professional who builds trusted data solutions, dashboards, reporting, and automated workflows.
- Domain message: healthcare claims, enrollment, compliance, and reporting are strong proof points, but the site must make clear that the underlying skills transfer to other industries.

## Site Structure

The website is a small multi-page portfolio. The landing page is an overview only; detailed information belongs on focused pages.

1. Home (`/`)
   - Minimal overview with Jiawen Lei's name, Data & BI Professional positioning, and five navigation routes.
   - Routes: Personal Profile, Experience, Education, Credentials & Growth, Contact.
   - No resume content and no portrait on the landing page.
   - Subtle animated data-trace lines, nodes, and staged text entry create movement without distracting from the content.

2. Personal Profile (`/about` or equivalent)
   - Professional headshot supplied by the user.
   - Summary of location, role focus, tools, healthcare domain strength, and cross-industry relevance.
   - Tools include SQL Server, Power BI, DAX, SSIS, SSRS, dimensional modeling, and data quality practices.

3. Experience (`/experience` or equivalent)
   - Detailed role history for Health Plan of San Joaquin / Mountain Valley Health Plan, KHS Health Care, and Microsoft.
   - Each role includes the company, title, dates, a concise role summary, and resume-grounded accomplishment bullets.
   - Emphasize measurable outcomes: 3M+ records analyzed, 13% less manual processing, 40% faster query execution, and support for 1,000+ downstream reports.

4. Education (`/education` or equivalent)
   - MS in Data Analytics, McDaniel College, 2025.
   - BS in Information Sciences, University of Maryland at College Park, 2020.
   - Explain how each degree supports the professional practice without inventing coursework, honors, or academic projects that have not been supplied.

5. Credentials & Growth (`/credentials` or equivalent)
   - Framed as an expandable record of credentials and continued professional development, not an Oracle-only page.
   - Current credentials:
     - MySQL 8.0 Database Developer Certified Professional, Oracle, issued 2025.
     - MySQL Implementation Certified Associate, Oracle, issued 2025.
   - Each credential title links to the user-provided Oracle badge URL in the order supplied:
     1. `https://catalog-education.oracle.com/ords/certview/sharebadge?id=F24D8200AF6C052D428D11E18FE1423ABADAD8794AFE595581607A8676061701`
     2. `https://catalog-education.oracle.com/ords/certview/sharebadge?id=D369014F8FCE097E74C3E4BBAAD1CAEE30994E36CD1340667E6DFC386FC84B04`
   - Include a forward-looking placeholder for future credentials.

6. Contact (`/contact` or equivalent)
   - Do not display or download a resume on this page.
   - Email icon: `mailto:jarven.lei@gmail.com`, opening the visitor's default email application with the recipient prefilled.
   - LinkedIn icon: `https://www.linkedin.com/in/jarven-lei-81b53223b/`.
   - Use accessible labels and tooltips for both icon-only controls.

## Visual Direction

- Clean editorial portfolio rather than a dashboard or corporate template.
- Light, neutral background with deep green as the primary accent and coral as a secondary accent.
- Serif display type for page titles and a readable sans-serif for body copy.
- The headshot appears only on the Personal Profile page.
- Avoid decorative cards, gradients, bokeh, and excessive dashboard styling.
- Keep content dense enough for recruiter scanning while allowing generous whitespace.

## Interaction And Motion

- Motion should feel deliberate and calm, not gimmicky.
- Home page: data-trace lines move horizontally, small nodes pulse, and title text enters in sequence.
- Navigation routes animate their underline and arrow on hover/focus.
- Page changes use a short fade-and-rise transition.
- Personal information rows may reveal supporting detail on hover/focus.
- All animation must honor `prefers-reduced-motion` and remain fully usable with keyboard navigation.

## Technical Approach

- Build as a static website suitable for GitHub Pages.
- Use semantic HTML, responsive CSS, and small vanilla JavaScript only for navigation and motion.
- Use separate page URLs or a static-site routing approach that works directly on GitHub Pages; do not require a server.
- Store the professional photo in the repository as an optimized web image.
- Use Lucide icons for email and LinkedIn controls.
- Provide standard metadata, page titles, favicon, Open Graph preview data, and a basic 404 page.

## Content Boundaries

- Use only resume-provided experience facts and user-supplied profile details.
- Do not publish the user's phone number.
- Do not claim unverified education coursework, projects, honors, or future certifications.
- Treat the Oracle badge URLs as mapped in the order provided; confirm if the user later says the order is reversed.

## Verification

- Test all internal routes, email and LinkedIn links, and Oracle badge links.
- Validate desktop and mobile layouts, including the reduced-motion experience.
- Run a production build or static-server check before publishing.
- Confirm GitHub Pages serves `https://leiwen1994.github.io` after the production push.
