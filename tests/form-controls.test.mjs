import test from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../api/lead.js';
import { createGuard } from '../api/_lib/lead-guard.js';
import { createMailer } from '../api/_lib/mailer.js';
import { isCronOrAdmin } from '../api/_lib/auth.js';
const env = { VERCEL:'1', VERCEL_ENV:'production' };
function request(extra={}, ip='192.0.2.1') {
  return {method:'POST', headers:{origin:'https://www.alarmasenbarcelona.com',
    'x-vercel-forwarded-for':ip, 'content-type':'application/json; charset=utf-8'},
    body:{nombre:'Formulario local', telefono:'600123456',email:'local@example.invalid',...extra}};
}
const response = () => ({setHeader(){},status(n){ this.code=n;return this; },json(o){this.data=o;}});
test('reject invalid fields, mail routing fields, header injection and automation',()=>{
  for (const extra of [{email:['a']},{to:'x'},{from:'x'},{cc:'x'},{bcc:'x'},{html:'x'},
    {website:'robot'},{nombre:'a\r\nb'},{mensaje:'a'.repeat(4001)},{email:'a,b@example.invalid'}]){
    assert.equal(createGuard()(request(extra),env),400);
  }
  for(const origin of [undefined, 'https://example.invalid','null']){
    const req=request();req.headers.origin=origin;
    assert.equal(createGuard()(req,env),403);
  }
  const req=request();req.headers['content-type']='text/plain';
  assert.equal(createGuard()(req,env),415);
});
test('per-client and runtime limits reset; untrusted forwarding header ignored',()=>{
  let t=0; const guard=createGuard({now:()=>t,sourceMax:1,totalMax:2});
  const req=request();assert.equal(guard(req,env),0);
  req.headers['x-forwarded-for']='192.0.2.20';assert.equal(guard(req,env),429);
  assert.equal(guard(request({},'192.0.2.2'),env),0);
  assert.equal(guard(request({},'192.0.2.3'),env),429);
  t=60000;assert.equal(guard(req,env),0);
});
test('shared threshold and count failure block before delivery',async()=>{
  for(const [result,code] of [[{count:60},429],[{error:{}},503]]){
    const res=response();
    await createHandler({db:{countSince:async()=>result},mailer:{},env})(request(),res);
    assert.equal(res.code,code);assert.equal(res.data.saved,false);
  }
});
test('offline submission retained without credentials; no unverified recipients',async()=>{
  let stored;
  const db={countSince:async()=>({count:0}),findRecentDuplicate:async()=>({data:null}),
    insert:async row=>({data:stored={...row,id:1}}),update:async(id,patch)=>{Object.assign(stored,patch);return {}}};
  const res=response();
  const mailer=createMailer({});
  await createHandler({db,mailer,env})(request(),res);
  assert.equal(res.code,200);assert.equal(res.data.saved,true);
  assert.equal(stored.notif_status,'failed');assert.equal(res.data.confirmation,'skipped');
  assert.equal((await mailer.send({to:'local@example.invalid'})).error,'recipient_or_subject_blocked');
});
test('cron requires actual authorization',()=>{
  assert.equal(isCronOrAdmin({headers:{authorization:'Bearer offline'}},{CRON_SECRET:'offline'}).ok,true);
  assert.equal(isCronOrAdmin({headers:{}},{}).ok,false);
});
