# Biswajit Paikar — Industrial Automation Portfolio

Premium GitHub Pages portfolio for **Biswajit Paikar**, an Industrial Automation Engineer specializing in Siemens PLC, PCS 7, WinCC, SCADA, commissioning, industrial networking, and reporting.

## Live website

[biswajitpaikar.github.io/biswajitpaikar](https://biswajitpaikar.github.io/biswajitpaikar/)

## Features

- Responsive, accessible single-page portfolio built with HTML, CSS and vanilla JavaScript.
- Dark theme by default, with a light-theme toggle.
- Portfolio filtering and interactive engineering case studies.
- Real project screenshots and professional profile photo.
- Animated skills, counters, typing effect, smooth navigation and working back-to-top control.
- Offline portfolio assistant chatbot for common visitor questions.
- Contact form that sends enquiries to `biswajitpaikar5@gmail.com` through FormSubmit.
- SEO metadata, sitemap, robots file, manifest and favicon.

## Project structure

```text
assets/
  documents/       Resume PDF
  images/
    hero/          Social-preview hero artwork
    profile/       Professional profile image
    projects/      Portfolio project screenshots
messages/          Reserved for future secure message archive integration
index.html         Page structure and content
style.css          Responsive styles and themes
script.js          Interactions, chatbot and form behavior
AI_Chat.txt        Project conversation and implementation record
```

## Contact form setup

The form uses [FormSubmit](https://formsubmit.co/). After deployment, submit the form once and confirm the activation email received at `biswajitpaikar5@gmail.com`. Then future visitor submissions will be delivered to that inbox.

GitHub Pages is static hosting, so it cannot securely save visitor messages directly into this repository. Do not put a GitHub access token in `script.js`. A secure serverless endpoint or GitHub App is required to archive submissions in `messages/`.

## Local preview

Open `index.html` in a browser, or serve this folder with any static web server. No build step or framework is required.
