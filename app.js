const STORE_KEY = 'fay-assets-v1';
const currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'CNY',maximumFractionDigits:0});
const money = n => currency.format(Number(n)||0).replace('CN¥','¥');
const shortMoney = n => { const a=Math.abs(n); return `${n<0?'-':''}¥${a>=1e6?(a/1e6).toFixed(a>=1e7?0:1)+'m':a>=1e3?(a/1e3).toFixed(a>=1e5?0:1)+'k':Math.round(a)}`; };
const esc = s => String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;
const clone = o => JSON.parse(JSON.stringify(o));

const paths={
  overview:'<path d="M4 13h6V4H4v9Zm10 7h6V4h-6v16ZM4 20h6v-3H4v3Z"/>',
  accounts:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h3"/>',
  cash:'<path d="M4 19V9m5 10V5m5 14v-7m5 7V3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',
  activity:'<path d="M4 7h12M4 12h16M4 17h9"/><circle cx="19" cy="7" r="2"/>',
  upload:'<path d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14"/>',
  download:'<path d="M12 4v12m0 0 5-5m-5 5-5-5M5 20h14"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  edit:'<path d="m4 16-.8 4 4-.8L18 8.4 15.6 6 4 16Z"/><path d="m14 7 3 3"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  heart:'<path d="M12 20S4 15.5 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.5 12 20 12 20Z"/>',
  wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H19v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z"/><path d="M4 8h15M15 13h4"/>',
  sparkle:'<path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z"/>',
  file:'<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  trash:'<path d="M5 7h14M9 7V4h6v3m2 0-1 14H8L7 7m4 4v6m3-6v6"/>',
  check:'<path d="m5 12 4 4L19 6"/>'
};
const icon=(name,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;

const SEED={
  snapshots:clone(SOURCE_SNAPSHOTS),
  accounts:[
    {id:'a1',owner:'Fay',name:'CMB',type:'Cash & Bank',value:1904475},
    {id:'a2',owner:'Fay',name:'CMB Fixed Products',type:'Cash & Bank',value:106602},
    {id:'a3',owner:'Fay',name:'CMB Fund',type:'Cash & Bank',value:201922},
    {id:'a4',owner:'Fay',name:'Bank of China',type:'Cash & Bank',value:202125},
    {id:'a5',owner:'Fay',name:'Shenzhen RCB',type:'Cash & Bank',value:0},
    {id:'a6',owner:'Fay',name:'ABC',type:'Cash & Bank',value:263647},
    {id:'a7',owner:'Fay',name:'HSBC',type:'Cash & Bank',value:0},
    {id:'a8',owner:'Fay',name:'GX Stock',type:'Investment',value:287773},
    {id:'a9',owner:'Fay',name:'GX Fund',type:'Investment',value:0},
    {id:'a10',owner:'Fay',name:'Valid Stock',type:'Investment',value:21844},
    {id:'a11',owner:'Fay',name:'CMB Credit',type:'Liability',value:0},
    {id:'a12',owner:'Fay',name:'ABC Credit',type:'Liability',value:0},
    {id:'a13',owner:'L&F',name:'Household Reserve',type:'Cash & Bank',value:1026817}
  ],
  fayHistory:[
    ['2020-11',552584.62],['2020-12',547064.32],['2021-02',676834.90],['2021-03',698509.23],
    ['2021-04',770693.66],['2021-05',796519.92],['2021-06',942108.48],['2021-07',963143.11],
    ['2021-08',978861.06],['2021-09',993777.72],['2021-11',1048734],['2022-03',1023883],
    ['2022-06',1192077.89],['2023-06',1235903],['2024-03',1420057],['2024-06',1527655],
    ['2024-11',1753184],['2026-06',2748068],['2026-08',2892548],['2026-12',2988388]
  ],
  cashflow:[
    ['2023-01',241400,0],['2023-02',80000,-10000],['2023-03',44190,-40000],['2023-04',332684,-38690],
    ['2023-05',129393,-53425],['2023-06',35000,-55711],['2023-07',58977,-390000],['2023-08',100000,-30000],
    ['2023-09',32000,-40000],['2023-10',0,-30000],['2023-11',65000,-30000],['2023-12',0,-40000],
    ['2024-01',89999,0],['2024-02',200000,-30000],['2024-03',20000,-30000],['2024-04',30000,-35000],
    ['2024-05',60000,-30000],['2024-06',32000,-40000],['2024-07',38000,-180000],['2024-08',50000,-30000],
    ['2024-09',30000,-30000],['2024-10',30000,-80000],['2024-11',30000,-30000],['2024-12',50000,-30000],
    ['2025-01',286000,0],['2025-02',200000,0],['2025-03',0,-30000],['2025-04',80000,-130000],
    ['2025-05',100000,-31000],['2025-06',40000,-30000],['2025-07',30000,-180000],['2025-08',40000,-30000],
    ['2025-09',30000,-40000],['2025-10',40000,-130000],['2025-11',40000,-30000],['2025-12',35000,-30000],
    ['2026-01',26000,0],['2026-02',380000,-25000],['2026-03',20000,-25000],['2026-04',40000,-25000],
    ['2026-05',0,-25000],['2026-06',50000,-25000],['2026-07',100000,-175000],['2026-08',40000,-35000],
    ['2026-09',30000,-25000],['2026-10',30000,-55000],['2026-11',30000,-45000],['2026-12',30000,-25000]
  ].map((r,i)=>({id:`m${i+1}`,date:r[0],income:r[1],expense:r[2],details:clone(CF_DETAILS[r[0]]||{})})),
  activities:[
    {id:'t1',date:'2021-01-18',owner:'Fay',name:"Parents' Gift",category:'Income',amount:200000},
    {id:'t2',date:'2021-04-07',owner:'Fay',name:'Wedding',category:'Income',amount:99999},
    {id:'t3',date:'2021-04-07',owner:'Fay',name:'Suits',category:'Expense',amount:-3999},
    {id:'t4',date:'2021-04-07',owner:'Fay',name:'Rent',category:'Expense',amount:-16273.2},
    {id:'t5',date:'2021-05-04',owner:'Fay',name:"Parents' Gift",category:'Income',amount:50000},
    {id:'t6',date:'2022-03-01',owner:'Fay',name:"Mother's Treatment",category:'Expense',amount:-100000},
    {id:'t7',date:'2022-03-08',owner:'L&F',name:'Opening Balance',category:'Income',amount:250000},
    {id:'t8',date:'2022-03-24',owner:'L&F',name:'Living Expense',category:'Expense',amount:-16372},
    {id:'t9',date:'2022-04-25',owner:'L&F',name:'Salary',category:'Income',amount:100000},
    {id:'t10',date:'2022-12-07',owner:'L&F',name:'Transfer',category:'Expense',amount:-100000}
  ]
};

let state;
try{state=JSON.parse(localStorage.getItem(STORE_KEY))||clone(SEED)}catch{state=clone(SEED)}
state.cashflow=state.cashflow||clone(SEED.cashflow); state.accounts=state.accounts||clone(SEED.accounts); state.activities=state.activities||clone(SEED.activities); state.fayHistory=state.fayHistory||clone(SEED.fayHistory);state.snapshots=state.snapshots||clone(SEED.snapshots);
if(state.accounts.find(a=>a.owner==='Fay'&&a.name==='CMB Fund'))state.accounts.find(a=>a.owner==='Fay'&&a.name==='CMB Fund').type='Cash & Bank';
state.cashflow.forEach(r=>{if(!r.details){const src=CF_DETAILS[r.date],srcIncome=Number(src?.inc1||0)+Number(src?.inc2||0),srcExpense=['mortgage','creditCard','bankTransfer','propertyFee','bankCard','wechat'].reduce((s,k)=>s+Number(src?.[k]||0),0);r.details=src&&Math.abs(srcIncome-r.income)<.01&&Math.abs(srcExpense-r.expense)<.01?clone(src):{inc1:Number(r.income||0),inc2:0,mortgage:Number(r.expense||0)}}});
let view='overview', profile='all', exportOpen=false, toastTimer,calendarYear=Number((state.snapshots.at(-1)?.date||'2026').slice(0,4)),periodMode='month',expandedCategory='';

const NAV=[['overview','overview','Overview'],['accounts','accounts','Accounts'],['calendar','calendar','Calendar'],['cashflow','cash','Cash Flow'],['activity','activity','Activity']];
const filteredAccounts=()=>state.accounts.filter(a=>profile==='all'||a.owner===profile);
const accountTotal=(owner=profile)=>state.accounts.filter(a=>owner==='all'||a.owner===owner).reduce((s,a)=>s+Number(a.value||0),0);
const accountByType=(type,owner=profile)=>state.accounts.filter(a=>(owner==='all'||a.owner===owner)&&a.type===type).reduce((s,a)=>s+Number(a.value||0),0);
const INCLUDED_EXPENSES=['mortgage','creditCard','bankTransfer','propertyFee','bankCard','wechat'];
const SNAP_GROUPS={bank:['cmb','cmbFP','cmbFund','boc','szrcb','abc','hsbc'],stock:['gxStock','gxFund','validStock'],credit:['cmbCredit','abcCredit']};
const SNAP_LABELS={cmb:'CMB',cmbFP:'CMB Fixed Products',cmbFund:'CMB Fund',boc:'Bank of China',szrcb:'Shenzhen RCB',abc:'ABC',hsbc:'HSBC',gxStock:'GX Stock',gxFund:'GX Fund',validStock:'Valid Stock',cmbCredit:'CMB Credit',abcCredit:'ABC Credit'};
const snapshotParts=s=>{const sum=keys=>keys.reduce((n,k)=>n+Number(s?.[k]||0),0),bank=sum(SNAP_GROUPS.bank),stock=sum(SNAP_GROUPS.stock),credit=sum(SNAP_GROUPS.credit);return{bank,stock,credit,total:bank+stock+credit}};
const syncFayAccounts=s=>{const byName=Object.fromEntries(state.accounts.filter(a=>a.owner==='Fay').map(a=>[a.name,a]));Object.entries(SNAP_LABELS).forEach(([key,name])=>{if(byName[name])byName[name].value=Number(s[key]||0)});};
const recalcCashflow=()=>{let bal=0;state.cashflow.sort((a,b)=>a.date.localeCompare(b.date)).forEach(r=>{const d=r.details||{};r.income=Number(d.inc1||0)+Number(d.inc2||0);r.expense=INCLUDED_EXPENSES.reduce((s,k)=>s+Number(d[k]||0),0);bal+=r.income+r.expense;r.balance=bal});const reserve=state.accounts.find(a=>a.owner==='L&F'&&a.name==='Household Reserve');if(reserve)reserve.value=bal;};
recalcCashflow();
const save=(msg='Saved to this browser')=>{recalcCashflow();localStorage.setItem(STORE_KEY,JSON.stringify(state));showToast(msg)};
const showToast=msg=>{const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)};
const profileLabel=()=>profile==='all'?'Fay + L&F':profile;
const asOf=()=>[state.cashflow.at(-1)?.date,state.snapshots.at(-1)?.date].filter(Boolean).sort().at(-1)||'2026-12';
const navMarkup=(mobile=false)=>NAV.map(([id,ic,label])=>`<button class="nav-btn ${view===id?'active':''}" data-view="${id}" type="button">${mobile?icon(ic):''}<span>${label}</span></button>`).join('');

