// Exercise the standalone build with a minimal DOM in Node.
const assert=require('node:assert/strict'),vm=require('node:vm');
const page=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const elements={};
function element(id){
 return elements[id]??={selectedIndex:0,value: id==='time'?18:0,innerHTML:'',
  setAttribute(k,v){this[k]=v}, insertAdjacentHTML(_,html){this.innerHTML+=html}};
}
const env={document:{getElementById:element,documentElement:{}},window:{},assert,clearInterval};
vm.runInNewContext(page.split('<script>')[1].split('</script>')[0]+`
assert.equal(lang,'en');
assert.equal($('lang').value,'en');
for (const row of Object.values(messages)){
 assert.equal(row.length,4);
 if(Array.isArray(row[0]))assert(row.every(a=>a.length===row[0].length));
}
for(let n=0;n<presets.length;n++){
 choose(n);
 $('mode').selectedIndex=1;
 $('time').value=13;
 for(const code of ['fr','nl','vi','en']){
  $('lang').onchange({target:{value:code}});
  assert.equal(document.documentElement.lang,code);
  assert.equal($('scenario').selectedIndex,n);
  assert.equal($('mode').selectedIndex,1);
  assert.equal($('time').value,13);
  assert.deepEqual(p,presets[n]);
  assert($('metrics').innerHTML.includes(pct(simulate(p)[13].success)));
  assert(!/undefined|NaN|\{rate\}/.test($('lesson').textContent+$('metrics').innerHTML+$('advice').textContent));
 }
}
$('r0').oninput({target:{value:'31'}});
$('lang').onchange({target:{value:'nl'}});
assert.equal($('r0').value,31);
assert.equal($('scenario').selectedIndex,7);
assert.equal($('question').textContent,'Wie kan van koers veranderen?');
assert.equal(fmt(12.3),'12,3');
`,env);
console.log('Pass: 7 scenarios × 4 languages, default, custom settings and decimal formatting.');
