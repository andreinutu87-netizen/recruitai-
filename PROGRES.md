# Progres — 6 decembrie 2026

## Făcut azi (publicat pe main)
- Consola recrutorului: statusuri și etichete în română, motivul verificării umane, scoruri „x / max” cu bare.
- Aplicația candidatului: Da/Nu citit corect, CV salvat fără click pe „Adaugă”, indiciul întrebării nu mai e arătat.
- Server: statusul aplicației se calculează din cerințele jobului; programarea se acceptă doar pentru candidați eligibili.
- Calendar: eveniment doar pentru aplicații eligibile, pe sloturi libere, cu datele luate din baza de date.

## Stare la 14 decembrie 2026
- Google Calendar funcționează cap-coadă: ore reale, programare confirmată, eveniment în calendarul „Interviuri RecruitAI”.
- Login recrutor și consola funcționează în producție.
- Rămase: emailuri (Resend, necesită domeniu propriu), texte legale finale, primul client (pilot gratuit).

## Ramura „imbunatatiri” (de verificat și unit în main)
- Joburile create în consolă apar și candidaților (se încarcă din baza de date) și au un test ales din listă.
- Candidatul vede verdictul serverului; dacă trimiterea eșuează, primește mesaj clar.
- Fără calendar conectat, în modul cloud nu se mai oferă ore false: candidatul e anunțat că va fi contactat.
- Consola: sesiune expirată detectată, buton „Ieșire din cont”, joburi din baza de date, audit în română, linkuri de job clicabile.
- Securitate: emailuri cu nume escapate, limită la login/email/calendar/interviuri, JSON invalid -> 400, indiciul întrebării nu mai e trimis la AI.
- Texte în română pe toate paginile; linkul spre consolă scos din pagina candidatului.

- Teste automate pentru server în `npm test` (tests/api.mjs).
- Consolă: data interviului în tabel și în detalii; export CSV pentru Excel.
- Teste de angajare: variantele greșite rescrise ca alegeri credibile (punctaje neschimbate).
- Pagină publică `/date-personale.html` pentru cereri GDPR; în Setări, lista cererilor cu schimbare de status.

- Verificare independentă a întregului diff; reparate: compania la cererile GDPR, joburi goale în cloud, joburile companiei recrutorului, apostrof la telefoane în CSV, job identificat după ID, programare doar pe orele oferite, locația interviului din job.

- Calendar: erori clare la /api/calendar (GOOGLE_KEY_INVALID, GOOGLE_AUTH_FAILED, CALENDAR_NOT_SHARED_OR_WRONG_ID, CALENDAR_NOT_CONFIGURED) cu indicații; cheia acceptată în mai multe formate.
- Consolă: rezultatul interviului (Finalizat / Neprezentat / Anulat), căutare, Reîncarcă; anularea șterge și evenimentul din Google Calendar.
- Candidat: progresul se păstrează la refresh (inclusiv la alegerea orei); se șterge după programare.
- A doua verificare independentă; reparate problemele găsite.

## Apoi
1. Email (Resend): RESEND_API_KEY + EMAIL_FROM cu domeniu verificat.
2. Texte legale finale pentru primul client.
3. Mesaj de abordare pentru firme (pilot gratuit).
