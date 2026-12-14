#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const AUD='https://s0h0.github.io/lernwelt/', VERSION=2;
function issue(privateKey,challenge,days=7,now=Math.floor(Date.now()/1000)){
 if(!/^[A-Za-z0-9_-]{43}$/.test(challenge)||!Number.isInteger(days)||days<1||days>30)throw Error('Invalid challenge or lifetime');
 const claims={purpose:'lernwelt-analytics-pilot',aud:AUD,challenge,id:crypto.randomBytes(16).toString('base64url'),version:VERSION,iat:now,exp:now+days*86400};
 const body=Buffer.from(JSON.stringify(claims)).toString('base64url');
 const sig=crypto.sign('sha256',Buffer.from(body),{key:privateKey,dsaEncoding:'ieee-p1363'}).toString('base64url');
 return {token:body+'.'+sig,id:claims.id,expires:new Date(claims.exp*1000).toISOString()};
}
function outsideRepo(p){const dir=path.resolve(__dirname,'..'), target=path.resolve(p);if(target===dir||target.startsWith(dir+path.sep))throw Error('Store private keys outside repository');return target}
if(require.main===module){
 try{const [cmd,file,challenge,days]=process.argv.slice(2);if(!file)throw Error('Usage: keygen PRIVATE.pem | issue PRIVATE.pem CHALLENGE [DAYS]');
 const target=outsideRepo(file);
 if(cmd==='keygen'){const {privateKey,publicKey}=crypto.generateKeyPairSync('ec',{namedCurve:'prime256v1'});fs.writeFileSync(target,privateKey.export({type:'pkcs8',format:'pem'}),{mode:0o600,flag:'wx'});console.log(JSON.stringify(publicKey.export({format:'jwk'}),null,2))}
 else if(cmd==='issue'){const key=crypto.createPrivateKey(fs.readFileSync(target));if(key.asymmetricKeyType!=='ec'||key.asymmetricKeyDetails?.namedCurve!=='prime256v1')throw Error('Expected P-256 key');console.log(JSON.stringify(issue(key,challenge,days===undefined?7:Number(days)),null,2))}
 else throw Error('Unknown command');
 }catch(e){console.error(e.message);process.exitCode=1}
}
module.exports={issue,AUD,VERSION};
