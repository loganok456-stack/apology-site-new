# 💌 Apology Letter — Deployment Guide

## Project Structure

```
apology-site/
├── index.html      ← main page
├── style.css       ← all styles
├── script.js       ← button logic
├── netlify.toml    ← Netlify config
└── README.md       ← this file
```

---

## 🚀 Deploy in 2 minutes (Netlify — Free)

1. Go to **https://netlify.com** and sign up for free
2. Click **"Add new site" → "Deploy manually"**
3. Drag and drop the entire `apology-site` folder onto the page
4. Netlify gives you a live URL instantly (e.g. `https://random-name.netlify.app`)
5. Optional: click **"Domain settings"** to set a custom name like `apology-for-her.netlify.app`

---

## 🚀 Alternative: Vercel (also Free)

1. Go to **https://vercel.com** and sign up
2. Click **"Add New Project" → "Deploy from folder"**
3. Upload the `apology-site` folder
4. Get your live URL instantly

---

## ✏️ Want to customize the letter?

Open `index.html` in any text editor (Notepad, VS Code, etc.)
and edit the paragraphs inside `<div class="letter-body">`.

To change colors, open `style.css` and look for `#c23b7a` (pink) or `#e91e8c` (button).
