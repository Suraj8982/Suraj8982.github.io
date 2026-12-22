# Departures Board

**Live:** https://suraj8982.github.io

Suraj Chelani's portfolio, designed as an airport departures board. React, TypeScript and Vite, with no backend.

```bash
npm install
npm run dev           # work on the site
npm run build         # type-check, build, and write each page as ready-made HTML
npm run preview       # serve the finished build at http://localhost:4180
npm test              # unit tests
npm run test:browser  # browser tests on desktop and phone sizes; build first, needs Chrome
```

- **Change the text:** everything about work, skills and dates is in `src/content.ts`.
- **Add a photo:** put it in `public/` and set `photo` in `src/content.ts`.
- **Invite a company:** share `https://suraj8982.github.io/?for=Company+Name` and the board opens with that company as the next destination.
- **Update the CV:** replace `public/Suraj_Chelani_CV.pdf`. It is a public file, so anyone can read the phone number in it.
- **Arrival:** the site switches from "arriving" to "landed" by itself on 15 January 2027, Dubai time.
- **Hosting:** GitHub Pages, published automatically after the tests pass. See [docs/hosting.md](docs/hosting.md).
