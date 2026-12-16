/* Favour Atane portfolio: interactions. Content is static HTML; this only adds behaviour. */
/* Paste your Formspree form ID here (the part after formspree.io/f/). Empty = form stays hidden and visitors see your email. */
const FORMSPREE_ID = 'xgayzpdn';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const R = document.documentElement;

/* theme */
{const b = $('#thm'); const set = l => {R.classList.toggle('light', l); b.setAttribute('aria-label', l ? 'Switch to dark mode' : 'Switch to light mode'); try { localStorage.setItem('fa-theme', l ? 'light' : 'dark') } catch (e) {}};
 set(R.classList.contains('light')); b.onclick = () => set(!R.classList.contains('light'))}

/* nav */
{const n = $('.pg').dataset.nav; $$('#nv a, #mnav a').forEach(a => { if (a.dataset.n === n || a.dataset.m === n) a.setAttribute('aria-current', 'page') });
 const burger = $('#burger'), mnav = $('#mnav'); burger.onclick = () => { const o = mnav.classList.toggle('open'); burger.setAttribute('aria-expanded', o) }}

/* work filter */
{const flt = $('#flt'), allw = $('#allw'); if (flt && allw) $$('button', flt).forEach(b => b.onclick = () => {
  $$('button', flt).forEach(x => x.setAttribute('aria-pressed', x === b)); const f = b.textContent.trim();
  $$(':scope > *', allw).forEach(c => c.hidden = !(f === 'All' || c.dataset.cat === f)) })}

/* plain ai: read or watch */
const mode = new URLSearchParams(location.search).get('v') === 'watch' ? 'watch' : 'read';
{const tabs = $('#paTabs'); if (tabs) { const set = m => { $$('button', tabs).forEach(b => b.setAttribute('aria-selected', b.dataset.m === m)); $('#paList').hidden = m !== 'read'; $('#paWatch').hidden = m !== 'watch' };
  $$('button', tabs).forEach(b => b.onclick = () => { set(b.dataset.m); history.replaceState(null, '', b.dataset.m === 'watch' ? '?v=watch' : location.pathname) }); set(mode) }}
{const pg = $('.pg'), sw = $('.sw.epsw'); if (sw) { const setEp = m => { if (!$('.pv[data-k=watch]', pg)) m = 'read'; $$('button', sw).forEach(b => b.setAttribute('aria-selected', b.dataset.v === m)); $$('.pv', pg).forEach(p => p.hidden = p.dataset.k !== m); if (m !== 'watch') $$('video', pg).forEach(v => v.pause()) };
  $$('button', sw).forEach(b => b.onclick = () => setEp(b.dataset.v)); setEp(mode) }}

/* contact */
{const f = $('#f'); if (f) {
  const reason = $('#freason'); $$('#reasons button').forEach(b => b.onclick = () => { $$('#reasons button').forEach(x => x.setAttribute('aria-pressed', x === b)); reason.value = b.textContent.trim() });
  if (FORMSPREE_ID) { f.hidden = false; $('#fnoform').hidden = true; f.action = 'https://formspree.io/f/' + FORMSPREE_ID;
    f.addEventListener('submit', async e => { e.preventDefault(); const st = $('#fst'), btn = $('button[type=submit]', f); btn.disabled = true; st.className = 'fst'; st.textContent = 'Sending...';
      try { const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
        if (r.ok) { f.reset(); st.className = 'fst ok'; st.textContent = 'Thank you. Your message has been sent, and I will reply by email.' } else throw 0 }
      catch (x) { st.className = 'fst err'; st.textContent = 'That did not send. Please email me at atane.favvy1@gmail.com instead.' }
      btn.disabled = false }) } } }

