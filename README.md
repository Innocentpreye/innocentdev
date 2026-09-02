innocentdev is a portfolio website for Innocent Iganran. It is not a single SaaS product; it is a curated presentation layer for multiple product and interface projects. The site is designed to help a potential client move from introduction to work samples, visual showcase, technical stack, process, and contact.

What the site presents

The portfolio currently includes featured work such as:

•
SmartJob AI — an AI-oriented career and job-application product.

•
Task Manager App — a productivity and workflow interface.

•
Fashion App — an e-commerce interface.

•
CareerSim Pro — a career-path simulation and planning application.

•
Aurelia Grand Hotel — a hospitality landing-page concept.

It also contains visual explorations covering dashboards, finance interfaces, mobile app concepts, e-commerce, beauty and wellness, health, logistics, and other interface directions.

Site structure

The website is organized into the following sections:

•
Hero: Name, role, availability, short positioning statement, profile image, work CTA, and project statistics.

•
About: Full-stack and AI-product positioning with a short explanation of the work approach.

•
Featured Work: Clickable project rows linking to live project deployments.

•
Interface Explorations: A visual gallery of dashboard, mobile, e-commerce, health, beauty, and other interface work.

•
Videos: Demonstration clips for selected work.

•
Stack: A presentation of technical skills and tools.

•
Process: The working stages used to take a product from idea toward delivery.

•
Contact: A direct route for starting a project conversation.

Technical implementation

The site is implemented as a static front-end portfolio using:

•
HTML5 for semantic page structure, navigation, project sections, showcase content, videos, and contact elements.

•
CSS3 for the dark visual system, responsive layouts, typography, image presentation, animated effects, responsive breakpoints, and hover states.

•
Vanilla JavaScript for the custom cursor, mobile navigation, scroll-based navbar state, smooth scrolling, intersection-observer reveal animations, project-row transitions, skill animations, process-card animations, active navigation state, and video playback behavior.

•
Fontshare web fonts for Clash Display and Satoshi typography.

•
Static media assets including WebP images, PNG profile imagery, and MP4 project demonstrations.

•
Vercel-linked project URLs for featured project demos.

Interaction details

The portfolio uses progressive visual effects rather than a framework-heavy implementation. Sections reveal as they enter the viewport, project rows animate into place, the navigation responds to scroll position, the mobile menu can be opened and closed, and project videos play or pause based on their visibility.

Featured project rows link to live demos, including the SmartJob AI, Task Manager, Fashion App, CareerSim Pro, and Aurelia Grand Hotel deployments.

Run locally

This is a static website with no backend, database, or environment variables required for the current implementation.

Clone the repository:

Bash


git clone https://github.com/Innocentpreye/innocentdev.git
cd innocentdev



Open index.html directly in a browser, or serve the directory locally:

Bash


python3 -m http.server 8000



Then visit:

Plain Text


http://localhost:8000



Repository structure

Plain Text


innocentdev/
├── index.html            # Portfolio page structure and project links
├── script.js             # Navigation, animation, reveal, and video behavior
├── style.css             # Visual system, layouts, effects, and responsive rules
├── Profile/              # Profile image asset
├── DASHBOARD DESIGN/     # Dashboard screenshots and demonstrations
├── E-COMMERCE/           # E-commerce visual assets
├── BEAUTY/               # Beauty and wellness visual assets
├── HEALTH/               # Health-related video assets
├── MOBILE APP DESIGN/    # Mobile interface assets and demonstrations
└── .replit               # Replit project configuration



Portfolio positioning

This repository is best understood as a visual portfolio and project directory, not as the primary proof of backend engineering or production rescue. It helps a buyer see product range, interface quality, responsive presentation, and live project links in one place.

For the AI app rescue positioning, the strongest supporting repositories remain careersim-pro, smartjob-ai, and the documented finance dashboard. This portfolio site should link to those projects and make the rescue and production work easy to find rather than presenting every visual category with equal weight.

Recommended maintenance

The next improvement should be to make the featured project descriptions more specific about the problem solved, the user flow, the technology used, and the current status of each project. The site should lead with AI applications and dashboards before secondary visual explorations.

The statistics shown on the site, such as “5+ Live Projects,” should be kept accurate and updated as projects are deployed or removed. Any claim about clients, users, revenue, scale, or production performance should be added only when it can be verified.

Author

Built by Innocent Iganran.

