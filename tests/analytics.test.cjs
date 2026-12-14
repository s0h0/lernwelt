'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {configured,decision,allowedBy,CONFIG}=require('../core/analytics.js');
const cfg=require('../core/analytics-config.json'),signals={dnt:false,gpc:false,online:true,secure:true,production:true};
const yes={version:cfg.consentVersion,choice:'yes',parentConfirmed:true,at:'2026-12-14T08:00:00Z'};
test('embedded configuration matches documented JSON',()=>assert.deepEqual(CONFIG,cfg));
test('only explicit current adult consent enables statistics',()=>{assert.equal(configured(cfg),true);assert.equal(allowedBy(cfg,decision(JSON.stringify(yes),cfg),signals),true);for(const r of [null,{...yes,choice:'no'},{...yes,parentConfirmed:false},{...yes,version:2},{...yes,at:'invalid'}])assert.equal(allowedBy(cfg,decision(JSON.stringify(r),cfg),signals),false)});
test('kill switch, wrong endpoint and privacy signals block',()=>{assert.equal(allowedBy({...cfg,enabled:false},yes,signals),false);assert.equal(allowedBy({...cfg,scriptUrl:'https://example.com/script.js'},yes,signals),false);for(const s of [{dnt:true},{gpc:true},{online:false},{secure:false},{production:false}])assert.equal(allowedBy(cfg,yes,{...signals,...s}),false)});
test('DNT requires explicit site exception, GPC and refusal always win',()=>{const dnt={...signals,dnt:true},exception={...yes,dntException:true};assert.equal(allowedBy(cfg,yes,dnt),false);assert.equal(allowedBy(cfg,exception,dnt),true);assert.equal(allowedBy(cfg,{...exception,choice:'no'},dnt),false);assert.equal(allowedBy(cfg,exception,{...dnt,gpc:true}),false)});
test('invalid or legacy storage rejected',()=>{for(const r of ['invalid','{}','null',JSON.stringify({version:1,choice:'yes'}),JSON.stringify({version:2,choice:'yes',token:'old'})])assert.equal(decision(r,cfg),null)});
test('source parses',()=>new vm.Script(fs.readFileSync(require.resolve('../core/analytics.js'),'utf8')));

test('first visit preloads local SDK; consent enables events; withdrawal blocks send',async()=>{
 const src=fs.readFileSync(require.resolve('../core/analytics.js'),'utf8'),nodes={},writes=[],store=new Map(),listeners={};
 function el(tag){return {tag,style:{},dataset:{},children:[],open:false,append(...x){this.children.push(...x);for(const n of x)if(n&&n.tag==='script')writes.push(n)},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},addEventListener(){},showModal(){this.open=true},close(){this.open=false},remove(){}}}
 const body=el('body'),head=el('head'),d={currentScript:{src:'https://s0h0.github.io/lernwelt/core/analytics.js',dataset:{module:'portal'}},readyState:'complete',body,head,visibilityState:'visible',createElement:el,createTextNode:t=>t,addEventListener(){}};
 const w={navigator:{onLine:true},isSecureContext:true,location:{hostname:'s0h0.github.io'},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},addEventListener:(k,fn)=>listeners[k]=fn};
 vm.runInNewContext(src,{window:w,document:d,URL,fetch:async()=>({ok:true,json:async()=>cfg}),setInterval:()=>1,clearInterval(){}});
 assert.equal(body.children.find(e=>e.tag==='dialog').open,true,'prompt opens immediately');
 assert.equal(body.children.find(e=>e.tag==='dialog').children.find(e=>e.tag==='div').children[0].disabled,false);
 await new Promise(resolve=>setImmediate(resolve));
 const dlg=body.children.find(e=>e.tag==='dialog');assert.equal(dlg.open,true);assert.equal(writes.length,1);
 assert.match(writes[0].src,/^https:\/\/s0h0\.github\.io\/lernwelt\/assets\/umami-tracker\.js/);assert.equal(writes[0].dataset.autoTrack,'false');assert.equal(w.lernweltBeforeSend('event',{}),false);const buttons=dlg.children.find(e=>e.tag==='div').children;buttons[1].onclick();assert.equal(writes.length,1);assert.equal(w.LernweltAnalytics.isEnabled(),false);
 buttons[0].onclick();assert.equal(writes.length,1);assert.equal(w.LernweltAnalytics.isEnabled(),true);
 let sends=0;w.umami={track:fn=>{fn({screen:'100x100',language:'de'});sends++}};writes[0].onload();assert.ok(sends>0);
 buttons[1].onclick();const n=sends;assert.equal(w.LernweltAnalytics.event('quiz_completed'),false);assert.equal(w.lernweltBeforeSend('event',{}),false);assert.equal(sends,n);
});

