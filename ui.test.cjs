const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class El{
constructor(id=''){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.events={};this.dataset={};this.style={};this.hidden=false;this.children=[];this.disabled=false;this.checked=false;this.files=[];this.parent=null;this._elems={};this.elements=new Proxy(this._elems,{get:(t,k)=>k==='namedItem'?(n=>this.elements[n]):t[k]||(t[k]=new El(String(k)))});const set=new Set();this.classList={add:k=>set.add(k),remove:k=>set.delete(k),toggle:(k,v)=>v?set.add(k):set.delete(k)}}
addEventListener(k,f){this.events[k]=f}replaceChildren(){this.children=[];this.innerHTML=''}showModal(){this.open=true}close(){this.open=false}reset(){}querySelector(){return new El()}append(x){this.children.push(x)}click(){return this.events.click?.({target:this})}closest(){return this.parent||this}setAttribute(){}focus(){}
}
const nodes={},html=fs.readFileSync('index.html','utf8');for(const m of html.matchAll(/\bid="([^"]+)"/g))nodes[m[1]]=new El(m[1]);
const get=id=>nodes[id]||(nodes[id]=new El(id));get('equipment-filter').value='all';get('rest-seconds').value='90';get('food-mode').value='total';
let storage={},requests=[],responseText='复盘建议：先核对饮食记录。';
const ctx=vm.createContext({document:{getElementById:get,querySelectorAll:()=>[],createElement:()=>new El()},localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},window:{scrollTo:()=>{}},history:{replaceState:()=>{}},location:{hash:''},navigator:{clipboard:{writeText:async()=>{}}},Date,URL,Blob,AbortController,Event:class{},FormData:class{constructor(form){return Object.entries(form._elems).map(([k,e])=>[k,e.value])[Symbol.iterator]()}},setTimeout:()=>1,clearTimeout:()=>{},setInterval:()=>1,clearInterval:()=>{},confirm:()=>true,fetch:async(u,o)=>{requests.push(JSON.parse(o.body));return{ok:true,json:async()=>({choices:[{message:{content:responseText}}]})}}});
for(const f of ['data.js','core.js','app.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const call=async(id,event='click')=>{const el=get(id);return await el.events[event]?.({target:el,preventDefault(){}})};
(async()=>{
for(const [k,v]of Object.entries({height:'175',weight:'70',age:'24',sex:'male',activity:'1.2',delta:'200',goal:'gain',level:'beginner'}))get('profile-form').elements[k].value=v;
await call('profile-form','submit');assert(vm.runInContext('state.profile.height',ctx)===175);
get('food-form').elements.name.value='测试午餐';get('food-form').elements.meal.value='午餐';get('food-kcal').value='1000';get('food-protein').value='30';await call('food-form','submit');
get('activity-form').elements.name.value='力量训练';get('activity-form').elements.kcal.value='200';get('activity-form').elements.minutes.value='45';await call('activity-form','submit');
get('energy-form').elements.mode.value='total';get('energy-form').elements.total.value='2200';get('energy-form').elements.baseline.value='';await call('energy-form','submit');
assert.equal(vm.runInContext('energy().total',ctx),2200);assert.equal(vm.runInContext('energy().balance',ctx),-1200);assert.equal(vm.runInContext('day().foods.length',ctx),1);
vm.runInContext("setTask('plan')",ctx);get('ai-json').value='{"title":"器械方案","exercises":[{"id":"chestmachine","sets":2,"reps":10,"rest":90}]}';await call('parse-ai');assert(get('ai-preview').innerHTML.includes('坐姿器械推胸'));await call('apply-ai-plan');assert.equal(vm.runInContext('day().workout[0].exerciseId',ctx),'chestmachine');
get('api-endpoint').value='https://example.invalid/v1/chat/completions';get('api-model').value='mock-model';get('api-key').value='SECRET_TEST_KEY';vm.runInContext("setTask('review')",ctx);await call('run-ai');assert.equal(get('ai-output').textContent,responseText);assert.equal(requests.length,1);assert(requests[0].messages[1].content.includes('"total":2200'));assert(!JSON.stringify(storage).includes('SECRET_TEST_KEY'));
responseText='{"title":"错误","exercises":[{"id":"未知","sets":2,"reps":10,"rest":90}]}';vm.runInContext("setTask('plan')",ctx);await call('run-ai');assert(get('ai-output').textContent.includes('未完成'));assert.equal(vm.runInContext('pending',ctx),null);
const before=vm.runInContext('JSON.stringify(state)',ctx);await call('demo');assert.equal(vm.runInContext('demo',ctx),true);await call('exit-demo');assert.equal(vm.runInContext('JSON.stringify(state)',ctx),before);
console.log('PASS · 实际UI处理器：档案、食物、活动、总消耗不重复计数、AI草案采用、模拟模型上下文、密钥不落盘、错误输出阻断、示例退出恢复。');
})().catch(e=>{console.error(e);process.exitCode=1});

