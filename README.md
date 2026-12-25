# Mariam Firdous's portfolio

A responsive personal portfolio built with HTML, CSS and vanilla JavaScript.

## Structure
- `index.html` – page layout and sections
- `css/style.css` – design, colours, mobile layout
- `js/content.js` – all text and links (edit this)
- `js/app.js` – switches pages, builds them, bubbles, image tilt, form validation and sending
- `assets/` – photo, resume, screenshots

## Run locally
Open `index.html` in a browser, or use the VS Code "Live Server" extension.

## Fill in before deploying
1. Get an access key at https://web3forms.com using the inbox you want messages in. Paste it in `js/content.js`.
2. Check the text in `js/content.js`.
3. Add any other social links (empty ones are hidden).
4. To add a photo, put it in `assets/` and set `photo` in `js/content.js`. The resume is `assets/resume.pdf`. File names are case-sensitive on Vercel.

## Deploy
    git init
    git add .
    git commit -m "Portfolio website"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
    git push -u origin main

Then on https://vercel.com: Add New > Project > import the repository >
Framework preset "Other" > Deploy. Every later `git push` redeploys automatically.

## Test on the live site
- [ ] Every page, button, GitHub link and social link opens the right page
- [ ] The form rejects empty and invalid input
- [ ] A real message arrives in your inbox (check spam too)
- [ ] Looks right on a phone

## Submission notes
- **Stack:** HTML5, CSS3 (Grid, custom properties), JavaScript, Web3Forms, Vercel
- **Projects:** CuraNova (medical report simplifier), SwasthyaVaani (multilingual voice symptom intake)
- **Unique features:** separate pages with their own colours, dark theme, animated bubbles and tilting images, content kept in one file
- **Email integration:** Web3Forms. (Write "tested" only after a message reaches your inbox.)
- **AI tools:** Claude, used to generate the starting code. Add what you changed and learned.

The Web3Forms access key is designed to be public. Never commit email passwords or private API keys.