function renderChrome(){
  document.querySelector('.desktop-nav').innerHTML=navMarkup();
  document.querySelector('.mobile-nav').innerHTML=navMarkup(true);
  document.querySelector('.header-actions').innerHTML=`
    <button class="icon-btn" type="button" data-action="import" aria-label="Import data">${icon('upload')}</button>
    <button class="icon-btn" type="button" data-action="export" aria-label="Export data">${icon('download')}</button>`;
  document.querySelector('.float-add').innerHTML=icon('plus');
  document.querySelector('.float-add').dataset.action='quick-add';
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;exportOpen=false;render();window.scrollTo({top:0,behavior:'smooth'})});
  document.querySelectorAll('[data-action="import"]').forEach(b=>b.onclick=openImport);
  document.querySelectorAll('[data-action="export"]').forEach(b=>b.onclick=toggleExport);
  document.querySelectorAll('[data-action="quick-add"]').forEach(b=>b.onclick=()=>view==='cashflow'?openCashEditor('',nextCashMonth()):view==='calendar'?openAddChooser():view==='activity'?openActivityEditor():view==='accounts'?openAccountEditor():profile==='Fay'?openSnapshotEditor(nextAssetMonth()):profile==='L&F'?openCashEditor('',nextCashMonth()):openAddChooser());
}

function profileSwitch(){return `<div class="profile-switch" aria-label="Portfolio profile">
  ${[['all','All'],['Fay','Fay'],['L&F','L&F']].map(([id,l])=>`<button type="button" class="${profile===id?'active':''}" data-profile="${id}">${l}</button>`).join('')}
</div>`}
function wireProfiles(){document.querySelectorAll('[data-profile]').forEach(b=>b.onclick=()=>{profile=b.dataset.profile;render()})}

function historyData(){
  const fay=state.snapshots.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(s=>({date:s.date,value:snapshotParts(s).total}));
  if(fay.length)fay[fay.length-1].value=accountTotal('Fay');
  const lf=state.cashflow.map(r=>({date:r.date,value:r.balance}));
  if(profile==='Fay')return fay;if(profile==='L&F')return lf;
  const dates=[...new Set([...fay.map(x=>x.date),...lf.map(x=>x.date)])].sort();let fv=0,lv=0,fi=0,li=0;
  return dates.map(date=>{while(fi<fay.length&&fay[fi].date<=date)fv=fay[fi++].value;while(li<lf.length&&lf[li].date<=date)lv=lf[li++].value;return{date,value:fv+lv}});
}

function lineChart(data){
  if(!data.length)return'';const W=760,H=310,p={l:56,r:18,t:27,b:37};const vals=data.map(d=>d.value),min=Math.min(...vals),max=Math.max(...vals),floor=Math.max(0,min-(max-min)*.12),ceil=max+(max-min||1)*.16;
  const x=i=>p.l+(i/(data.length-1||1))*(W-p.l-p.r),y=v=>p.t+(ceil-v)/(ceil-floor)*(H-p.t-p.b);
  const pts=data.map((d,i)=>`${x(i)},${y(d.value)}`).join(' '),area=`${p.l},${H-p.b} ${pts} ${W-p.r},${H-p.b}`;
  const ticks=[0,.25,.5,.75,1].map(k=>{const v=floor+(ceil-floor)*k,yy=y(v);return`<line class="chart-grid" x1="${p.l}" x2="${W-p.r}" y1="${yy}" y2="${yy}"/><text class="chart-label" x="${p.l-9}" y="${yy+3}" text-anchor="end">${shortMoney(v)}</text>`}).join('');
  const step=Math.max(1,Math.ceil(data.length/6));const dates=data.map((d,i)=>(i%step===0||i===data.length-1)?`<text class="chart-label" x="${x(i)}" y="${H-9}" text-anchor="middle">${d.date.replace('-','·')}</text>`:'').join('');
  const labels=data.map((d,i)=>(i===0||i===data.length-1||data.length<9)?`<g><circle class="chart-dot" cx="${x(i)}" cy="${y(d.value)}" r="4"/><text class="chart-value" x="${x(i)}" y="${Math.max(12,y(d.value)-11)}" text-anchor="middle">${shortMoney(d.value)}</text></g>`:`<circle class="chart-dot" cx="${x(i)}" cy="${y(d.value)}" r="2.5"/>`).join('');
  return `<svg class="line-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Net worth history chart"><defs><linearGradient id="areaFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e99b9a" stop-opacity=".26"/><stop offset="1" stop-color="#e99b9a" stop-opacity="0"/></linearGradient></defs>${ticks}<polygon class="chart-area" points="${area}"/><polyline class="chart-line" points="${pts}"/>${labels}${dates}</svg>`;
}

