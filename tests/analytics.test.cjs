'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {configured,decision,allowedBy}=require('../core/analytics.js');
const cfg=require('../core/analytics-config.json'),signals={dnt:false,gpc:false,online:true,secure:true,production:true};
const yes={version:cfg.consentVersion,choice:'yes',parentConfirmed:true,at:'2026-12-14T08:00:00Z'};
test('only explicit current adult consent enables statistics',()=>{assert.equal(configured(cfg),true);assert.equal(allowedBy(cfg,decision(JSON.stringify(yes),cfg),signals),true);for(const r of [null,{...yes,choice:'no'},{...yes,parentConfirmed:false},{...yes,version:2},{...yes,at:'invalid'}])assert.equal(allowedBy(cfg,decision(JSON.stringify(r),cfg),signals),false)});
test('kill switch, wrong endpoint and privacy signals block',()=>{assert.equal(allowedBy({...cfg,enabled:false},yes,signals),false);assert.equal(allowedBy({...cfg,scriptUrl:'https://example.com/script.js'},yes,signals),false);for(const s of [{dnt:true},{gpc:true},{online:false},{secure:false},{production:false}])assert.equal(allowedBy(cfg,yes,{...signals,...s}),false)});
test('invalid or legacy storage rejected',()=>{for(const r of ['invalid','{}','null',JSON.stringify({version:1,choice:'yes'}),JSON.stringify({version:2,choice:'yes',token:'old'})])assert.equal(decision(r,cfg),null)});
test('source parses',()=>new vm.Script(fs.readFileSync(require.resolve('../core/analytics.js'),'utf8')));
