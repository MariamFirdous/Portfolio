# Mariam Builds — Personal Portfolio

A responsive personal portfolio for Mariam Firdous, a Computer Science and Engineering student focused on full-stack web development, Flutter applications, and software that makes health information easier to understand.

The site presents my background, skills, experience, projects, resume, social links, and a validated contact form in a single-page, hash-routed interface.

## Live sections

- **Home:** Introduction and resume link
- **About:** Education, specialisation, interests, career goal, experience, and achievements
- **Skills:** Languages, frameworks, and tools
- **Projects:** Details and technology used for CuraNova and SwasthyaVaani
- **Contact:** Validated contact form and social links

## Featured projects

### CuraNova

CuraNova is a web application that explains common medical report terms in plain language. It identifies recognised tests in pasted report text, provides descriptions, and compares readable values with limits to indicate whether they are above, below, borderline, or within range.

- GitHub: https://github.com/MariamFirdous/CuraNova--BI
- Technologies listed in the portfolio: HTML, CSS, JavaScript, Node.js, Express

### SwasthyaVaani

SwasthyaVaani is a voice-first symptom intake application for Telugu, Hindi, Tamil, Kannada, Marathi, and English. It collects patient details and symptoms, guides patients through adaptive follow-up questions, flags urgent warning words, and provides a dashboard view for health workers. It is not a diagnostic system.

- GitHub: https://github.com/MariamFirdous/swasthyavaani
- Technologies listed in the portfolio: Python, FastAPI, SQLite, JavaScript, Web Speech API, Docker

## Technology used

### Portfolio website

- **HTML5:** Semantic page structure and accessible form markup
- **CSS3:** Responsive layouts, custom properties, Grid, Flexbox, animations, and dark-theme styling
- **JavaScript:** Application logic, dynamic content rendering, page routing, form validation, and browser interactions
- **Canvas API:** Animated background bubbles
- **Fontsource:** Bricolage Grotesque and DM Sans
- **Font Awesome:** Icons
- **Web3Forms:** Contact form submission

### Skills represented in the portfolio

- **Languages:** Java, Python, C, JavaScript, Dart, HTML, and CSS
- **Frameworks:** Flutter and Node.js
- **Tools:** Git, GitHub, and Jenkins

No JavaScript framework or build tool is used for this portfolio. It runs directly in the browser.

## Project structure

```text
portfolio/
├── assets/
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── content.js
├── index.html
└── README.md
```

- `index.html` contains the page structure.
- `css/style.css` contains the visual design and responsive styles.
- `js/content.js` contains the editable portfolio content and project data.
- `js/app.js` handles routing, rendering, validation, form submission, and animations.
- `assets/` contains images and the resume.

## Running locally

Because this is a static, dependency-free website, you can open `index.html` directly in a browser. For a better local development experience, use VS Code's **Live Server** extension or run a simple local server.

For example, if Python is installed:

```powershell
cd "C:\Users\Mariam Firdous\Downloads\portfolio_DEVXAI\portfolio"
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Configuration

Portfolio text and project information are maintained in `js/content.js`.

The contact form uses Web3Forms. The access key and portfolio content are configured in `js/content.js`. A Web3Forms access key is designed to be included in browser-side code; do not commit passwords or private API secrets. If a key is replaced or rotated, update `web3formsKey` in `js/content.js`.

Before deploying, review:

- Project and experience descriptions
- Resume and image paths
- GitHub and LinkedIn URLs
- The contact form access key
- Empty social links

## Deployment

### GitHub Pages

1. Push the `portfolio` repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

### Other static hosting

The project can also be deployed to any static host such as Vercel or Netlify. Select the portfolio directory as the project/root directory and use no framework preset or build command.
