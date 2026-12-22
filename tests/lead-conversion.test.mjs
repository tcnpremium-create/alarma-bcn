import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trackSavedLead } from '../src/lib/analytics.js';

test('only one consented form_success for a new saved lead, with no row identifier', () => {
  const events=[];
  let analytics=false;
  globalThis.window={location:{pathname:'/'},gtag:(...args)=>events.push(args)};
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>JSON.stringify({analytics})}});
  try {
    const row={success:true,saved:true,id:'local-1',duplicate:false,notification:'sent'};
    assert.equal(trackSavedLead(row),false);
    analytics=true;
    for(const override of [{saved:false},{duplicate:true},{id:null},{degraded:true},{success:false},{is_test:true},{duplicate:undefined}])
      assert.equal(trackSavedLead({...row,...override}),false);
    assert.equal(trackSavedLead(row,{form_name:'local',email:'private@example.invalid'}),true);
    assert.equal(trackSavedLead({...row}),false);
    assert.deepEqual(events.map(x=>x[1]),['form_success']);
    assert.doesNotMatch(JSON.stringify(events),/local-1|private@/);
    assert.equal(trackSavedLead({...row,id:'local-2',notification:'failed'}),true);
  } finally { delete globalThis.window;delete globalThis.localStorage; }
});
