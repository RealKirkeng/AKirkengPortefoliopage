# Andreas Skimmeland Kirkeng | Portefølje

Minimalistisk one-page portefølje bygget for rekrutterere, publisert via GitHub Pages.

- **Live nettside:** https://realkirkeng.github.io/AKirkengPortefoliopage/
- **Engelsk versjon direkte:** https://realkirkeng.github.io/AKirkengPortefoliopage/?lang=en
- **Automatisk publisering:** Hver oppdatering som pushes til `main` bygges og publiseres automatisk til GitHub Pages via [deploy.yml](.github/workflows/deploy.yml).

---

## Oppbygging

- **Navigasjon:** Kurvet venstrestilt hjul-navigasjon ([WheelNav.tsx](src/components/WheelNav.tsx)) på desktop + kompakt bunnlinje på mobil, samt enkel `NO / EN`-språkveksler øverst til høyre.
- **Hero:** Sentrert plakat-komposisjon med transparent PNG-portrett og smooth scroll-overgang ([Hero.tsx](src/components/Hero.tsx)).
- **Utvalgte høydepunkter:** Åpen, luftig tidslinje der hver milepæl utvider seg inline med myk animasjon ved klikk ([HighlightsTimeline.tsx](src/components/HighlightsTimeline.tsx)).
- **Om meg & Kontakt:** Asymmetrisk to-raders presentasjon av tekst, vinklede bilder med hover-tekst og interaktiv nøkkelfakta-tabell ([AboutSection.tsx](src/components/AboutSection.tsx)), etterfulgt av LinkedIn-kort, CV-nedlasting og GitHub ([ContactSection.tsx](src/components/ContactSection.tsx)).

---

## Slik oppdaterer du innholdet

### 1. Tekst, tidslinje, nøkkelfakta og lenker
All tekst (norsk og engelsk) ligger samlet i én fil:
- `src/data/content.ts`

Der kan du redigere direkte på GitHub:
- **Hero-tekst og main mission:** under `hero`
- **Tidslinje-milepæler:** listen `highlights`
- **Om meg og nøkkelfakta:** under `about`
- **Kontaktinfo:** under `contact` (sett `githubUrl: null` dersom du vil skjule GitHub-lenken).

### 2. Bytte bilder eller CV-PDF
Filer i `public/assets/` legges rett ut på den publiserte nettsiden:
- `public/assets/portrait.png`: Hero-portrett (transparent PNG)
- `public/assets/mowi-presentation.jpg`: bilde øverst til høyre i «Om meg»
- `public/assets/volum-conference.jpg`: bilde nederst til venstre i «Om meg»
- `public/assets/CV_Kirkeng.pdf`: CV-PDF for nedlasting

---

## Koble til eget domene senere
Prosjektet bruker relative filstier (`base: './'` i `vite.config.ts`), så ingen kodeendring trengs:
1. Gå til **Settings → Pages** i repoet på GitHub.
2. Legg inn domenet ditt under **Custom domain** og lagre.
3. Pek DNS-postene hos domeneleverandøren din til GitHub Pages, og aktiver **Enforce HTTPS**.