/* menu extraction demo */
if (document.getElementById('demo')) {
/* demo */
const steps=['1. Upload','2. Read','3. Extract','4. Match','5. Review'];
const rows=[['Jollof rice & chicken','Main','4500'],['Goat pepper soup','Soup','3800'],['Fried plantain','Side','1500'],['Star Lager 60cl','Beer','1800'],['Gulder 60cl','Beer','1700'],['Hennesy VS (shot)','Spirit','5000'],['House red, glass','Wine','3000']];
const match=[['Star Lager 60cl','Star',.98],['Gulder 60cl','Gulder',1],['Hennesy VS (shot)','Hennessy V.S',.93],['House red, glass','no brand found',.41]];
const n=x=>'₦'+Number(x).toLocaleString('en-NG');
const P=[
()=>`<div class="oh"><span>upload</span><span>sales rep app</span></div><div class="file"><span class="fi"></span><div style="flex:1"><div>courtyard_menu.jpg</div><div class="thm">phone photo · 2.1 MB</div><div class="prog"><i></i></div></div></div><p>A rep photographs the menu at the venue. Photos, scans and PDFs all come in the same way.</p><p class="why">Menus never arrive in one format, so the pipeline can't assume one.</p>`,
()=>`<div class="oh"><span>OCR</span><span>10 lines</span></div><pre class="raw">THE COURTYARD GRILL
Kitchen
Jollof rice &amp; chicken ....... 4,500
Goat pepper soup ............ 3,800
Fried plantain .............. 1,500
Bar
Star Lager 60cl ............. 1,800
Gulder 60cl ................. 1,700
Hennesy VS (shot) ........... 5,000
House red, glass ............ 3,000</pre><p class="why">OCR gives text, not meaning. "Hennesy" is misspelt on the menu itself.</p>`,
()=>`<div class="oh"><span>LLM extraction</span><span>7 items</span></div>${rows.map((r,i)=>`<div class="r" style="animation-delay:${i*50}ms"><span>${r[0]}</span><small>${r[1]}</small><span class="p">${n(r[2])}</span></div>`).join('')}<p class="why">The model only extracts. It copies what it sees and doesn't guess brands.</p>`,
()=>`<div class="oh"><span>brand matching in code</span><span>accept at 0.90+</span></div>${match.map((m,i)=>`<div class="c ${m[2]<.9?'low':''}" style="animation-delay:${i*60}ms"><span>${m[0]}<br><small>${m[1]}</small></span><span class="bar"><i style="width:${m[2]*100}%"></i></span><span class="v">${m[2].toFixed(2)}</span></div>`).join('')}<p class="why">The typo still resolves to Hennessy V.S, and a weak match can't slip through.</p>`,
()=>`<div class="oh"><span>review and store</span><span>done</span></div><div class="ok">6 rows saved with venue, item, price and brand</div><div class="flag">1 row sent to a person<br><span class="thm">"House red, glass" · best match 0.41</span></div><div class="ok">Dashboard updates by venue and brand</div><p class="why">People only check what the system isn't sure about.</p>`];
const demo=document.getElementById('demo'),out=document.getElementById('out'),tabs=document.getElementById('tabs'),play=document.getElementById('play');
tabs.innerHTML=steps.map((t,i)=>`<button type="button" role="tab" aria-selected="${i===0}">${t}</button>`).join('');
let cur=0,timer=null;
const go=i=>{cur=(i+steps.length)%steps.length;demo.dataset.step=cur;out.innerHTML=P[cur]();tabs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===cur))};
const stop=()=>{clearInterval(timer);timer=null;play.textContent='Play'};
tabs.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{stop();go(j)});
document.getElementById('prev').onclick=()=>{stop();go(cur-1)};
document.getElementById('next').onclick=()=>{stop();go(cur+1)};
play.onclick=()=>{if(timer){stop();return}play.textContent='Pause';if(cur===steps.length-1)go(0);timer=setInterval(()=>{if(cur===steps.length-1){stop();return}go(cur+1)},2600)};
go(0);
}

