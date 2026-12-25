const ts=require('typescript'),fs=require('fs'),assert=require('node:assert/strict'),{DatabaseSync}=require('node:sqlite')
const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync('drizzle/0000_early_patch.sql','utf8'))
let user=null,storage=new Map()
const env={DB:{prepare:q=>({first:()=>sql.prepare(q).get(),bind:(...a)=>({run:()=>({meta:sql.prepare(q).run(...a)})})})},BUCKET:{put:(k,b)=>storage.set(k,{body:b}),get:k=>storage.get(k),delete:async arr=>arr.forEach(k=>storage.delete(k))}}
function load(path){const out={};new Function('exports','require',ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText)(out,id=>id==='cloudflare:workers'?{env}:id.includes('auth')?{getChatGPTUser:async()=>user}:load('app/data.ts'));return out}
const {POST,GET}=load('app/api/catalog/route.ts')
const origin='https://example.org',url=origin+'/api/catalog'
const post=(q='',body='',o=origin)=>POST(new Request(url+q,{method:'POST',headers:{origin:o,'x-nq':'1'},body}))
const read=async()=> (await GET(new Request(url))).json()
;(async()=>{
assert.equal((await post('?claim')).status,401)
user={userId:'owner'}
assert.equal((await post('?claim','','https://other.example')).status,403)
assert.equal((await post('?claim')).status,200)
const {data,revision,admin}=await read();assert(admin);assert.equal(data.items.length,29)
const {renameGroup,options}=load('app/data.ts')
assert.equal(data.items.filter(p=>p.group==='Jute Bags').length,1)
assert.equal(data.items.filter(p=>p.group==='Carry Bags').length,1)
assert.equal(new Set(data.items.map(p=>p.media[0])).size,29)
assert.equal(renameGroup(data,data.groups.indexOf('Jute Bags'),'Jute totes').items.find(p=>p.name==='Jute Bag').group,'Jute totes')
Object.assign(data.items[1],{size:'10 x 12 in, 16 x 18 in',rate:'345.50',showRate:false,info:'Canvas'})
assert.equal(options(data.items[1]).length,2)
Object.assign(data.items[2],{rate:'289',showRate:true})
assert.equal((await post('?upload','unsupported')).status,415)
const {id}=await (await post('?upload',fs.readFileSync('public/bags.webp'))).json()
assert(storage.has(id))
data.items[0].media=[id];data.items[0].visible=false
const save=revision=>post('',JSON.stringify({data,revision}))
assert.equal((await save(revision)).status,200)
assert.equal((await save(revision)).status,409)
user={userId:'other'}
const customer=(await read()).data
assert.equal(customer.items.length,28)
assert(!('rate' in customer.items[0]))
assert.equal(customer.items[0].info,'Canvas')
assert.equal(customer.items[1].rate,'289')
assert.equal((await post('?claim')).status,403)
assert.equal((await post('?upload','x')).status,403)
assert.equal((await GET(new Request(url+'?media='+id))).status,404)
user={userId:'owner'}
assert.equal((await GET(new Request(url+'?media='+id))).status,200)
assert.equal((await read()).data.items[1].rate,'345.50')
data.items.shift()
assert.equal((await save(2)).status,200);assert(!storage.has(id))
console.log('Catalogue access, SQLite, upload, concurrency and deletion checks passed')
})()