function mixData(){
  const cash=Math.max(0,accountByType('Cash & Bank')),invest=Math.max(0,accountByType('Investment')),liab=Math.abs(Math.min(0,accountByType('Liability')));
  return [{name:'Cash & bank',value:cash,color:'#e99b9a'},{name:'Investments',value:invest,color:'#a9c4ae'},...(liab?[{name:'Liabilities',value:liab,color:'#bbb0cf'}]:[])].filter(x=>x.value>0);
}
function donut(){
  const items=mixData(),total=items.reduce((s,x)=>s+x.value,0),R=72,C=2*Math.PI*R;let offset=0;
  const segs=items.map(x=>{const len=x.value/total*C,el=`<circle class="donut-segment" cx="100" cy="100" r="${R}" stroke="${x.color}" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-offset}"/>`;offset+=len;return el}).join('');
  const list=items.map(x=>`<div class="mix-row"><i class="swatch" style="background:${x.color}"></i><span>${x.name}<small>${(x.value/total*100).toFixed(1)}% of portfolio</small></span><strong>${shortMoney(x.value)}</strong></div>`).join('');
  return `<div class="donut-box"><svg viewBox="0 0 200 200" role="img" aria-label="Asset allocation chart"><circle cx="100" cy="100" r="72" fill="none" stroke="#f1ebe7" stroke-width="16"/>${segs}</svg><div class="donut-center"><strong>${shortMoney(total)}</strong><small>total assets</small></div></div><div class="mix-list">${list}</div>`;
}

const padMonth=n=>String(n).padStart(2,'0');
function shiftMonth(date,offset){let [y,m]=date.split('-').map(Number),d=new Date(Date.UTC(y,m-1+offset,1));return`${d.getUTCFullYear()}-${padMonth(d.getUTCMonth()+1)}`}
const nextAssetMonth=()=>shiftMonth(state.snapshots.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1)?.date||asOf(),1);
const nextCashMonth=()=>shiftMonth(state.cashflow.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1)?.date||asOf(),1);
function homeAddButtons(){
  const fay=`<button class="total-add" type="button" data-add-fay>${icon('plus')}<span><b>Add Fay assets</b><small>New monthly asset snapshot</small></span></button>`,lf=`<button class="total-add" type="button" data-add-lf>${icon('plus')}<span><b>Add L&amp;F month</b><small>Income, expense fields &amp; balance</small></span></button>`;
  return`<div class="total-actions">${profile==='Fay'?fay:profile==='L&F'?lf:fay+lf}</div>`;
}
function categoryAt(date){
  const snap=state.snapshots.filter(s=>s.date<=date).sort((a,b)=>a.date.localeCompare(b.date)).at(-1),flow=state.cashflow.filter(r=>r.date<=date).sort((a,b)=>a.date.localeCompare(b.date)).at(-1),p=snapshotParts(snap),useFay=profile!=='L&F',useLf=profile!=='Fay';
  const bank=useFay?p.bank:0,stock=useFay?p.stock:0,credit=useFay?p.credit:0,reserve=useLf?Number(flow?.balance||0):0;
  return{date,bank,stock,credit,reserve,total:bank+stock+credit+reserve};
}
function comparisonSeries(){
  const end=asOf(),points=[];
  if(periodMode==='month'){for(let i=11;i>=0;i--)points.push(categoryAt(shiftMonth(end,-i)))}
  else{const minYear=Math.min(...state.snapshots.map(s=>Number(s.date.slice(0,4))),...state.cashflow.map(r=>Number(r.date.slice(0,4)))),maxYear=Number(end.slice(0,4));for(let y=minYear;y<=maxYear;y++)points.push(categoryAt(`${y}-12`))}
  return points;
}
const CATEGORY_META={bank:{name:'Bank & Cash',color:'#e99b9a'},stock:{name:'Stocks & Funds',color:'#a9c4ae'},credit:{name:'Credit Balances',color:'#bbb0cf'},reserve:{name:'L&F Reserve',color:'#f2bd9f'}};
const activeCategories=()=>profile==='Fay'?['bank','stock','credit']:profile==='L&F'?['reserve']:['bank','stock','credit','reserve'];
function stackedChart(points){
  const cats=activeCategories(),max=Math.max(1,...points.map(p=>cats.reduce((s,k)=>s+Math.abs(p[k]),0)));
  return `<div class="stacked-scroll"><div class="stacked-chart ${points.length>9?'dense':''}" role="img" aria-label="Stacked net worth comparison chart">${points.map(p=>{const height=cats.reduce((s,k)=>s+Math.abs(p[k]),0)/max*230;return`<div class="stack-column" title="${p.date}: ${money(p.total)}"><b class="stack-total" style="bottom:${Math.max(42,height+38)}px">${shortMoney(p.total)}</b><div class="stack-track">${cats.map(k=>Math.abs(p[k])?`<i class="stack-segment ${k==='credit'?'debt':''}" style="height:${Math.max(3,Math.abs(p[k])/max*230)}px;background:${CATEGORY_META[k].color}" title="${CATEGORY_META[k].name}: ${money(p[k])}"></i>`:'').join('')}</div><span>${periodMode==='month'?p.date.slice(5):p.date.slice(0,4)}</span></div>`}).join('')}</div></div><div class="stack-legend">${cats.map(k=>`<span><i style="background:${CATEGORY_META[k].color}"></i>${CATEGORY_META[k].name}${k==='credit'?' · reduces total':''}</span>`).join('')}</div>`;
}
function pctChange(now,before){if(!before)return null;return(now-before)/Math.abs(before)*100}
function sparkline(values,color){
  const W=112,H=31,min=Math.min(...values),max=Math.max(...values),range=max-min||1,pts=values.map((v,i)=>`${2+i/(values.length-1||1)*(W-4)},${H-3-(v-min)/range*(H-7)}`).join(' ');
  return `<svg class="sparkline" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${W-2}" cy="${pts.split(' ').at(-1).split(',')[1]}" r="2.4" fill="${color}"/></svg>`;
}
function changePill(value){if(value===null||!Number.isFinite(value))return'<span class="change-pill neutral">—</span>';const up=value>=0;return`<span class="change-pill ${up?'positive':'negative'}">${up?'▲':'▼'} ${Math.abs(value).toFixed(1)}%</span>`}
function categoryDetails(key){
  const snap=state.snapshots.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1),flow=state.cashflow.at(-1),keys=SNAP_GROUPS[key]||[];
  if(key==='reserve'){const tracked=['water','electricity','gas','phone','auto','medical','parents','children'].reduce((s,k)=>s+Number(flow?.details?.[k]||0),0);return[{name:'Household reserve',value:flow?.balance||0},{name:'Current month income',value:flow?.income||0},{name:'Formula-included expenses',value:flow?.expense||0},{name:'Tracking-only items',value:tracked}]}
  return keys.map(k=>({name:SNAP_LABELS[k],value:Number(snap?.[k]||0)}));
}
function categoryRows(){
  const current=categoryAt(asOf()),prev=categoryAt(shiftMonth(asOf(),-1)),priorYear=categoryAt(shiftMonth(asOf(),-12)),months=[];for(let i=11;i>=0;i--)months.push(categoryAt(shiftMonth(asOf(),-i)));const base=activeCategories().reduce((s,k)=>s+Math.abs(current[k]),0)||1;
  return activeCategories().map(key=>{const meta=CATEGORY_META[key],details=categoryDetails(key);return`<div class="category-item"><button type="button" class="category-row" data-category-toggle="${key}" aria-expanded="false"><span class="category-name"><i style="background:${meta.color}"></i><b>${meta.name}</b><small>${details.length} detail items</small></span><strong>${money(current[key])}</strong><span>${(Math.abs(current[key])/base*100).toFixed(1)}%</span>${changePill(pctChange(current[key],prev[key]))}${changePill(pctChange(current[key],priorYear[key]))}<span class="trend-cell">${sparkline(months.map(p=>p[key]),meta.color)}${icon('right')}</span></button><div class="category-detail" hidden><div class="detail-head"><span>Detail</span><span>Current value</span><span>Share of category</span></div>${details.map(d=>`<div><b>${esc(d.name)}</b><span>${money(d.value)}</span><span>${current[key]?`${(Math.abs(d.value)/Math.abs(current[key])*100).toFixed(1)}%`:'—'}</span></div>`).join('')}</div></div>`}).join('');
}
function analysisCards(){
  const now=categoryAt(asOf()),prior=categoryAt(shiftMonth(asOf(),-12)),cats=activeCategories(),largest=cats.slice().sort((a,b)=>Math.abs(now[b])-Math.abs(now[a]))[0],year=pctChange(now.total,prior.total),latestSnap=state.snapshots.at(-1)?.date||'—';
  return `<div class="analysis-strip"><div>${icon('sparkle')}<span><small>Largest category</small><b>${CATEGORY_META[largest].name} · ${shortMoney(now[largest])}</b></span></div><div>${icon('cash')}<span><small>12-month net change</small><b>${year===null?'Not available':`${year>=0?'+':''}${year.toFixed(1)}%`}</b></span></div><div>${icon('calendar')}<span><small>Latest source coverage</small><b>Fay ${latestSnap} · L&amp;F ${state.cashflow.at(-1)?.date||'—'}</b></span></div></div>`;
}