/* case study simulations */
/* v9 simulations: click-through demos on sample data, one per case study */
const s_tb=(h,rows)=>`<div class="st" style="--c:${h.length}"><div class="sr0">${h.map(x=>`<b>${x}</b>`).join('')}</div>${rows.map((r,i)=>`<div class="sr1 ${r.k||''}" style="animation-delay:${i*90}ms">${r.v.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</div>`;
const s_R=(v,k)=>({v,k});
const s_code=t=>`<pre class="raw">${t}</pre>`;
const s_ok=t=>`<div class="ok">✓ ${t}</div>`;
const s_fl=t=>`<div class="flag">${t}</div>`;
const s_kp=a=>`<div class="kp">${a.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
const s_doc=(h,ls)=>`<div class="sdoc"><h5>${h}</h5>${ls.map(l=>`<p>${l}</p>`).join('')}</div>`;
const s_chat=a=>`<div class="sch">${a.map((m,i)=>`<div class="${m[0]}" style="animation-delay:${i*250}ms">${m[1]}</div>`).join('')}</div>`;
const s_bars=a=>`<div class="sbars">${a.map(x=>`<div><span>${x[0]}</span><div class="bt"><i style="width:${x[1]}%"></i></div><b>${x[2]}</b></div>`).join('')}</div>`;

const SIM={
payroll:{title:'One pay week, start to finish',steps:[
{t:'Land',i:s_tb(['Source table','Rows'],[s_R(['employees','70,412']),s_R(['pay_lines','1,912,604']),s_R(['timesheets','11,804,227'])]),o:s_code('fivetran sync   pay week 32\nstatus          complete\nlanded in       SNOWFLAKE.STAGING\nduration        14 min'),w:'Fivetran lands the week in staging. Nothing is reportable yet.'},
{t:'Check',i:s_tb(['UAT check','Result'],[s_R(['Row count vs last week','+0.4%'],'good'),s_R(['Employee IDs present','all rows'],'good'),s_R(['Duplicate pay lines','none'],'good'),s_R(['Hours over 84 in a week','3 rows'],'bad')]),o:s_fl('3 rows fail a rule. The load is held in the UAT layer.'),w:'Every load is tested before anyone downstream can see it.'},
{t:'Hold',i:s_tb(['Employee','Site','Hours'],[s_R(['E-20931','North 4','96.5'],'bad'),s_R(['E-44120','Harbour','91.0'],'bad'),s_R(['E-08817','Central','88.0'],'bad')]),o:s_fl('Held, not promoted. The source team is asked to confirm these hours.')+s_ok('Confirmed and corrected. Re-run passes.'),w:'A bad load never reaches a pay report. It waits here until it is fixed.'},
{t:'Promote',i:s_code('PR #418  promote pay week 32\nreviewer  BI team (other squad)\nstatus    approved'),o:s_code('dbt build\n  stg_pay_lines ........ ok\n  dim_employee ......... ok\n  dim_site ............. ok\n  fct_pay_week ......... ok'),w:'Promotion goes through a Git review by another BI team, then dbt builds the models.'},
{t:'Report',i:s_tb(['Site','Staff','Hours'],[s_R(['North 4','4,210','168,330']),s_R(['Harbour','3,980','159,104']),s_R(['Central','5,102','201,877'])]),o:s_ok('Finance, HR and BI read the same checked numbers.'),w:'Reports read clean fact and dimension views, not a 13-table join.'}]},
'reporting-agent':{title:'The monthly report, generated',steps:[
{t:'Ask',i:s_chat([['me','Build the November report for the leadership pack.']]),o:s_code('agent   reporting-agent\ntask    monthly report, November\nsource  governed tables in Snowflake'),w:'One request starts it. No one pulls data by hand.'},
{t:'Pull',i:s_code('select site, month,\n  sum(hours) hours,\n  sum(overtime_hours) ot\nfrom gold.fct_hours\nwhere month = \'2026-11\'\ngroup by 1, 2;'),o:s_tb(['Site','Hours','Overtime'],[s_R(['North 4','168,330','6.1%']),s_R(['Harbour','159,104','4.8%']),s_R(['Central','201,877','7.4%'],'bad')]),w:'It reads the same governed tables as the dashboards, so the numbers match.'},
{t:'Build',i:s_kp([['529k','hours worked'],['6.2%','overtime'],['+1.1 pts','vs October']]),o:s_bars([['North 4',61,'6.1%'],['Harbour',48,'4.8%'],['Central',74,'7.4%']]),w:'Each section is built from the data: headline figures, charts, notes.'},
{t:'Format',i:s_doc('November report',['1. Headlines','2. Hours by site','3. Overtime watch','4. Notes for leadership']),o:s_ok('Laid out in the house format, ready to share.'),w:'Formatting was half the old two weeks. Now it is part of the run.'},
{t:'Deliver',i:s_bars([['Before',100,'about 2 weeks'],['After',2,'2 minutes']]),o:s_ok('Sent to stakeholders.'),w:'The report that took about two weeks is ready in minutes.'}]},
'research-warehouse':{title:'A researcher\'s question, answered',steps:[
{t:'Sources',i:s_tb(['Source','Example row'],[s_R(['Lab A sheet','E.coli, Lab-A, 12/03/24']),s_R(['Lab B system','Escherichia coli | LAB B | 2024-03-12']),s_R(['Specimen log','SP-1182, stool, 2024-03-11'])]),o:s_fl('Same organism, three spellings, three date formats.'),w:'Ten sources. Any cross-source question meant fixing data by hand.'},
{t:'Bronze',i:s_code('bronze.lab_a_raw        2,140 rows\nbronze.lab_b_raw        3,905 rows\nbronze.specimens_raw    8,331 rows'),o:s_ok('Raw copies kept exactly as they arrived.'),w:'Bronze keeps the original, so anything can be traced back.'},
{t:'Silver',i:s_tb(['Organism','Lab','Date'],[s_R(['Escherichia coli','Lab A','2024-03-12'],'good'),s_R(['Escherichia coli','Lab B','2024-03-12'],'good')]),o:s_tb(['Lab','Head','Valid from','Valid to'],[s_R(['Lab B','Dr. A','2021-01-01','2024-06-30']),s_R(['Lab B','Dr. O','2024-07-01','current'],'good')]),w:'Names and dates are cleaned, and history is kept instead of overwritten.'},
{t:'Gold',i:s_code('gold.fct_isolates\ngold.dim_organism\ngold.dim_lab\ngold.dim_date'),o:s_ok('Analysis-ready tables with validation passed.'),w:'Gold is what researchers and the dashboard read.'},
{t:'Ask',i:s_chat([['me','Which labs isolated E. coli in 2024?']]),o:s_bars([['Lab A',80,'41'],['Lab B',62,'32'],['Lab D',27,'14']]),w:'Answered on demand, instead of a month or more of reconciling.'}]},
'azure-sales':{title:'From spreadsheets to the first warehouse',steps:[
{t:'Sources',i:s_tb(['Where','What'],[s_R(['SQL Server (on-prem)','orders, customers']),s_R(['Excel','stock counts, kept by hand']),s_R(['SharePoint','supplier list, price changes'])]),o:s_fl('No CRM or ERP. Stock lives in a spreadsheet someone updates on Fridays.'),w:'A young sales business with its data in three places.'},
{t:'Store',i:s_code('landing/sqlserver/orders/2026-12-01.parquet\nlanding/excel/stock/2026-12-01.csv\nlanding/sharepoint/suppliers/2026-12-01.json'),o:s_ok('Raw copies stored in Azure first.'),w:'ELT: store everything first, untouched.'},
{t:'Transform',i:s_code('orders = spark.read.parquet(".../orders")\nstock  = spark.read.csv(".../stock", header=True)\nstock  = stock.withColumn("sku", upper(trim("sku")))\nsales  = orders.join(stock, "sku", "left")'),o:s_tb(['SKU','Sold','In stock'],[s_R(['RICE-50KG','120','34']),s_R(['OIL-5L','88','6'],'bad'),s_R(['SUGAR-1KG','240','410'])]),w:'Loaded and transformed in Azure Databricks with Python and SQL.'},
{t:'Warehouse',i:s_code('dw.fct_sales\ndw.fct_stock_snapshot\ndw.dim_product\ndw.dim_customer\ndw.dim_supplier'),o:s_ok('Sales, stock and inventory in one Azure SQL warehouse.'),w:'One place the business can trust.'},
{t:'Use',i:s_chat([['me','What is about to run out?']]),o:s_tb(['Product','Days of stock left'],[s_R(['OIL-5L','2'],'bad'),s_R(['RICE-50KG','8']),s_R(['SUGAR-1KG','51'],'good')]),w:'Questions that used to mean a spreadsheet hunt. Work in progress.'}]},
scheduling:{title:'An overtime alert, as it happens',steps:[
{t:'Shifts',i:s_tb(['Officer','Site','Shift'],[s_R(['Officer 114','Mall East','Mon 06:00 to 18:00']),s_R(['Officer 114','Mall East','Tue 06:00 to 18:00']),s_R(['Officer 207','Port Gate','Mon 18:00 to 06:00'])]),o:s_code('source   WinTeam (workforce system)\nsync     Fivetran, every 15 min'),w:'Shifts are scheduled in WinTeam.'},
{t:'Land',i:s_code('bronze.winteam_shifts       +1,204 rows\nbronze.winteam_officers     +3 rows'),o:s_ok('Landed in Snowflake bronze.'),w:'Fivetran brings changes into Snowflake.'},
{t:'Reshape',i:s_code('-- redefined with CoCo\nselect officer_id, week,\n  sum(hours) hours\nfrom silver.shifts\ngroup by 1, 2;'),o:s_tb(['Officer','Week','Hours'],[s_R(['Officer 114','W50','36']),s_R(['Officer 207','W50','24']),s_R(['Officer 331','W50','38'])]),w:'Silver and gold layers turn raw shifts into hours per officer per week.'},
{t:'Alert',i:s_tb(['Officer','Hours','Scheduled next'],[s_R(['Officer 114','36','+12 h tomorrow'],'bad'),s_R(['Officer 331','38','+0 h'])]),o:s_fl('Officer 114 will reach 48 hours. Swap the Wednesday shift?'),w:'The agent flags high overtime before it happens, not at payroll.'},
{t:'Release',i:`<div class="envs"><span>Dev</span><span>Test</span><span class="on">Prod</span></div>`,o:s_ok('Change tested in dev and test, then released to prod.'),w:'Every change moves through three environments.'}]},
invoice:{title:'Three invoices, matched',steps:[
{t:'Arrive',i:s_doc('Invoice INV-7781',['Supplier: Example Supplies Ltd','Item: Printer toner x 50','Unit price: 18,000','Total: 900,000']),o:s_code('inbox   3 new invoices\nfiles   INV-7781.pdf  INV-7782.pdf  INV-7790.pdf'),w:'Invoices arrive by email or upload.'},
{t:'Read',i:s_doc('Invoice INV-7781',['Supplier: Example Supplies Ltd','Item: Printer toner x 50','Unit price: 18,000']),o:s_tb(['Field','Read as'],[s_R(['PO number','PO-3310']),s_R(['Quantity','50']),s_R(['Unit price','18,000'])]),w:'OCR reads the fields.'},
{t:'Match',i:s_tb(['','Invoice','Order','Goods note'],[s_R(['Qty','50','50','48'],'bad'),s_R(['Price','18,000','18,000','']),s_R(['PO','PO-3310','PO-3310','PO-3310'],'good')]),o:s_fl('Invoiced 50, received 48.'),w:'Code checks invoice, order and goods note line by line.'},
{t:'Decide',i:s_tb(['Invoice','Result'],[s_R(['INV-7782','approved'],'good'),s_R(['INV-7790','approved'],'good'),s_R(['INV-7781','to a person'],'bad')]),o:s_ok('2 of 3 approved with no one touching them.'),w:'Only the real mismatch goes to a person.'},
{t:'Notify',i:s_doc('Approval needed: INV-7781',['Received 48, invoiced 50.','Approve 48 or ask for a credit note?']),o:s_ok('Approver picks an option from the email.'),w:'The person sees exactly what is wrong and decides.'}]},
'weather-traffic':{title:'Live events meeting history',steps:[
{t:'Stream',i:s_code('{"type":"traffic","road":"A1","speed_kmh":18,"ts":"07:42:10"}\n{"type":"weather","area":"Zone 3","rain_mm":6.2,"ts":"07:42:11"}\n{"type":"traffic","road":"B7","speed_kmh":52,"ts":"07:42:11"}'),o:s_code('event hubs   ~1,400 events / min'),w:'Live public APIs send weather and traffic events into Event Hubs.'},
{t:'Process',i:s_code('events.groupBy(window("ts","5 min"), "road")\n      .agg(avg("speed_kmh"))'),o:s_tb(['Road','Avg speed','Rain'],[s_R(['A1','18 km/h','6.2 mm'],'bad'),s_R(['B7','52 km/h','0.4 mm'])]),w:'Databricks structured streaming summarises every five minutes.'},
{t:'History',i:s_code('batch   government records\nyears   2019 to 2025\ntable   delta.history_road_delays'),o:s_tb(['Road','Usual 07:45 speed'],[s_R(['A1','41 km/h']),s_R(['B7','55 km/h'])]),w:'The batch lane keeps the history needed to plan.'},
{t:'Merge',i:s_code('MERGE INTO delta.road_status\nUSING live_5min\nON road AND window'),o:s_ok('Live and history in one Delta Lake table.'),w:'Lambda architecture: both lanes meet in Delta Lake.'},
{t:'Plan',i:s_bars([['A1',82,'high delay risk'],['B7',14,'normal']]),o:s_fl('A1 is running at less than half its usual speed in rain. Reroute.'),w:'Power BI shows where to plan around.'}]},
proposal:{title:'A conversation becomes a deck',steps:[
{t:'Brief',i:s_chat([['you','We need a proposal for a hospital records clean-up. Six weeks, two sites.'],['me','Any must-haves?'],['you','Data protection, and training for staff.']]),o:s_code('channel   Open WebUI\nhanded to orchestrator'),w:'The conversation is the brief.'},
{t:'Route',i:s_code('orchestrator\n  -> analyst agent     requirements\n  -> proposal writer   sections\n  -> CV specialist     team'),o:s_ok('Three specialists start at once.'),w:'The orchestrator in n8n splits the work.'},
{t:'Work',i:s_tb(['Agent','Output'],[s_R(['Analyst','8 requirements, 2 risks']),s_R(['Writer','approach, timeline, pricing notes']),s_R(['CV specialist','3 best-fit people'])]),o:s_doc('Requirements',['Data protection compliant','Two sites, six weeks','Staff training included']),w:'The writer reuses past templates through retrieval.'},
{t:'Build',i:s_code('slides  1 title\n        2 understanding\n        3 approach\n        4 timeline\n        5 team\n        6 commercials'),o:s_ok('Assembled into one deck.'),w:'The builder puts their work together.'},
{t:'Deck',i:`<div class="sdeck"><div><b>Records clean-up</b><span>Proposal</span></div><div><b>Approach</b><span>Audit, clean, train</span></div><div><b>Timeline</b><span>6 weeks, 2 sites</span></div></div>`,o:s_ok('A PPTX deck ready for review.'),w:'A person reviews before it goes out.'}]},
'career-agent':{title:'One morning run',steps:[
{t:'Collect',i:s_code('boards scanned   86\nfeeds read       16\nnew postings     212'),o:s_tb(['Role','Where'],[s_R(['Analytics engineer','Remote, EMEA']),s_R(['Data analyst','Onsite, US only']),s_R(['AI automation engineer','Remote, worldwide'])]),w:'Every morning it collects new postings.'},
{t:'Gate',i:s_tb(['Role','Eligible?'],[s_R(['Analytics engineer','yes'],'good'),s_R(['Data analyst','no: US work permit'],'bad'),s_R(['AI automation engineer','yes'],'good')]),o:s_ok('Roles I cannot take are dropped, no exceptions.'),w:'Eligibility is a hard gate, before any scoring.'},
{t:'Score',i:s_bars([['AI automation engineer',88,'88'],['Analytics engineer',74,'74']]),o:s_code('weights  skills, seniority, tools, location'),w:'The rest are scored for fit, 0 to 100.'},
{t:'Tailor',i:s_doc('CV, AI automation engineer',['Summary rewritten for the role','Keywords: n8n, agents, Python','ATS check: passed']),o:s_doc('Cover letter',['Opens with why this team','Two matched projects']),w:'The best fits get a tailored CV and letter.'},
{t:'Approve',i:s_fl('Waiting for my yes.'),o:s_ok('Nothing is sent without my approval. Everything is logged.'),w:'I stay in charge of every application.'}]},
'audit-drafter':{title:'Test results into a draft report',steps:[
{t:'Results',i:s_tb(['Control','Tested','Exceptions'],[s_R(['Access reviews','25','0'],'good'),s_R(['Vendor payments','40','3'],'bad'),s_R(['Leave approvals','30','1'],'bad')]),o:s_code('workpapers   3 files\nexceptions   4'),w:'Audit test results and workpapers go in.'},
{t:'Pick',i:s_code('n8n\n  read results\n  keep exceptions\n  group by control'),o:s_tb(['Finding','Control'],[s_R(['F1','Vendor payments']),s_R(['F2','Leave approvals'])]),w:'n8n picks out what needs a finding.'},
{t:'Draft',i:s_doc('F1. Vendor payments',['Condition: 3 of 40 paid without a second approval.','Criteria: payments over the limit need two approvers.','Risk: unauthorised payments.','Recommendation: enforce two-step approval in the system.']),o:s_ok('Drafted finding by finding.'),w:'Each finding follows the audit structure.'},
{t:'Word',i:s_code('python-docx\n  report.docx\n  sections  4\n  findings  2'),o:s_ok('A real Word file in the house template.'),w:'Auditors work in Word, so the draft is a Word file.'},
{t:'Edit',i:s_doc('F1. Vendor payments',['Condition: 3 of 40 payments, total 4.2M, paid without a second approval.']),o:s_ok('Auditor edits are read back into the system.'),w:'People make the final call. The system learns their edits.'}]}
};
const simHTML=id=>{const s=SIM[id];if(!s)return'';return `<div class="demo sim" data-sim="${id}" data-step="0"><div class="dh"><b>${s.title}</b><small>Simulation with sample data. Not the client's system.</small></div>
<div class="seg" role="tablist" aria-label="Steps">${s.steps.map((x,i)=>`<button type="button" role="tab" aria-selected="${!i}">${i+1}. ${x.t}</button>`).join('')}</div>
<div class="dg"><div class="out"><div class="oh"><span>Goes in</span></div><div class="si"></div></div><div class="out"><div class="oh"><span>Comes out</span></div><div class="so"></div><div class="why"></div></div></div>
<div class="df"><small>Names and figures are examples.</small><div><button type="button" data-a="-1" aria-label="Previous step">Back</button><button type="button" data-a="play">Play</button><button type="button" data-a="1" aria-label="Next step">Next</button></div></div></div>`};
const simGo=(el,i)=>{const s=SIM[el.dataset.sim],n=s.steps.length;i=(i+n)%n;el.dataset.step=i;const st=s.steps[i];
el.querySelector('.si').innerHTML=st.i;el.querySelector('.so').innerHTML=st.o;el.querySelector('.why').textContent=st.w;
el.querySelectorAll('.seg button').forEach((b,k)=>b.setAttribute('aria-selected',k===i))};
const simStop=el=>{clearInterval(el._t);el._t=null;el.querySelector('[data-a=play]').textContent='Play'};
const simInit=()=>document.querySelectorAll('.sim').forEach(el=>{simGo(el,0);
el.querySelectorAll('.seg button').forEach((b,k)=>b.onclick=()=>{simStop(el);simGo(el,k)});
el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='play'){if(el._t)return simStop(el);b.textContent='Pause';el._t=setInterval(()=>simGo(el,+el.dataset.step+1),3200)}else{simStop(el);simGo(el,+el.dataset.step+ +a)}})});

