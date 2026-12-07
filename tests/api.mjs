// Teste pentru logica de server, cu Supabase / Google / Resend simulate (fără rețea).
import crypto from 'node:crypto';
const root=new URL('..',import.meta.url).pathname;
const {privateKey}=crypto.generateKeyPairSync('rsa',{modulusLength:2048});
Object.assign(process.env,{SUPABASE_URL:'https://db.test',SUPABASE_SECRET_KEY:'sb_secret_test',SUPABASE_PUBLISHABLE_KEY:'sb_publishable_test',RESEND_API_KEY:'re_test',EMAIL_FROM:'RecruitAI <r@test.ro>',DEFAULT_COMPANY_SLUG:'demo-company',GOOGLE_CLIENT_EMAIL:'sa@test.iam.gserviceaccount.com',GOOGLE_CALENDAR_ID:'cal@test',GOOGLE_PRIVATE_KEY:privateKey.export({type:'pkcs8',format:'pem'}).replace(/\n/g,'\\n')});
const JOB={id:'j1',company_id:'c1',title:'Assistant Team Leader',location:'Chitila',requirements:{shift:true,license:true,vehicle:true,experience:true}};
const st={appStatus:'INTERVIEW_ELIGIBLE',inserted:null,busy:[],event:null,interview:false,emailHtml:''};
globalThis.fetch=async(u,o={})=>{u=String(u);const m=o.method||'GET';let out=[];
 if(u.includes('oauth2')){if(st.tokenFail)return{ok:false,status:400,json:async()=>({error:'invalid_grant'})};out={access_token:'t'}}
 else if(u.includes('freeBusy'))out={calendars:{'cal@test':st.fbErr?{errors:[{reason:'notFound'}]}:{busy:st.busy}}};
 else if(u.includes('/events')){st.event=JSON.parse(o.body);out={id:'ev'}}
 else if(u.includes('resend')){st.emailHtml=JSON.parse(o.body).html;out={id:'em'}}
 else if(u.includes('/auth/v1/user'))return{ok:false,status:401,json:async()=>({}),text:async()=>'{}'};
 else if(u.includes('token?grant_type'))return{ok:false,status:400,json:async()=>({}),text:async()=>'{}'};
 else if(u.includes('/rest/v1/companies'))out=[{id:'c1'}];
 else if(u.includes('/rest/v1/privacy_requests')&&m==='POST')out=[{id:'p1'}];
 else if(u.includes('/rest/v1/jobs'))out=[JOB];
 else if(u.includes('/rest/v1/applications')&&m==='POST'){st.inserted=JSON.parse(o.body);out=[{id:'a1',...st.inserted}]}
 else if(u.includes('/rest/v1/applications')&&m==='GET')out=[{id:'a1',company_id:'c1',name:'<b>Ion</b>',email:'i@test.ro',job_id:'j1',status:st.appStatus,jobs:{title:JOB.title,location:'Chitila'}}];
 else if(u.includes('/rest/v1/interviews')&&m==='POST'){st.interview=true;out=[{id:'i1'}]}
 return{ok:true,status:200,json:async()=>out,text:async()=>JSON.stringify(out)}};
const res=()=>({code:0,body:null,status(c){this.code=c;return this},setHeader(){},end(b){this.body=JSON.parse(b)}});
let ip=0;const req=(method,body,query={})=>({method,query,headers:{'x-forwarded-for':`10.0.0.${++ip}`},body});
const call=async(h,...a)=>{const r=res();await h(req(...a),r);return r};
let failed=0;const ok=(cond,name)=>{if(!cond){failed++;console.error('FAIL',name)}};
const imp=f=>import(root+f).then(m=>m.default);
const apps=await imp('api/applications.js'),ints=await imp('api/interviews.js'),cal=await imp('api/calendar.js'),email=await imp('api/email.js'),auth=await imp('api/auth.js');

let r=await call(apps,'POST',{jobId:'j1',jobSlug:'x',name:'A',email:'a@b.ro',status:'INTERVIEW_ELIGIBLE',administrative:{shift:true,license:false,vehicle:true,experience:true}});
ok(r.code===201&&st.inserted.status==='NEEDS_HUMAN_REVIEW'&&st.inserted.administrative.missing.join()==='license','statusul trimis de browser e ignorat');
r=await call(apps,'POST',{jobId:'j1',jobSlug:'x',name:'A',email:'a@b.ro',administrative:{shift:true,license:true,vehicle:true,experience:true}});
ok(st.inserted.status==='INTERVIEW_ELIGIBLE','toate criteriile -> eligibil');
r=await call(apps,'POST',{jobId:'j1',jobSlug:'x',name:'A',email:'a@b.ro',administrative:{shift:'true',license:1,vehicle:true,experience:true}});
ok(st.inserted.status==='NEEDS_HUMAN_REVIEW','doar true boolean contează ca Da');
r=await call(apps,'POST',{jobId:'j1',name:'A',email:'a@b.ro',status:'HIRED'});ok(r.code===400,'status interzis respins');
r=await call(apps,'POST',{jobId:'j1',name:'',email:'a@b.ro'});ok(r.code===400,'nume lipsă respins');