function overviewPage(){
  const total=accountTotal(),points=comparisonSeries();
  return `<section>
    <p class="eyebrow">Private wealth journal</p>
    <div class="intro"><div><h1 class="hero-title">A softer look at <em>what’s yours.</em></h1><p class="intro-copy">A calm, editable home for Fay and L&amp;F assets. Every number stays saved on this device until you choose to export it.</p></div>${profileSwitch()}</div>
    <article class="total-card"><div><span>Portfolio value · ${profileLabel()}</span><strong>${money(total)}</strong><small>As of ${asOf()} · CNY</small></div>${homeAddButtons()}<svg class="total-doodle" viewBox="0 0 80 80">${paths.heart}${paths.sparkle}</svg></article>
    <article class="panel journey-panel"><div class="panel-head"><div><h2 class="panel-title">Net worth journey</h2><p class="panel-sub">Categories are stacked; only the total is labeled for each period</p></div><div class="period-switch" aria-label="Comparison period"><button class="${periodMode==='month'?'active':''}" data-period="month">Monthly</button><button class="${periodMode==='year'?'active':''}" data-period="year">Yearly</button></div></div>${stackedChart(points)}</article>
    <section class="trend-section"><div class="panel-head"><div><h2 class="panel-title">Category trends &amp; analysis</h2><p class="panel-sub">Current mix, month comparison, year comparison, and 12-month direction</p></div><span class="chip"><i class="dot"></i>${asOf()} · ${activeCategories().length} categories</span></div>${analysisCards()}<div class="category-table"><div class="category-header"><span>Category</span><span>Current</span><span>Share</span><span>MoM</span><span>YoY</span><span>Last 12 months</span></div>${categoryRows()}</div></section>
  </section>`;
}

const tintFor=t=>t==='Investment'?'#dfe9e1':t==='Liability'?'#e3ddec':'#f5d7d2';
function accountsPage(){
  const owners=profile==='all'?['Fay','L&F']:[profile];
  const blocks=owners.map(owner=>{
    const rows=state.accounts.filter(a=>a.owner===owner),total=rows.reduce((s,a)=>s+Number(a.value||0),0),invest=rows.filter(a=>a.type==='Investment').reduce((s,a)=>s+Number(a.value||0),0);
    return `<section class="owner-block"><h2 class="owner-title"><span class="mini-mark">${owner==='Fay'?'F':'L&F'}</span>${owner}</h2><div class="account-list">${rows.map(a=>`<article class="account-card" style="--tint:${tintFor(a.type)}"><div class="account-top"><span class="account-kind">${esc(a.type)}</span>${a.owner==='L&F'&&a.name==='Household Reserve'?'<span class="chip">from ledger</span>':`<button class="account-edit" data-edit-account="${a.id}" aria-label="Edit ${esc(a.name)}">${icon('edit')}</button>`}</div><h3>${esc(a.name)}</h3><div class="account-value ${a.value<0?'negative':''}">${money(a.value)}</div></article>`).join('')}</div><div class="summary-strip"><span><small>${owner} total</small><strong>${money(total)}</strong></span><span><small>Invested</small><strong>${money(invest)}</strong></span><span><small>Accounts</small><strong>${rows.length}</strong></span></div></section>`
  }).join('');
  return `<div class="page-head"><div><p class="eyebrow">Every pocket, in one place</p><h1>Accounts</h1><p>Tap any card to edit. Values are shown in CNY.</p></div><button class="primary-btn" data-add-account>${icon('plus')} Add account</button></div>${profileSwitch()}<div style="height:25px"></div>${blocks}`;
}

const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const firstMissingMonth=()=>{for(let i=1;i<=12;i++){const d=`${calendarYear}-${String(i).padStart(2,'0')}`;if(!state.snapshots.some(s=>s.date===d))return d}return`${calendarYear}-12`};
function calendarPage(){
  const cards=MONTHS.map((name,i)=>{const date=`${calendarYear}-${String(i+1).padStart(2,'0')}`,snap=state.snapshots.find(s=>s.date===date),flow=state.cashflow.find(r=>r.date===date),parts=snap?snapshotParts(snap):null;
    return `<article class="month-card ${snap?'has-assets':''}"><div class="month-top"><span>${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>${snap||flow?'<i class="asset-dot" title="Monthly record"></i>':''}</div>${snap?`<div class="month-asset"><small>Fay net assets</small><strong>${shortMoney(parts.total)}</strong><span>Bank ${shortMoney(parts.bank)} · Stock ${shortMoney(parts.stock)}</span></div>`:`<div class="month-empty">No Fay asset snapshot</div>`}${flow?`<div class="month-flow"><span><b>Income</b>${shortMoney(flow.income)}</span><span><b>Expense</b>${shortMoney(Math.abs(flow.expense))}</span><span><b>Balance</b>${shortMoney(flow.balance)}</span></div>`:'<div class="month-flow muted">No L&amp;F cash-flow row</div>'}<div class="month-actions"><button data-calendar-fay="${date}">${icon(snap?'edit':'plus')} ${snap?'Edit':'Add'} Fay</button><button data-calendar-lf="${flow?.id||''}" data-date="${date}">${icon(flow?'edit':'plus')} ${flow?'Edit':'Add'} L&amp;F</button></div></article>`}).join('');
  return `<div class="page-head"><div><p class="eyebrow">One year, two different check-ins</p><h1>Financial Calendar</h1><p>Fay records assets. L&amp;F records income, selected expenses, tracking items, and a running balance.</p></div><div class="page-actions"><button class="soft-btn" data-add-lf-month>${icon('plus')} Add L&amp;F month</button><button class="primary-btn" data-add-snapshot>${icon('plus')} Add Fay assets</button></div></div>
  <div class="calendar-toolbar"><button class="icon-btn" data-year="-1" aria-label="Previous year">${icon('left')}</button><div><span>Calendar year</span><strong>${calendarYear}</strong></div><button class="icon-btn" data-year="1" aria-label="Next year">${icon('right')}</button></div>
  <div class="formula-note"><div class="formula-icon">${icon('sparkle')}</div><div><b>Fay source logic</b><p>Bank Total = CMB through HSBC · Stock Total = GX Stock through Valid Stock · Credit Total = CMB Credit + ABC Credit · Net Assets = Bank + Stock + Credit.</p></div><span class="chip">exact formula</span></div>
  <div class="formula-note compact"><div class="formula-icon">${icon('cash')}</div><div><b>L&amp;F source logic</b><p>Income Total = Income 1 + Income 2. Expense Total = Mortgage + Credit Card + Bank Transfer + Property Fee + Bank Card + WeChat/Alipay. Balance carries forward from the prior month. Tracking-only fields stay excluded.</p></div><span class="chip">separate form</span></div>
  <div class="calendar-grid">${cards}</div>`;
}