simInit();

/* youtube player */
{const d = $('#ytd'), f = $('.ytf', d); const close = () => { f.innerHTML = ''; d.close() };
 $$('[data-yt]').forEach(b => b.onclick = () => { d.classList.toggle('short', !!b.dataset.short);
   f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; d.showModal() });
 $('#ytx').onclick = close; d.addEventListener('close', () => f.innerHTML = ''); d.addEventListener('click', e => { if (e.target === d) close() })}

/* gallery */
{const gal = $('#gal'); if (gal) { const step = d => { const f = $('figure', gal); gal.scrollBy({ left: d * (f.offsetWidth + 14), behavior: 'smooth' }) };
  $('#gPrev').onclick = () => step(-1); $('#gNext').onclick = () => step(1);
  gal.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) } }) }}

/* one-pager lightbox */
{const box = $('#opBox'); if (box) { const cl = () => { box.hidden = true; $('#opOpen').focus() };
  $('#opOpen').onclick = () => { box.hidden = false; $('#opClose').focus() }; $('#opClose').onclick = cl;
  box.addEventListener('click', e => { if (e.target === box) cl() }); document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) cl() }) }}

/* motion: reveal on scroll, and respect reduced motion */
if (matchMedia('(prefers-reduced-motion: reduce)').matches) $$('svg').forEach(s => s.pauseAnimations && s.pauseAnimations());
else if ('IntersectionObserver' in window) {
  const SEL = '.sh,.cd,.li,.blk,.lc,.ab>*,.pai,.cta,.demo,.hsf,.figs>div,.gal figure,.ar,.tl>div,.steps>div,.rv9,.art>*,.vid,.out3>div,.lcs>div,.phm';
  R.classList.add('srj');
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { rootMargin: '0px 0px -8% 0px' });
  $$(SEL, $('main')).forEach(el => { el.classList.add('sr'); el.style.setProperty('--d', Math.min([...el.parentElement.children].indexOf(el), 5) * 70 + 'ms'); io.observe(el) });
}
