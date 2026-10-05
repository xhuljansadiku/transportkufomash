# transportkufomash.se – Begravningsbyrå Kosova

Faqja e re e Begravningsbyrå Kosova (zëvendëson faqen e vjetër në Wix).
Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · next-intl · gjenerim statik.

## Nisja

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Gjuhët dhe URL-të

| Faqja        | Shqip (`/`)   | Svenska (`/sv`)         |
| ------------ | ------------- | ----------------------- |
| Kreu         | `/`           | `/sv`                   |
| Shërbimet    | `/sherbimet`  | `/sv/tjanster`          |
| Çmimet       | `/cmimet`     | `/sv/priser`            |
| Arkivolet    | `/arkivolet`  | `/sv/kistor`            |
| Rreth nesh   | `/rreth-nesh` | `/sv/om-oss`            |
| Pyetje       | `/pyetje`     | `/sv/fragor-och-svar`   |
| Kontakti     | `/kontakt`    | `/sv/kontakt`           |
| Privatësia   | `/privatesia` | `/sv/integritetspolicy` |

Shqipja është gjithmonë në `/` – nuk ka ridrejtim automatik sipas gjuhës së shfletuesit
(shumë familje shqiptare në Suedi e kanë shfletuesin në suedisht).
URL-të e vjetra të Wix (`/tjanster`, `/priser`, `/kistor`, `/fragorochsvar` …) ridrejtohen me 301
te të rejat – shih `next.config.mjs`.

## Ku ndryshohet përmbajtja

| Çfarë                                     | Skedari                                |
| ----------------------------------------- | -------------------------------------- |
| Telefoni, email, adresa, Facebook, org.nr | `src/config/site.ts`                   |
| Çmimet e shërbimeve                       | `src/config/site.ts` (`servicePrices`) |
| Arkivolet (emra, çmime, specifika)        | `src/data/coffins.ts`                  |
| Të gjitha tekstet – shqip                 | `src/content/sq.ts`                    |
| Të gjitha tekstet – suedisht              | `src/content/sv.ts`                    |

Të dy skedarët e teksteve kanë të njëjtin tip (`src/content/types.ts`), kështu që
`npm run build` dështon nëse një tekst mungon në njërën gjuhë.

## Formulari i kontaktit

Dërgohet me [Resend](https://resend.com) nga `src/app/api/contact/route.ts`. Vendosni në Vercel:

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=info@bgkosova.se
CONTACT_FROM_EMAIL=Transport Kufomash <web@transportkufomash.se>   # domain i verifikuar në Resend
```

Pa `RESEND_API_KEY` formulari i thotë vizitorit të telefonojë ose të dërgojë email.
Mbrojtje nga spam-i: fushë e fshehur (honeypot) + kontroll i kohës së plotësimit.

## Imazhet

Origjinalet e shkarkuara nga faqja e vjetër ruhen në `.src-images/` (jashtë git).

- `npm run images` – optimizon fotot në `src/assets/`, gjeneron logon, ikonat dhe `favicon.ico`.
- `npm run crop-coffins` – pret 32 fotot e arkivoleve nga faqet e katalogut në `public/images/kistor/`.

## Deploy

Vercel (si illyrianpixel): lidhni repo-n, shtoni variablat e mësipërme, pastaj drejtoni domenin
`www.transportkufomash.se` te Vercel. Kodet e verifikimit të Google Search Console dhe Bing janë
ruajtur nga faqja e vjetër (`src/app/[locale]/layout.tsx`). Pas lançimit, dërgoni
`https://www.transportkufomash.se/sitemap.xml` në Search Console.
