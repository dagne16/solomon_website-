# Solomon Tibebu website

Plain HTML, CSS and JavaScript. No build step.

```
index.html   the whole site (Home, Services, Work, About, Contact are sections switched by #home, #services ...)
styles.css   all styling
script.js    all behaviour. The first lines are the EDIT HERE block
assets/      every picture, logo, icon and the showreel video
vercel.json  Vercel settings (caching and security headers)
```

## Changing numbers, contact details and projects
Open `script.js`. At the top:
- `SITE`: counters, graph, phone, email, Telegram, Instagram, Facebook, TikTok, footer year.
- `PROJECTS`: one line per Work project (title, picture file in `assets/`, and the About / Role / Result text).

To replace a picture, save the new file in `assets/` with the same name (or change the name in the list).

## Deploy on Vercel
1. Put this folder in a GitHub repo, or run `npx vercel` inside it.
2. In Vercel choose **Add New > Project**, import the repo, leave Framework Preset on **Other**, leave Build Command and Output Directory empty, click **Deploy**.
