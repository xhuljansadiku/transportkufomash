# TODO para lançimit

Kjo listë përmbledh çështjet që duhen mbyllur ose konfirmuar përpara publikimit të faqes.

## Përmbajtja dhe informacioni i biznesit

- [ ] Konfirmo destinacionet e transportit. Faqja e re përmend edhe Kroacinë dhe Bosnjë-Hercegovinën, ndërsa faqja aktuale publike përmend Kosovën, Shqipërinë, Maqedoninë e Veriut, Malin e Zi dhe Serbinë.
- [ ] Konfirmo të gjitha pretendimet për afatet e nisjes dhe rezervimin e fluturimeve, përfshirë nisjen po atë ditë dhe rezervimin që mund të kërkojë deri në dy javë.
- [ ] Konfirmo çmimet, përfshirjen e TVSH-së dhe specifikimet e arkivolit që paraqiten në faqe.
- [ ] Konfirmo orarin e punës dhe mënyrën e trajtimit të telefonatave urgjente. Faqja nxit telefonatat urgjente, por orari ose disponueshmëria 24/7 nuk janë të qarta.
- [ ] Verifiko numrin e telefonit, adresën, emailin dhe lidhjen e Facebook-ut.
- [ ] Vendos numrin e regjistrimit të kompanisë (`orgNumber`) nëse duhet të shfaqet në faqe.

## Privatësia dhe formulari i kontaktit

- [ ] Rishiko njoftimin e privatësisë me personin përgjegjës dhe përcakto afatin real të ruajtjes së të dhënave.
- [ ] Përshkruaj qartë kush i merr të dhënat, cilët ofrues përdoren (për shembull, hostimi dhe shërbimi i emailit), si përpunohen dhe si mund të ushtrohen të drejtat e personave.
- [ ] Konfiguro në mjedisin e prodhimit `RESEND_API_KEY`, `CONTACT_TO_EMAIL` dhe `CONTACT_FROM_EMAIL`; verifiko që adresa dërguese është e autorizuar.
- [x] Shto kufizim të kërkesave dhe kontroll të madhësisë së kërkesës në API-n e kontaktit për të ulur spam-in dhe abuzimin.
- [ ] Provo dërgimin real të formularit, mesazhet e suksesit dhe gabimit, si dhe marrjen e emailit nga kompania.
- [x] Sigurohu që formulari e bën të qartë se duhet dhënë numri i telefonit ose emaili dhe që kërkesat e pavlefshme shpjegohen qartë.

## UX, qasshmëria dhe kontrolli vizual

- [ ] Kontrollo faqen në telefon, tablet dhe desktop në pajisje ose shfletues realë.
- [x] Kontrollo navigimin me tastierë, fokusin, hapjen dhe mbylljen e menusë mobile dhe kthimin e fokusit te butoni i menusë.
- [x] Përkthe etiketat e elementeve të navigimit që kanë mbetur në anglisht, përfshirë emërtimet “Main” dhe “Mobile”.
- [ ] Kontrollo që shiriti fiks në fund të ekranit në celular të mos mbulojë butona, fusha ose përmbajtje.
- [ ] Kontrollo emërtimet e dukshme të gjuhëve dhe sigurohu që flamujt të mos jenë mënyra e vetme për të kuptuar zgjedhjen.

## Publikimi dhe kërkimi

- [ ] Përfundo rishikimin dhe regjistro ndryshimet e faqes përpara publikimit.
- [ ] Publiko aplikacionin e ri në platformën e zgjedhur dhe konfiguro të gjitha variablat e mjedisit të prodhimit.
- [ ] Lidhe domenin me faqen e re; kontrollo HTTPS, ridrejtimet mes adresave me dhe pa `www`, si dhe URL-të e vjetra që duhen ruajtur ose ridrejtuar.
- [ ] Përgatit mënyrën e kthimit te versioni i mëparshëm nëse publikimi ka problem.
- [ ] Verifiko pronësinë e domenit në Google Search Console dhe dërgo sitemap-in pas publikimit.
- [x] Kryej kontrollin e dobësive të varësive në CI ose në një mjedis me qasje në regjistrin npm; më 2026-12-11 Next.js u përditësua në 15.5.29 dhe `npm audit` nuk gjen asnjë dobësi; përsërite para publikimit.

## Gjendja e verifikuar gjatë auditimit

- `npm run build` përfundoi me sukses. Rrugët kryesore shqip dhe suedisht u përgjigjën me status 200 dhe kishin atributin e duhur `lang` dhe nga një titull kryesor `h1`.
- `sitemap.xml` përmbante 16 URL dhe `robots.txt` u përgjigj me status 200. Disa URL të vjetra të kontrolluara ridrejtoheshin me status 308.
- Domeni publik `https://www.transportkufomash.se` ende shfaqte faqen e mëparshme Wix gjatë auditimit; kjo duhet rikonfirmuar para dhe pas publikimit.
- API-ja e kontaktit u përgjigj me status 503 në mjedisin lokal, sepse mungonte konfigurimi i shërbimit të emailit. Kërkesa duhet provuar përsëri në prodhim pas konfigurimit.
- Kontrolli vizual me pamje automatike nuk u përfundua në mjedisin lokal; prandaj kontrolli në pajisje reale mbetet i nevojshëm.