st.appStatus='NEEDS_HUMAN_REVIEW';r=await call(ints,'POST',{applicationId:'a1',slotLabel:'x'});ok(r.code===409&&!st.interview,'programare blocată pentru verificare');
st.appStatus='INTERVIEW_ELIGIBLE';r=await call(ints,'POST',{applicationId:'a1',slotLabel:'x'});ok(r.code===400&&!st.interview,'cu calendar configurat, programarea cere eveniment real');
r=await call(ints,'POST',{applicationId:'a1',slotLabel:'x',startAt:'2026-12-07T07:00:00Z',externalEventId:'ev'});ok(r.code===201&&st.interview,'programare permisă pentru eligibil');

r=await call(cal,'GET');ok(r.code===200&&r.body.slots.length>0,'calendar: sloturi');const slot=r.body.slots[0];
r=await call(cal,'POST',{applicationId:'a1',start:slot.start,name:'Altcineva'});ok(r.code===201&&st.event.summary.includes('<b>Ion</b>')&&!st.event.summary.includes('Altcineva'),'calendar: datele vin din baza de date');
r=await call(cal,'POST',{applicationId:'a1',start:'2030-01-01T03:00:00Z'});ok(r.code===400,'calendar: oră inventată respinsă');
st.busy=[{start:slot.start,end:slot.end}];r=await call(cal,'POST',{applicationId:'a1',start:slot.start});ok(r.code===409,'calendar: slot ocupat');st.busy=[];
st.appStatus='NEEDS_HUMAN_REVIEW';r=await call(cal,'POST',{applicationId:'a1',start:slot.start});ok(r.code===409,'calendar: neeligibil blocat');st.appStatus='INTERVIEW_ELIGIBLE';

r=await call(email,'POST',{type:'application_received',applicationId:'a1'});ok(r.code===200&&st.emailHtml.includes('&lt;b&gt;Ion')&&!st.emailHtml.includes('<b>Ion'),'email: nume escapat');
r=await call(email,'POST',{type:'altceva',applicationId:'a1'});ok(r.code===400,'email: tip necunoscut respins');

const fixed={method:'POST',query:{action:'login'},headers:{'x-forwarded-for':'10.9.9.9'},body:{email:'a@b.ro',password:'x'}};const codes=[];for(let i=0;i<11;i++){const x=res();await auth(fixed,x);codes.push(x.code)}
ok(codes[0]===401&&codes[10]===429,'login: limită de încercări');
const bad={method:'POST',query:{},headers:{'x-forwarded-for':'10.8.8.8'},async *[Symbol.asyncIterator](){yield '{x'}};r=res();await apps(bad,r);ok(r.code===400,'JSON invalid -> 400');

const priv=await imp('api/privacy.js');
r=await call(priv,'POST',{companySlug:'demo-company',email:'c@test.ro',requestType:'deletion'});ok(r.code===201,'GDPR: cerere publică înregistrată');
r=await call(priv,'POST',{email:'nu-e-email',requestType:'deletion'});ok(r.code===400,'GDPR: email invalid respins');
r=await call(priv,'GET');ok(r.code===401,'GDPR: lista cere autentificare');
r=await call(priv,'PATCH',{status:'COMPLETED'},{id:'x'});ok(r.code===401,'GDPR: modificarea cere autentificare');
const jobsH=await imp('api/jobs.js');
r=await call(jobsH,'GET');ok(r.code===200,'joburi publice pentru compania implicită');
const rq={method:'GET',query:{},headers:{authorization:'Bearer t','x-forwarded-for':'10.7.7.7'}},rr=res();await jobsH(rq,rr);ok(rr.code===401,'joburile recrutorului cer sesiune validă');
st.tokenFail=true;r=await call(cal,'GET');ok(r.code===502&&r.body.error==='GOOGLE_AUTH_FAILED'&&r.body.hint,'calendar: eroare clară la autentificare Google');st.tokenFail=false;
st.fbErr=true;r=await call(cal,'GET');ok(r.body.error==='CALENDAR_NOT_SHARED_OR_WRONG_ID','calendar: eroare clară la calendar nepartajat');st.fbErr=false;
const goodKey=process.env.GOOGLE_PRIVATE_KEY;process.env.GOOGLE_PRIVATE_KEY='nu-e-cheie';r=await call(cal,'GET');ok(r.body.error==='GOOGLE_KEY_INVALID','calendar: cheie invalidă detectată');
process.env.GOOGLE_PRIVATE_KEY='"'+goodKey+'",';r=await call(cal,'GET');ok(r.code===200,'calendar: cheie cu ghilimele acceptată');process.env.GOOGLE_PRIVATE_KEY=goodKey;
r=await call(ints,'PATCH',{status:'COMPLETED'},{id:'i1'});ok(r.code===401,'interviu: schimbarea statusului cere autentificare');
if(failed){console.error(`api=FAIL (${failed})`);process.exit(1)}console.log('api=PASS');
