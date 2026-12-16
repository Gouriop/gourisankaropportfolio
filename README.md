# Minimal Engineering Portfolio

A minimal, zero-dependency portfolio website tailored for **Robotics, 3D Printing Control & Instrumentation**.

## Files

- `index.html` — Semantic page structure and specification sheet modal.
- `styles.css` — Minimal editorial typography, hairline grid, and light/dark theme tokens.
- `data.js` — Single configuration file for your name, bio, projects, technical specs, capabilities, experience, and links.
- `script.js` — Theme persistence, domain filtering, clipboard copy, and modal accessibility.

## Customization

Open `data.js` and edit `window.PORTFOLIO_DATA` with your own name, email, projects, and links.

## Local Preview

Open `index.html` directly in your browser, or serve locally with Node or Python:

```powershell
npx serve .
```

or

```powershell
python -m http.server 8080
```