function barChart(){
  const rows=state.cashflow.slice(-8),max=Math.max(1,...rows.flatMap(r=>[r.income,Math.abs(r.expense)]));
  return `<div class="bar-chart" role="img" aria-label="Recent income and expense chart">${rows.map(r=>`<div class="bar-group"><div class="bar income" style="height:${Math.max(2,r.income/max*190)}px"><b>${shortMoney(r.income)}</b></div><div class="bar expense" style="height:${Math.max(2,Math.abs(r.expense)/max*190)}px"><b>${shortMoney(Math.abs(r.expense))}</b></div><span>${r.date.slice(2)}</span></div>`).join('')}</div><div class="chart-legend" style="margin-top:15px"><span class="legend-key"><i style="background:var(--sage)"></i>Income</span><span class="legend-key"><i style="background:var(--rose)"></i>Expenses</span></div>`;
}
function cashflowPage(){
  const latest=state.cashflow.at(-1),year=latest?.date.slice(0,4),yr=state.cashflow.filter(r=>r.date.startsWith(year)),inc=yr.reduce((s,r)=>s+r.income,0),exp=Math.abs(yr.reduce((s,r)=>s+r.expense,0));
  return `<div class="page-head"><div><p class="eyebrow">L&amp;F household ledger</p><h1>Cash Flow</h1><p>Income, selected formula expenses, tracking-only items, and the running balance.</p></div><button class="primary-btn" data-add-month>${icon('plus')} Add L&amp;F month</button></div>
  <div class="stat-grid three"><article class="stat"><span class="label">${year} income</span><strong class="value">${shortMoney(inc)}</strong><span class="meta">Source income totals</span></article><article class="stat"><span class="label">${year} expenses</span><strong class="value">${shortMoney(exp)}</strong><span class="meta">Only formula-included items</span></article><article class="stat hero-stat"><span class="label">Household reserve</span><strong class="value">${shortMoney(latest?.balance||0)}</strong><span class="meta">Running balance · CNY</span></article></div>
  <div class="formula-note compact"><div class="formula-icon">${icon('check')}</div><div><b>L&amp;F source logic</b><p>Income = Inc 1 + Inc 2. Expense total includes Mortgage, Credit Card, Bank Transfer, Property Fee, Bank Card, and WeChat/Alipay only. Water, electricity, gas, phone, auto, medical, parents, and children remain tracking-only.</p></div><span class="chip">6 included items</span></div>
  <div class="cash-grid"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">The last eight months</h2><p class="panel-sub">Each bar includes a direct data label</p></div><span class="chip">${year}</span></div>${barChart()}</article>
  <article class="panel"><div class="panel-head"><div><h2 class="panel-title">Monthly ledger</h2><p class="panel-sub">Newest first</p></div><span class="chip"><i class="dot"></i>${state.cashflow.length} months</span></div><div class="month-list">${[...state.cashflow].reverse().map(r=>`<div class="month-row"><span class="date">${r.date}</span><span class="in">+${shortMoney(r.income).replace('-','')}</span><span class="out">−${shortMoney(Math.abs(r.expense))}</span><span class="balance">${shortMoney(r.balance)}</span><button class="mini-edit" data-edit-month="${r.id}" aria-label="Edit ${r.date}">${icon('edit')}</button></div>`).join('')}</div></article></div>`;
}

function activityPage(){
  const rows=state.activities.filter(a=>profile==='all'||a.owner===profile).sort((a,b)=>b.date.localeCompare(a.date));
  return `<div class="page-head"><div><p class="eyebrow">Notes from the journey</p><h1>Activity</h1><p>Selected entries translated into English from the source sheets.</p></div><button class="primary-btn" data-add-activity>${icon('plus')} Add entry</button></div>${profileSwitch()}<div style="height:25px"></div><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Money moments</h2><p class="panel-sub">Income, gifts, transfers, and meaningful expenses</p></div><span class="chip">${rows.length} entries</span></div>${rows.length?`<div class="activity-feed">${rows.map(a=>`<div class="activity-item"><div class="activity-icon ${a.amount>=0?'income':''}">${icon(a.amount>=0?'sparkle':'wallet')}</div><div class="activity-copy"><b>${esc(a.name)}</b><small>${a.date} · ${esc(a.owner)} · ${esc(a.category)}</small></div><span class="activity-amount ${a.amount>=0?'income':'expense'}">${a.amount>=0?'+':''}${money(a.amount)}</span><button class="mini-edit" data-edit-activity="${a.id}" aria-label="Edit ${esc(a.name)}">${icon('edit')}</button></div>`).join('')}</div>`:`<div class="empty">${icon('heart')}<h3>No entries yet</h3><p>Add a small note to remember where the money moved.</p></div>`}</article>`;
}

