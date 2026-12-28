const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path');const dist=path.resolve(__dirname,'../dist')+'/';
function context(saved){const elements={},storage=saved||{};function el(){return {innerHTML:'',textContent:'',value:'',style:{},dataset:{},classList:{toggle(){},add(){}},querySelector(){return null},querySelectorAll(){return []},scrollIntoView(){},focus(){},showModal(){},close(){},click(){}}}const c={console,Date,JSON,Math,Set,Map,Blob,URL,setTimeout,alert(){},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},document:{getElementById:id=>elements[id]??=el(),querySelectorAll:()=>[],querySelector:()=>null,createElement:()=>el()},window:{scrollTo(){}}};vm.createContext(c);for(const f of ['assessment-engine.js','catalog.js','curriculum-data.js','app.js','curriculum-ui.js','study-plan.js','exercise-first.js'])vm.runInContext(fs.readFileSync(dist+f,'utf8'),c);return {c,elements,storage}}

const siteBase=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../site.config.json'),'utf8')).url.replace(/\/$/,'');
const {c,elements}=context();const attributes=[];const canonical={href:''};const graph={textContent:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'WebPage',url:'https://book-keeping-practice.mossyelf3.chatgpt.site/'}]})};
c.document.head={querySelector(sel){if(sel==='link[rel="canonical"]')return canonical;if(sel==='script[type="application/ld+json"]')return graph;const m=sel.match(/meta\[(name|property)="([^"]+)"\]/);return m?attributes.find(x=>x.attrs[m[1]]===m[2])||null:null},appendChild(node){attributes.push(node)}};
c.document.createElement=()=>({attrs:{},setAttribute(k,v){this.attrs[k]=v},appendChild(){},className:'',textContent:''});
c.document.body={dataset:{discoveryRoute:'question',question:'extra-14'},classList:{toggle(){}}};const listeners={};c.document.addEventListener=(n,fn)=>listeners[n]=fn;
c.window.location=new URL(siteBase+'/practice/uscpa-e14.html?utm_source=google&utm_medium=cpc&utm_campaign=far');const analyticsCalls=[];c.window.minaTrack=(...args)=>analyticsCalls.push(args);const forbidden=[];c.window.gtag=(...args)=>forbidden.push(args);c.window.dataLayer=[];const historyCalls=[];c.history={replaceState(a,b,url){historyCalls.push(url)}};c.navigator={};c.URLSearchParams=URLSearchParams;
vm.runInContext(fs.readFileSync(dist+'discovery-config.js','utf8'),c);vm.runInContext(fs.readFileSync(dist+'discovery.js','utf8'),c);
vm.runInContext(`
if(exam!=='uscpa'||queue.length!==1||queue[0].id!=='extra-14')throw Error('direct practice URL hydration');
const before=state.log.length;answer(queue[0].answer);answer(queue[0].answer);if(state.log.length!==before+1)throw Error('duplicate answer');
position=queue.length;renderQuestion();renderQuestion();
if(window.dataLayer.length!==0)throw Error('learner history escaped into dataLayer');
navigate('profile');
`,c);
assert(canonical.href.endsWith('/author.html'));assert(historyCalls.at(-1).includes('utm_campaign=far'));
const link={href:siteBase+'/?exam=nissho'};listeners.click({target:{closest:()=>link}});assert(new URL(link.href).searchParams.get('utm_source')==='google');assert(new URL(link.href).searchParams.get('exam')==='nissho');
assert.deepEqual(analyticsCalls.map(x=>x[0]),['practice_start','practice_complete']);
assert(analyticsCalls.every(x=>x.length===1),'Never send question ID, scores, counts, answers, exam or unit');
assert.strictEqual(forbidden.length,0);
listeners.click({target:{closest:()=>null}});
c.window.ILMastroLearningEvents.track('learning_start','course_exercise','PRIVATE_EXERCISE_ID');
c.window.ILMastroLearningEvents.track('learning_complete','mock_exam','PRIVATE_EXAM_ID');
assert.deepEqual(analyticsCalls.map(x=>x[0]),['practice_start','practice_complete','practice_start','practice_complete']);
assert(!JSON.stringify(analyticsCalls).includes('PRIVATE_'));
assert.strictEqual(c.window.dataLayer.length,0);
console.log('PASS: direct question hydration, duplicate answer and completion prevention, metadata and campaign preservation; coarse events only, zero legacy/learner-history dispatch.');
