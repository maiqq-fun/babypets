// Isolated game rules, no remote calls or real accounts.
const assert=require('node:assert/strict');
const B=require('../mockback').make();
require('../seed')(B);
const S=B.STORE;
function request(action,fields={},expected=true){
  const r=B.__api(JSON.stringify({action,playerId:'p1',houseId:'h1',pw:'1234',...fields}));
  assert.equal(r.ok,expected,action+' '+r.error);
  return expected?r.data:r.error;
}
for(const floor of [1,2]){
  const key=floor===1?'toys':'toys2';
  const original=JSON.stringify(S.houses.h1[key]);
  const toyId=request('placeToy',{floor,item:'duck'}).id;
  assert(request('moveToy',{floor,toyId,x:301,y:942,flip:true}));
  const placed=S.houses.h1[key].find(t=>t.id===toyId);
  assert(placed.flip&&placed.x===301&&placed.y===942);
  request('removeToy',{floor,toyId});
  assert.equal(request('moveToy',{floor,toyId,x:20}),false);
  assert.equal(JSON.stringify(S.houses.h1[key]),original);
}
assert.match(request('farmHarvest',{i:0},false),/成熟/);
S.houses.h1.farm.p[0].at-=5*3600e3;
assert.equal(request('farmHarvest',{i:0}).c,'tomato');
assert.match(request('farmHarvest',{i:0},false),/空/);
assert(request('innCollect').coins>0);
assert.equal(request('innCollect').coins,0);
S.pets.pet1.lastFed=0;
const feed=()=>request('feedPets',{petIds:['pet1','pet2']}).fed.join();
assert.equal(feed(),'咪咪');assert.equal(feed(),'');
assert.match(request('jobApply',{petId:'pet2'},false),/自己家/);
const job={postId:'post',petId:'pet1'};
S.meta.jobs={id:'jobs',posts:[{id:'post',open:Date.now()-1000,close:Date.now()+60000,apps:[]}]};
assert.equal(request('jobApply',job).n,1);
assert.equal(request('jobApply',job).already,1);
assert.equal(S.meta.jobs.posts[0].apps.length,1);
assert(request('jobCancel',job));
assert.equal(S.meta.jobs.posts[0].apps.length,0);
S.houses.shop2={id:'shop2',kind:'shop',stock:[{id:'stock',item:'ball',t:'toy'}],
  cons:[{id:'sale',pid:'p2',item:'bb1_01',p:200}]};
assert.equal(request('shopBuy',{stockId:'stock'}).item,'ball');
assert.equal(request('shopBuy',{stockId:'stock'}).again,1);
assert.match(request('consBuy',{id:'sale',p:100},false),/改了價/);
assert.equal(request('consBuy',{id:'sale',p:200}).item,'bb1_01');
assert.match(request('consBuy',{id:'sale',p:200},false),/買走/);
assert.equal(Object.values(S.letters).filter(l=>l.to==='p2'&&l.coins===200).length,1);
const player=structuredClone(S.players.p1);
player.game.bag.duck=2;
request('savePlayer',{player});
assert.equal(S.players.p1.game.bag.duck,2);
assert.equal(S.players.p1.houseId,'h1');
const state=request('getState');
assert.equal(state.player.game.bag.duck,2);
S.meta.rank={id:'rank',wk:state.rank.wk,s:{coin:{p1:40,p2:80}}};
assert.equal(request('getState').rank.s.coin.map(x=>x.id).join(),'p2,p1');
console.log('PASS player actions');
