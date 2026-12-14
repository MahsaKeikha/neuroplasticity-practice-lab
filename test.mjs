// No network, accounts or browser storage. Exercise the embedded script with a minimal DOM.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8')
const script=html.split('<script>')[1].split('</script>')[0]
class Element {
 set value(v){this._value=String(v)}
 get value(){return this._value}
 constructor(){this.children=[];this.value='';this.innerHTML='';this.style={setProperty(){}};this.maxLength=350}
 append(el){this.children.push(el)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this[k]=v}
 querySelector(){return new Element()}
 showModal(){this.open=true}
 close(){this.open=false}
 click(){this.onclick()}
 reset(){}
 setCustomValidity(){}
 focus(){}
}
const nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element()]))
const saved=new Map()
const context=vm.createContext({
 document:{getElementById:id=>nodes.get(id),createElement:()=>new Element(),querySelectorAll:()=>[]},
 location:{hash:''},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},
 confirm:()=>true,clearInterval,setInterval,assert
})
vm.runInContext(script,context)
vm.runInContext(`
assert.equal($('days').children.length,30)
assert.equal($('loops').children.length,3)
assert.equal(savedSize(),0)
function savedSize(){return state.loops.filter(Boolean).length}
$('secondary').click()
$('form').onsubmit({preventDefault(){}})
assert.equal(savedSize(),1)
assert.equal(remaining,180)
$('clock').click();assert.ok(interval);$('clock').click();assert.equal(interval,null)
$('act').click()
assert.equal(chapterCount(0),1)
assert.equal($('percent').textContent,'3%')
assert.equal(validated(JSON.parse(localStorage.getItem(key))).days[0],1)
$('secondary').click();assert.equal(state.days[0],2)
$('secondary').click();assert.equal(state.days[0],0)
select(1);log(1);assert.equal(chapterCount(0),0)
state.start=dateNumber()-15
assert.equal(today(),15)
select(15);$('secondary').click();$('form').onsubmit({preventDefault(){}})
log(1);assert.equal(chapterCount(1),1)
assert.throws(()=>validated({...state,days:[0]}))
assert.throws(()=>validated({...state,loops:[null,null,null]}))
assert.throws(()=>validated({...state,loops:[{...state.loops[0],minutes:10},state.loops[1],null]}))
select(29);assert.equal($('forward').disabled,true)
$('clear').click();assert.equal(state.start,null);assert.equal(savedSize(),0)
`,context)
console.log('Practice journal state checks passed')
