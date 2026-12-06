const RA={
  dbKey:'recruitai_mvp_v1',
  now:()=>new Date().toISOString(),
  id:(p='id')=>`${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`,
  load(){try{return JSON.parse(localStorage.getItem(this.dbKey))||this.seed()}catch{return this.seed()}},
  save(db){localStorage.setItem(this.dbKey,JSON.stringify(db));return db},
  seed(){const db={company:{id:'cmp_demo',name:'RecruitAI Demo Company',slug:'demo-company',privacyVersion:'2026-08-31',retentionDays:180,contactEmail:'',logoUrl:'',accentColor:'#35d0e6'},jobs:[
    {id:'job_man',title:'Manipulant marfă',slug:'manipulant-marfa',location:'Chitila, Ilfov',active:true,requirements:{shift:true,license:false,vehicle:false,experience:false}},
    {id:'job_verify',title:'Lucrător verificare & reambalare',slug:'verificare-reambalare',location:'Chitila, Ilfov',active:true,requirements:{shift:true,license:true,vehicle:true,experience:false}},
    {id:'job_lead',title:'Assistant Team Leader',slug:'assistant-team-leader',location:'Chitila, Ilfov',active:true,requirements:{shift:true,license:true,vehicle:true,experience:true}}
  ],applications:[],interviews:[],audit:[],settings:{mode:'demo',emailProvider:false,calendarProvider:false,aiProvider:false}};this.save(db);return db},
  audit(db,type,data={}){db.audit.unshift({id:this.id('aud'),type,at:this.now(),...data});db.audit=db.audit.slice(0,500)},
  esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))},
  shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  async api(path,opts={}){try{const r=await fetch(path,{headers:{'Content-Type':'application/json',...(opts.headers||{})},...opts});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||`HTTP ${r.status}`),{status:r.status,data:j});return j}catch(e){throw e}},
  statusClass(s){return /BOOKED|ELIGIBLE|COMPLETE/.test(s)?'good':/REVIEW|WAIT/.test(s)?'warn':''}
};
window.RA=RA;
