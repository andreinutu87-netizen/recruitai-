# Progres — 6 decembrie 2026

## Făcut azi (publicat pe main)
- Consola recrutorului: statusuri și etichete în română, motivul verificării umane, scoruri „x / max” cu bare.
- Aplicația candidatului: Da/Nu citit corect, CV salvat fără click pe „Adaugă”, indiciul întrebării nu mai e arătat.
- Server: statusul aplicației se calculează din cerințele jobului; programarea se acceptă doar pentru candidați eligibili.
- Calendar: eveniment doar pentru aplicații eligibile, pe sloturi libere, cu datele luate din baza de date.

## Unde am rămas: Google Calendar
- Google Cloud: proiectul „My First Project”, Calendar API activat, cont tehnic `recruitai-calendar` creat.
- Calendarul „Interviuri RecruitAI” creat și partajat cu contul tehnic.
- Variabilele GOOGLE_* puse în Vercel, dar aplicația încă afișează orele demo („Luni 10:00”).
- Următorul pas: deschide `/api/calendar` și vezi dacă scrie CALENDAR_NOT_CONFIGURED (variabile/redeploy)
  sau CALENDAR_PROVIDER_ERROR (cheie, Calendar ID sau partajare greșite).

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