function modalHead(title,sub){return `<div class="modal-head"><div><h2>${title}</h2><p>${sub}</p></div><button type="button" class="modal-close" onclick="this.closest('dialog').close()" aria-label="Close">${icon('close')}</button></div>`}
function wireCancel(form,dlg){const b=form.querySelector('[value="cancel"]');if(b){b.type='button';b.onclick=()=>dlg.close()}}
function openAddChooser(){
  const form=document.querySelector('#editorForm'),dlg=document.querySelector('#editorDialog');dlg.classList.remove('wide');form.innerHTML=`${modalHead('Add a monthly record','Fay and L&F use different source columns and formulas.')}<div class="add-choices"><button type="button" data-choice="fay"><span class="choice-icon">${icon('wallet')}</span><b>Fay asset snapshot</b><small>Bank accounts, stocks, funds, and credit balances.</small><em>${nextAssetMonth()}</em></button><button type="button" data-choice="lf"><span class="choice-icon sage">${icon('cash')}</span><b>L&amp;F cash-flow month</b><small>Two income fields, six calculated expenses, and eight tracking-only fields.</small><em>${nextCashMonth()}</em></button></div><div class="modal-actions"><span class="save-state">Separate source logic</span><button type="button" class="soft-btn" value="cancel">Cancel</button></div>`;form.querySelector('[data-choice="fay"]').onclick=()=>{dlg.close();openSnapshotEditor(nextAssetMonth())};form.querySelector('[data-choice="lf"]').onclick=()=>{dlg.close();openCashEditor('',nextCashMonth())};wireCancel(form,dlg);dlg.showModal();
}
function openAccountEditor(id){
  const item=id?state.accounts.find(a=>a.id===id):{owner:profile==='all'?'Fay':profile,name:'',type:'Cash & Bank',value:''},form=document.querySelector('#editorForm'),dlg=document.querySelector('#editorDialog');dlg.classList.remove('wide');
  form.innerHTML=`${modalHead(id?'Edit account':'New account','Changes save only in this browser until you export a copy.')}<div class="fields"><div class="field"><label>Owner</label><select name="owner"><option ${item.owner==='Fay'?'selected':''}>Fay</option><option ${item.owner==='L&F'?'selected':''}>L&amp;F</option></select></div><div class="field"><label>Type</label><select name="type"><option ${item.type==='Cash & Bank'?'selected':''}>Cash &amp; Bank</option><option ${item.type==='Investment'?'selected':''}>Investment</option><option ${item.type==='Liability'?'selected':''}>Liability</option></select></div><div class="field full"><label>Account name</label><input name="name" value="${esc(item.name)}" required maxlength="60" placeholder="e.g. Savings pocket"></div><div class="field full"><label>Current value (CNY)</label><input name="value" type="number" step="0.01" value="${item.value}" required></div></div><div class="modal-actions">${id?'<button type="button" class="danger-btn" data-delete>Delete account</button>':''}<div class="action-cluster"><button class="soft-btn" value="cancel">Cancel</button><button class="primary-btn" value="save">${icon('check')} Save</button></div></div>`;
  form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),type=d.get('type'),value=Number(d.get('value'));if(id)Object.assign(item,{owner:d.get('owner'),name:d.get('name').trim(),type,value:type==='Liability'?-Math.abs(value):Math.abs(value)});else state.accounts.push({id:uid(),owner:d.get('owner'),name:d.get('name').trim(),type,value:type==='Liability'?-Math.abs(value):Math.abs(value)});dlg.close();save();render()};
  form.querySelector('[data-delete]')?.addEventListener('click',()=>{state.accounts=state.accounts.filter(a=>a.id!==id);dlg.close();save('Account deleted');render()});wireCancel(form,dlg);dlg.showModal();
}
const numberField=(key,label,value,tag='')=>`<div class="field"><label>${label}${tag?` <span class="field-tag ${tag==='tracking'?'muted':''}">${tag}</span>`:''}</label><input type="number" min="0" step="0.01" name="${key}" value="${Math.abs(Number(value||0))}"></div>`;
const lfNumberField=(key,label,route,value,tag)=>`<div class="field"><label>${label} <span class="field-tag ${tag==='tracking'?'muted':''}">${tag}</span></label><small class="source-route">${route}</small><input type="number" min="0" step="0.01" name="${key}" value="${Math.abs(Number(value||0))}"></div>`;
function openSnapshotEditor(date=''){
  const existing=state.snapshots.find(s=>s.date===date),item=existing||{id:uid(),date:date||`${calendarYear}-01`},form=document.querySelector('#editorForm'),dlg=document.querySelector('#editorDialog');dlg.classList.add('wide');
  const fields=keys=>keys.map(k=>numberField(k,SNAP_LABELS[k],item[k])).join('');
  form.innerHTML=`${modalHead(existing?'Edit Fay assets':'Add Fay monthly assets','This form follows the Fay sheet: bank, stock, and credit columns only.')}<div class="fields"><div class="field full"><label>Snapshot month</label><input type="month" name="date" value="${item.date}" required></div></div><div class="form-section"><div class="section-title"><b>Bank &amp; cash</b><span>Included in Bank Total</span></div><div class="fields three-cols">${fields(SNAP_GROUPS.bank)}</div></div><div class="form-section"><div class="section-title"><b>Stocks &amp; funds</b><span>Included in Stock Total</span></div><div class="fields three-cols">${fields(SNAP_GROUPS.stock)}</div></div><div class="form-section"><div class="section-title"><b>Credit balances</b><span>Enter positive balances; saved as negative liabilities</span></div><div class="fields three-cols">${fields(SNAP_GROUPS.credit)}</div></div><div class="formula-preview" id="snapshotPreview"></div><div class="modal-actions">${existing?'<button type="button" class="danger-btn" data-delete>Delete snapshot</button>':''}<div class="action-cluster"><button class="soft-btn" value="cancel">Cancel</button><button class="primary-btn" value="save">${icon('check')} Save Fay snapshot</button></div></div>`;
  const calc=()=>{const d=new FormData(form),s={};[...SNAP_GROUPS.bank,...SNAP_GROUPS.stock].forEach(k=>s[k]=Number(d.get(k)||0));SNAP_GROUPS.credit.forEach(k=>s[k]=-Math.abs(Number(d.get(k)||0)));const p=snapshotParts(s);form.querySelector('#snapshotPreview').innerHTML=`<span><small>Bank Total</small><b>${money(p.bank)}</b></span><i>+</i><span><small>Stock Total</small><b>${money(p.stock)}</b></span><i>+</i><span><small>Credit Total</small><b>${money(p.credit)}</b></span><i>=</i><span class="grand"><small>Net Assets</small><b>${money(p.total)}</b></span>`};form.addEventListener('input',calc);calc();
  form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),record={id:item.id,date:d.get('date')};[...SNAP_GROUPS.bank,...SNAP_GROUPS.stock].forEach(k=>record[k]=Number(d.get(k)||0));SNAP_GROUPS.credit.forEach(k=>record[k]=-Math.abs(Number(d.get(k)||0)));const duplicate=state.snapshots.find(s=>s.date===record.date&&s.id!==record.id);if(duplicate)state.snapshots=state.snapshots.filter(s=>s.id!==duplicate.id);if(existing)Object.assign(existing,record);else state.snapshots.push(record);state.snapshots.sort((a,b)=>a.date.localeCompare(b.date));syncFayAccounts(state.snapshots.at(-1));calendarYear=Number(record.date.slice(0,4));dlg.close();save('Monthly assets saved');render()};
  form.querySelector('[data-delete]')?.addEventListener('click',()=>{state.snapshots=state.snapshots.filter(s=>s.id!==item.id);if(state.snapshots.length)syncFayAccounts(state.snapshots.at(-1));dlg.close();save('Snapshot deleted');render()});wireCancel(form,dlg);dlg.showModal();
}
function openCashEditor(id='',prefillDate=''){
  const item=id?state.cashflow.find(r=>r.id===id):{id:uid(),date:prefillDate,details:{}},d=item.details||{},form=document.querySelector('#editorForm'),dlg=document.querySelector('#editorDialog');dlg.classList.add('wide');
  const inc=[['inc1','Income 1','CMB → HSBC'],['inc2','Income 2','CMB → HSBC']].map(([k,l,r])=>lfNumberField(k,l,r,d[k],'included')).join('');
  const included=[['mortgage','Mortgage','HSBC → CITIC'],['creditCard','Credit Card','HSBC → CMB'],['bankTransfer','Bank Transfer','HSBC → Bank of China'],['propertyFee','Property Fee','HSBC → Shenzhen RCB'],['bankCard','Bank Card','HSBC → CMB · Princess'],['wechat','WeChat / Alipay','HSBC → WeChat / Alipay']].map(([k,l,r])=>lfNumberField(k,l,r,d[k],'included')).join('');
  const tracked=[['water','Water','Bank of China'],['electricity','Electricity','Bank of China'],['gas','Gas','Bank of China · prepaid'],['phone','Phone / Internet','Bank of China debit'],['auto','Auto','Bank of China debit'],['medical','Medical','WeChat · Princess · hidden source column'],['parents','Parents','WeChat · Princess'],['children','Children','Hidden source column']].map(([k,l,r])=>lfNumberField(k,l,r,d[k],'tracking')).join('');
  form.innerHTML=`${modalHead(id?'Edit L&F month':'Add L&F month','This form follows L&F Sheet1, not Fay’s asset snapshot structure.')}<div class="fields"><div class="field full"><label>Month</label><input type="month" name="date" value="${item.date}" required></div></div><div class="form-section"><div class="section-title"><b>Income</b><span>Income Total = Income 1 + Income 2</span></div><div class="fields three-cols">${inc}</div></div><div class="form-section included-section"><div class="section-title"><b>Formula-included expenses</b><span>Expense Total = Mortgage + Credit Card + Bank Transfer + Property Fee + Bank Card + WeChat/Alipay</span></div><div class="fields three-cols">${included}</div></div><div class="form-section tracking-section"><div class="section-title"><b>Tracking only</b><span>Recorded in the source sheet, but excluded from Expense Total and Balance</span></div><div class="fields three-cols">${tracked}</div></div><div class="formula-preview" id="cashPreview"></div><div class="modal-actions">${id?'<button type="button" class="danger-btn" data-delete>Delete month</button>':''}<div class="action-cluster"><button class="soft-btn" value="cancel">Cancel</button><button class="primary-btn" value="save">${icon('check')} Save L&amp;F month</button></div></div>`;
  const calc=()=>{const fd=new FormData(form),date=fd.get('date'),income=Number(fd.get('inc1')||0)+Number(fd.get('inc2')||0),expense=INCLUDED_EXPENSES.reduce((s,k)=>s+Math.abs(Number(fd.get(k)||0)),0),prior=state.cashflow.filter(r=>r.id!==item.id&&r.date<date).sort((a,b)=>a.date.localeCompare(b.date)).at(-1)?.balance||0;form.querySelector('#cashPreview').innerHTML=`<span><small>Prior Balance</small><b>${money(prior)}</b></span><i>+</i><span><small>Income Total</small><b>${money(income)}</b></span><i>−</i><span><small>Expense Total</small><b>${money(expense)}</b></span><i>=</i><span class="grand"><small>Projected Balance</small><b>${money(prior+income-expense)}</b></span>`};form.addEventListener('input',calc);calc();
  form.onsubmit=e=>{e.preventDefault();const fd=new FormData(form),details={inc1:Number(fd.get('inc1')||0),inc2:Number(fd.get('inc2')||0)};INCLUDED_EXPENSES.forEach(k=>details[k]=-Math.abs(Number(fd.get(k)||0)));['water','electricity','gas','phone','auto','medical','parents','children'].forEach(k=>details[k]=Math.abs(Number(fd.get(k)||0)));const record={id:item.id,date:fd.get('date'),details},duplicate=state.cashflow.find(r=>r.date===record.date&&r.id!==record.id);if(duplicate)state.cashflow=state.cashflow.filter(r=>r.id!==duplicate.id);if(id)Object.assign(item,record);else state.cashflow.push(record);dlg.close();save();render()};
  form.querySelector('[data-delete]')?.addEventListener('click',()=>{state.cashflow=state.cashflow.filter(r=>r.id!==item.id);dlg.close();save('Month deleted');render()});wireCancel(form,dlg);dlg.showModal();
}
function openActivityEditor(id){
  const item=id?state.activities.find(a=>a.id===id):{date:new Date().toISOString().slice(0,10),owner:profile==='all'?'Fay':profile,name:'',category:'Expense',amount:''},form=document.querySelector('#editorForm'),dlg=document.querySelector('#editorDialog');dlg.classList.remove('wide');
  form.innerHTML=`${modalHead(id?'Edit entry':'New entry','Keep a simple note with every meaningful move.')}<div class="fields"><div class="field"><label>Date</label><input type="date" name="date" value="${item.date}" required></div><div class="field"><label>Owner</label><select name="owner"><option ${item.owner==='Fay'?'selected':''}>Fay</option><option ${item.owner==='L&F'?'selected':''}>L&amp;F</option></select></div><div class="field full"><label>Note</label><input name="name" value="${esc(item.name)}" required maxlength="80"></div><div class="field"><label>Category</label><select name="category"><option ${item.category==='Income'?'selected':''}>Income</option><option ${item.category==='Expense'?'selected':''}>Expense</option><option ${item.category==='Transfer'?'selected':''}>Transfer</option></select></div><div class="field"><label>Amount (CNY)</label><input type="number" min="0" step="0.01" name="amount" value="${Math.abs(item.amount)}" required></div></div><div class="modal-actions">${id?'<button type="button" class="danger-btn" data-delete>Delete entry</button>':''}<div class="action-cluster"><button class="soft-btn" value="cancel">Cancel</button><button class="primary-btn" value="save">${icon('check')} Save</button></div></div>`;
  form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),cat=d.get('category'),record={date:d.get('date'),owner:d.get('owner'),name:d.get('name').trim(),category:cat,amount:(cat==='Expense'?-1:1)*Math.abs(Number(d.get('amount')))};if(id)Object.assign(item,record);else state.activities.push({id:uid(),...record});dlg.close();save();render()};
  form.querySelector('[data-delete]')?.addEventListener('click',()=>{state.activities=state.activities.filter(a=>a.id!==id);dlg.close();save('Entry deleted');render()});wireCancel(form,dlg);dlg.showModal();
}