test('prompt remains accessible with privacy signals or configuration outage; tracking remains off',async()=>{
 const src=fs.readFileSync(require.resolve('../core/analytics.js'),'utf8');
 for(const failure of ['dnt','gpc','offline']){
  function el(tag){return {tag,style:{},dataset:{},children:[],open:false,append(...x){this.children.push(...x)},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},addEventListener(){},showModal(){this.open=true},close(){this.open=false}}}
  const body=el('body'),head=el('head'),d={currentScript:{src:'https://s0h0.github.io/lernwelt/core/analytics.js?v=2026.12.14.2',dataset:{module:'portal'}},readyState:'complete',body,head,createElement:el,createTextNode:t=>t,addEventListener(){}};
  const w={navigator:{onLine:failure!=='offline',doNotTrack:failure==='dnt'?'1':'0',globalPrivacyControl:failure==='gpc'},isSecureContext:true,location:{hostname:'s0h0.github.io',href:'https://s0h0.github.io/lernwelt/'},localStorage:{getItem:()=>null,setItem(){}},addEventListener(){}};
  vm.runInNewContext(src,{window:w,document:d,URL,fetch:async()=>{throw Error('config must not be fetched')},setInterval:()=>1,clearInterval(){}});
  await new Promise(resolve=>setImmediate(resolve));
  const dlg=body.children.find(e=>e.tag==='dialog');assert.equal(dlg.open,true);assert.equal(dlg.children.find(e=>e.tag==='div').children[0].disabled,false);dlg.children.find(e=>e.tag==='div').children[0].onclick();assert.equal(dlg.open,false);assert.equal(head.children.length,1);assert.equal(w.LernweltAnalytics.isEnabled(),false);
 }
});

test('accept enables preloaded SDK without configuration fetch and closes forced dialog',async()=>{
 const src=fs.readFileSync(require.resolve('../core/analytics.js'),'utf8'),store=new Map();
 function el(tag){return {tag,style:{},dataset:{},children:[],open:false,append(...x){this.children.push(...x)},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},addEventListener(){},showModal(){this.open=true},close(){this.open=false}}}
 const body=el('body'),head=el('head'),d={currentScript:{src:'https://s0h0.github.io/lernwelt/core/analytics.js?v=2026.12.14.4',dataset:{module:'portal'}},readyState:'complete',body,head,createElement:el,createTextNode:t=>t,addEventListener(){}};
 const w={navigator:{onLine:true,doNotTrack:'1'},isSecureContext:true,location:{hostname:'s0h0.github.io',href:'https://s0h0.github.io/lernwelt/?privacy=1'},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},addEventListener(){}};
 let fetchCount=0;
 vm.runInNewContext(src,{window:w,document:d,URL,fetch:()=>{fetchCount++;throw Error('unexpected config request')},setInterval:()=>1,clearInterval(){}});
 const dlg=body.children.find(e=>e.tag==='dialog');assert.equal(dlg.open,true);
 dlg.children.find(e=>e.tag==='div').children[0].onclick();
 assert.equal(dlg.open,false);assert.equal(JSON.parse(store.get('lernwelt.analytics.consent.v3')).choice,'yes');assert.equal(JSON.parse(store.get('lernwelt.analytics.consent.v3')).dntException,true);assert.equal(head.children.length,1);assert.equal(head.children[0].dataset.doNotTrack,'false');assert.equal(w.LernweltAnalytics.isEnabled(),true);assert.equal(fetchCount,0);
 await new Promise(resolve=>setImmediate(resolve));assert.equal(dlg.open,false);
});
