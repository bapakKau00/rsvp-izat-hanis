# Walimatulurus Izat Hakimi & Hanis Najiah · RSVP

A wedding invitation website (Malay and English) with an RSVP form that saves to Google Sheets.

## Project structure

```
site/                    ← the website: upload only this folder
  index.html             ← local preview picker (replaced on GitHub Pages)
  classic/index.html     ← classic design, at /classic/
  cinematic/index.html   ← cinematic mosque design, at /cinematic/
  assets/images/         ← flowers, couple, logo, patterns
  assets/music/          ← background music (bg-sound.mp3)
.github/workflows/pages.yml ← GitHub Pages deploy; MAIN picks the front page
backend/
  google-apps-script.gs  ← RSVP backend for Google Sheets
source/                  ← original files (videos, full-size images, original mp3); not uploaded
```

## 1. Fill in your details
Open `site/classic/index.html` or `site/cinematic/index.html` and edit the `CONFIG` block near the bottom: venue, akad nikah, map, contacts, RSVP deadline, hashtag, music, theme.
Search the file for `EDIT:` to change the parents' names and the programme.

Before sending the link to guests (cinematic design):
- `theme:`: choose `'asal'`, `'sage'`, `'emerald'`, `'rose'` or `'navy'`
- `showThemePicker: false`: hides the palette button

## Choose the front page
In `.github/workflows/pages.yml`, set `MAIN: classic` or `MAIN: cinematic`, then push.
The chosen design opens at `https://<you>.github.io/<repo>/`, and both designs stay at `/classic/` and `/cinematic/`.
GitHub setting: **Settings → Pages → Source: GitHub Actions**.

## 2. Connect Google Sheets
1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Paste the contents of `backend/google-apps-script.gs` and save.
3. **Deploy → New deployment → Web app**. Execute as: **Me**. Who has access: **Anyone**.
4. Copy the Web app URL (ending in `/exec`) into `scriptURL` in the `CONFIG` of both `site/classic/index.html` and `site/cinematic/index.html`.

RSVPs go to the `RSVP` tab. After editing the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
Until `scriptURL` is set, the page runs in demo mode: RSVPs are saved in your own browser only.

## 3. Preview on your phone (same Wi-Fi)
From the project folder run:
```
python -m http.server 8080 --directory site
```
Then on your phone open `http://<your-PC-IP>:8080`. Run `ipconfig` and look for the IPv4 address.
If Windows Firewall asks, allow access on **Private networks**.

## 4. Publish
Upload the `site` folder to any static host:
- **Netlify Drop**: drag the `site` folder onto https://app.netlify.com/drop to get a link instantly.
- **GitHub Pages** / **Cloudflare Pages**: point it at the `site` folder.

The pages carry `noindex`, so search engines won't list them.

## Personal links for WhatsApp
Add `?to=Name` so the cover greets each guest by name:
`https://your-site.netlify.app/?to=Keluarga%20Encik%20Ahmad`