function openImport(){
  const f=document.querySelector('#importForm'),dlg=document.querySelector('#importDialog');dlg.classList.remove('wide');
  f.innerHTML=`${modalHead('Import a backup','Bring back a JSON, CSV, or Excel file exported by this dashboard.')}<div class="import-zone">${icon('upload')}<b>Choose your data file</b><p>Importing replaces matching dashboard sections. A JSON backup restores everything.</p><button type="button" class="soft-btn" data-choose>Choose file</button></div><div class="modal-actions"><span class="save-state">Processed only in your browser</span><button class="soft-btn" value="cancel">Cancel</button></div>`;
  f.querySelector('[data-choose]').onclick=()=>document.querySelector('#fileInput').click();wireCancel(f,dlg);dlg.showModal();
}
function toggleExport(){exportOpen=!exportOpen;document.querySelector('.export-menu')?.remove();if(!exportOpen)return;const m=document.createElement('div');m.className='export-menu';m.innerHTML=`<button data-export="xlsx">${icon('file')}<span>Excel workbook<small>Accounts + cash flow + activity</small></span></button><button data-export="json">${icon('download')}<span>JSON backup<small>Best for a full restore</small></span></button><button data-export="csv">${icon('download')}<span>Accounts CSV<small>Simple table format</small></span></button><button data-export="reset">${icon('trash')}<span>Restore source data<small>Clear browser edits</small></span></button>`;document.body.append(m);m.querySelectorAll('[data-export]').forEach(b=>b.onclick=()=>{const a=b.dataset.export;exportOpen=false;m.remove();a==='xlsx'?exportXlsx():a==='json'?exportJson():a==='csv'?exportCsv():resetData()})}
function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function exportJson(){download('fay-lf-assets-backup.json',new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));showToast('JSON backup exported')}
function exportCsv(){const q=v=>`"${String(v).replaceAll('"','""')}"`,rows=[['Owner','Account','Type','Value (CNY)'],...state.accounts.map(a=>[a.owner,a.name,a.type,a.value])];download('fay-lf-accounts.csv',new Blob([rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv;charset=utf-8'}));showToast('Accounts CSV exported')}
function exportXlsx(){
  if(!window.XLSX){exportCsv();showToast('Excel helper unavailable — CSV exported instead');return}
  const wb=XLSX.utils.book_new(),accounts=state.accounts.map(a=>({Owner:a.owner,Account:a.name,Type:a.type,'Value (CNY)':a.value})),assets=state.snapshots.map(s=>{const p=snapshotParts(s);return{Month:s.date,...Object.fromEntries(Object.entries(SNAP_LABELS).map(([k,l])=>[l,s[k]||0])),'Bank Total':p.bank,'Stock Total':p.stock,'Credit Total':p.credit,'Net Assets':p.total}}),flow=state.cashflow.map(r=>({Month:r.date,'Income 1':r.details?.inc1||0,'Income 2':r.details?.inc2||0,Mortgage:r.details?.mortgage||0,'Credit Card':r.details?.creditCard||0,'Bank Transfer':r.details?.bankTransfer||0,'Property Fee':r.details?.propertyFee||0,'Bank Card':r.details?.bankCard||0,'WeChat / Alipay':r.details?.wechat||0,Water:r.details?.water||0,Electricity:r.details?.electricity||0,Gas:r.details?.gas||0,'Phone / Internet':r.details?.phone||0,Auto:r.details?.auto||0,Medical:r.details?.medical||0,Parents:r.details?.parents||0,Children:r.details?.children||0,'Income Total':r.income,'Expense Total':r.expense,'Balance (CNY)':r.balance})),acts=state.activities.map(a=>({Date:a.date,Owner:a.owner,Entry:a.name,Category:a.category,'Amount (CNY)':a.amount}));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(accounts),'Accounts');XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(assets),'Monthly Assets');XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(flow),'Cash Flow');XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(acts),'Activity');XLSX.writeFile(wb,'fay-lf-assets.xlsx');showToast('Excel workbook exported');
}
function resetData(){if(!confirm('Restore the original workbook data and remove browser edits?'))return;state=clone(SEED);recalcCashflow();save('Source data restored');render()}

