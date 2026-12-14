# Andreas Skimmeland Kirkeng — Portefølje

Personlig portefølje bygget som en rask, moderne one-pager rettet mot rekrutterere og arbeidsgivere.

- **Live nettside:** https://realkirkeng.github.io/AKirkengPortefoliopage/
- **Engelsk versjon direkte:** https://realkirkeng.github.io/AKirkengPortefoliopage/?lang=en
- **Automatisk publisering:** Hver oppdatering som pushes til `main` bygges og publiseres automatisk til GitHub Pages via [deploy.yml](.github/workflows/deploy.yml).

---

## Slik oppdaterer du innholdet

### 1. Tekst, høydepunkter, CV-punkter og kontaktlenker
All tekst (både norsk og engelsk) ligger samlet i én fil:
- `src/data/content.ts`

Der kan du redigere direkte på GitHub (trykk på blyant-ikonet på filen):
- **Main mission og Hero-tekst:** under `hero`
- **Utvalgte CV-høydepunkter:** listen `highlights`
- **Om meg, nøkkelfakta, ferdigheter og interesser:** under `about`
- **Kontaktinfo:** under `contact`
  - Ønsker du å **skjule GitHub-lenken**, setter du bare `githubUrl: null` under `contact`.

### 2. Bytte bilder eller CV-PDF
Alle filer under `public/assets/` blir med rett i den publiserte nettsiden:
- `public/assets/portrait.png` — Hero-portrett (transparent PNG)
- `public/assets/mowi-presentation.jpg` — bilde øverst til høyre i «Om meg»
- `public/assets/volum-conference.jpg` — bilde nederst til venstre i «Om meg»
- `public/assets/CV_Kirkeng.pdf` — CV-en som lastes ned når noen klikker «Last ned CV»

Bare erstatt filen med samme filnavn (eller oppdater filnavnet i `src/data/content.ts`), så oppdateres nettsiden automatisk etter neste push.

### 3. Velge én variant av Høydepunkter (Bento vs. Tidslinje)
I `src/components/HighlightsSection.tsx` er begge variantene bygget inn:
- **Variant A:** `HighlightsBento` (`src/components/HighlightsBento.tsx`)
- **Variant B:** `HighlightsTimeline` (`src/components/HighlightsTimeline.tsx`)

Når du har sett hvilken du liker best:
1. Endre `useState<HighlightsViewMode>('both')` til `'bento'` eller `'timeline'` og fjern den andre komponenten (og bryteren) fra `src/components/HighlightsSection.tsx`.
2. Slett eventuelt ubrukt komponentfil (`HighlightsBento.tsx` eller `HighlightsTimeline.tsx`).

---

## Koble til eget domene senere
Prosjektet bruker relative filstier (`base: './'` i `vite.config.ts`), så ingen kodeendring trengs når du kjøper eget domene:
1. Gå til **Settings → Pages** i repoet på GitHub.
2. Skriv inn domenet ditt under **Custom domain** og lagre.
3. Pek DNS-postene hos domeneleverandøren din til GitHub Pages, og huk av for **Enforce HTTPS**.
