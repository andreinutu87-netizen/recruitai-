begin;

insert into public.companies(name,slug,contact_email,retention_days)
values ('RecruitAI Demo Company','demo-company','hr@example.com',180)
on conflict(slug) do update set name=excluded.name,contact_email=excluded.contact_email,retention_days=excluded.retention_days;

with c as (select id from public.companies where slug='demo-company')
insert into public.jobs(company_id,title,slug,location,description,requirements,assessment_key)
select id,'Manipulant marfă','manipulant-marfa','Chitila, Ilfov','Rol operațional de manipulare și sortare.', '{"shift":true,"license":false,"vehicle":false,"experience":false}'::jsonb,'Manipulant marfă' from c
on conflict(company_id,slug) do update set title=excluded.title,location=excluded.location,description=excluded.description,requirements=excluded.requirements,assessment_key=excluded.assessment_key,active=true;

with c as (select id from public.companies where slug='demo-company')
insert into public.jobs(company_id,title,slug,location,description,requirements,assessment_key)
select id,'Lucrător verificare & reambalare','verificare-reambalare','Chitila, Ilfov','Verificare, scanare și reambalare colete.', '{"shift":true,"license":true,"vehicle":true,"experience":false}'::jsonb,'Lucrător verificare & reambalare' from c
on conflict(company_id,slug) do update set title=excluded.title,location=excluded.location,description=excluded.description,requirements=excluded.requirements,assessment_key=excluded.assessment_key,active=true;

with c as (select id from public.companies where slug='demo-company')
insert into public.jobs(company_id,title,slug,location,description,requirements,assessment_key)
select id,'Assistant Team Leader','assistant-team-leader','Chitila, Ilfov','Coordonare operațională a echipei.', '{"shift":true,"license":true,"vehicle":true,"experience":true}'::jsonb,'Assistant Team Leader' from c
on conflict(company_id,slug) do update set title=excluded.title,location=excluded.location,description=excluded.description,requirements=excluded.requirements,assessment_key=excluded.assessment_key,active=true;

commit;

-- After creating a Supabase Auth user, add membership manually:
-- insert into public.recruiter_users(auth_user_id,company_id,email,role)
-- select '<AUTH_USER_UUID>',id,'recruiter@example.com','owner' from public.companies where slug='demo-company';