function csvRows(text){
  const rows=[];let row=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1];if(c==='"'&&quoted&&n==='"'){cell+='"';i++}else if(c==='"'){quoted=!quoted}else if(c===','&&!quoted){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&n==='\n')i++;row.push(cell);if(row.some(x=>x!==''))rows.push(row);row=[];cell=''}else cell+=c}row.push(cell);if(row.some(x=>x!==''))rows.push(row);return rows;
}
async function importFile(file){
  try{
    const ext=file.name.split('.').pop().toLowerCase();
    if(ext==='json'){
      const parsed=JSON.parse(await file.text());if(!Array.isArray(parsed.accounts)||!Array.isArray(parsed.cashflow))throw new Error('This is not a dashboard backup.');state=parsed;
    }else if(ext==='csv'){
      const rows=csvRows(await file.text()),head=rows.shift().map(x=>x.trim().toLowerCase());
      if(head.includes('owner')&&head.includes('account'))state.accounts=rows.map(r=>({id:uid(),owner:r[head.indexOf('owner')],name:r[head.indexOf('account')],type:r[head.indexOf('type')],value:Number(r[head.findIndex(x=>x.startsWith('value'))])||0}));
      else if(head.includes('month')&&head.some(x=>x.startsWith('income')))state.cashflow=rows.map(r=>({id:uid(),date:r[head.indexOf('month')],income:Number(r[head.findIndex(x=>x.startsWith('income'))])||0,expense:-Math.abs(Number(r[head.findIndex(x=>x.startsWith('expense'))])||0)}));
      else throw new Error('CSV headers are not recognized.');
    }else{
      if(!window.XLSX)throw new Error('Excel import needs an internet connection for the file helper.');
      const wb=XLSX.read(await file.arrayBuffer(),{type:'array'}),sheet=n=>wb.Sheets[n]&&XLSX.utils.sheet_to_json(wb.Sheets[n],{defval:''});
      const acc=sheet('Accounts'),assets=sheet('Monthly Assets'),flow=sheet('Cash Flow'),acts=sheet('Activity');
      if(!acc&&!flow&&!assets)throw new Error('Please import a workbook previously exported by this dashboard.');
      if(acc)state.accounts=acc.map(r=>({id:uid(),owner:r.Owner||'Fay',name:r.Account||'Account',type:r.Type||'Cash & Bank',value:Number(r['Value (CNY)'])||0}));
      if(assets)state.snapshots=assets.map(r=>{const s={id:uid(),date:String(r.Month).slice(0,7)};Object.entries(SNAP_LABELS).forEach(([k,l])=>s[k]=Number(r[l])||0);return s});
      if(flow)state.cashflow=flow.map(r=>({id:uid(),date:String(r.Month).slice(0,7),details:{inc1:Number(r['Income 1'])||Number(r['Income (CNY)'])||0,inc2:Number(r['Income 2'])||0,mortgage:r.Mortgage!==''?Number(r.Mortgage)||0:-Math.abs(Number(r['Expense (CNY)'])||0),creditCard:Number(r['Credit Card'])||0,bankTransfer:Number(r['Bank Transfer'])||0,propertyFee:Number(r['Property Fee'])||0,bankCard:Number(r['Bank Card'])||0,wechat:Number(r['WeChat / Alipay'])||0,water:Number(r.Water)||0,electricity:Number(r.Electricity)||0,gas:Number(r.Gas)||0,phone:Number(r['Phone / Internet'])||0,auto:Number(r.Auto)||0,medical:Number(r.Medical)||0,parents:Number(r.Parents)||0,children:Number(r.Children)||0}}));
      if(acts)state.activities=acts.map(r=>({id:uid(),date:String(r.Date).slice(0,10),owner:r.Owner||'Fay',name:r.Entry||'Entry',category:r.Category||'Expense',amount:Number(r['Amount (CNY)'])||0}));
    }
    state.accounts=state.accounts||clone(SEED.accounts);state.snapshots=state.snapshots||clone(SEED.snapshots);state.cashflow=state.cashflow||clone(SEED.cashflow);state.activities=state.activities||clone(SEED.activities);state.fayHistory=state.fayHistory||clone(SEED.fayHistory);state.cashflow.forEach(r=>{if(!r.details)r.details={inc1:Number(r.income||0),mortgage:Number(r.expense||0)}});
    recalcCashflow();save('Import complete');document.querySelector('#importDialog').close();render();
  }catch(err){showToast(err.message||'Could not import this file')}
}

function wirePage(){
  wireProfiles();document.querySelector('[data-add-fay]')?.addEventListener('click',()=>openSnapshotEditor(nextAssetMonth()));document.querySelector('[data-add-lf]')?.addEventListener('click',()=>openCashEditor('',nextCashMonth()));document.querySelectorAll('[data-period]').forEach(b=>b.onclick=()=>{periodMode=b.dataset.period;render()});document.querySelectorAll('[data-category-toggle]').forEach(b=>b.onclick=()=>{const detail=b.parentElement.querySelector('.category-detail'),open=detail.hidden;detail.hidden=!open;b.setAttribute('aria-expanded',String(open));b.classList.toggle('open',open)});document.querySelector('[data-add-account]')?.addEventListener('click',()=>openAccountEditor());document.querySelectorAll('[data-edit-account]').forEach(b=>b.onclick=()=>openAccountEditor(b.dataset.editAccount));
  document.querySelector('[data-add-snapshot]')?.addEventListener('click',()=>openSnapshotEditor(firstMissingMonth()));document.querySelector('[data-add-lf-month]')?.addEventListener('click',()=>openCashEditor('',nextCashMonth()));document.querySelectorAll('[data-calendar-fay]').forEach(b=>b.onclick=()=>openSnapshotEditor(b.dataset.calendarFay));document.querySelectorAll('[data-calendar-lf]').forEach(b=>b.onclick=()=>openCashEditor(b.dataset.calendarLf,b.dataset.date));document.querySelectorAll('[data-year]').forEach(b=>b.onclick=()=>{calendarYear+=Number(b.dataset.year);render()});
  document.querySelector('[data-add-month]')?.addEventListener('click',()=>openCashEditor('',nextCashMonth()));document.querySelectorAll('[data-edit-month]').forEach(b=>b.onclick=()=>openCashEditor(b.dataset.editMonth));
  document.querySelector('[data-add-activity]')?.addEventListener('click',()=>openActivityEditor());document.querySelectorAll('[data-edit-activity]').forEach(b=>b.onclick=()=>openActivityEditor(b.dataset.editActivity));
}
function render(){
  recalcCashflow();renderChrome();const pages={overview:overviewPage,accounts:accountsPage,calendar:calendarPage,cashflow:cashflowPage,activity:activityPage};document.querySelector('#app').innerHTML=pages[view]();wirePage();
}
document.querySelector('#fileInput').addEventListener('change',e=>{const f=e.target.files[0];if(f)importFile(f);e.target.value=''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.export-menu')?.remove();exportOpen=false}});
render();
