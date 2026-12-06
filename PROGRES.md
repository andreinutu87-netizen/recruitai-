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

## Apoi
1. Email (Resend): RESEND_API_KEY + EMAIL_FROM cu domeniu verificat.
2. Texte legale finale pentru primul client.
3. Mesaj de abordare pentru firme (pilot gratuit).
