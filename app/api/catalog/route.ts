import {env} from 'cloudflare:workers'
import {getChatGPTUser} from '../../chatgpt-auth'
import {initial,type Data,upgrade,publicItem} from '../../data'
export const dynamic='force-dynamic'
const json=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private,no-store'}})
const key=/^[a-f0-9-]{36}\.(webp|mp4)$/
async function session(){
 const user=await getChatGPTUser()
 const row=await env.DB!.prepare('SELECT * FROM catalog WHERE id=1').first<{owner:string,revision:number,data:string}>()
 const admin=!!user&&row?.owner===user.userId
 const data:Data=upgrade(row?JSON.parse(row.data):initial)
 return {data,admin,user,row}
}
export async function GET(req:Request){
 const {data,admin,user,row}=await session()
 const id=new URL(req.url).searchParams.get('media')
 if(id){
 if(!key.test(id)||(!admin&&!data.items.some(p=>p.visible&&p.media.includes(id))))return json({},404)
 const obj=await env.BUCKET!.get(id)
 if(!obj)return json({},404)
 return new Response(obj.body,{headers:{'Content-Type':id.endsWith('mp4')?'video/mp4':'image/webp','X-Content-Type-Options':'nosniff','Cache-Control':'private,max-age=600'}})
 }
 if(!admin)return json({data:{...data,items:data.items.filter(p=>p.visible).map(publicItem)},admin:false,setup:!!user&&!row,revision:row?.revision??0})
 return json({data,admin,setup:!!user&&!row,revision:row?.revision??0})
}
export async function POST(req:Request){
 const u=new URL(req.url)
 if(req.headers.get('origin')!==u.origin||req.headers.get('x-nq')!=='1')return json({},403)
 const {user,row,admin,data}=await session()
 if(!user)return json({},401)
 if(u.searchParams.has('claim')&&!row){
 const r=await env.DB!.prepare('INSERT OR IGNORE INTO catalog(id,owner,revision,data) VALUES(1,?,1,?)').bind(user.userId,JSON.stringify(upgrade(initial))).run()
 return json({},r.meta.changes?200:409)
 }
 if(!admin||!row)return json({},403)
 if(u.searchParams.has('upload')){
 if(Number(req.headers.get('content-length'))>12582912)return json({},413)
 const b=await req.arrayBuffer(),at=(n:number)=>String.fromCharCode(...new Uint8Array(b.slice(n,n+4)))
 if(b.byteLength>12582912)return json({},413)
 const ext=at(0)==='RIFF'&&at(8)==='WEBP'?'webp':at(4)==='ftyp'&&req.headers.get('content-type')==='video/mp4'?'mp4':''
 if(!ext)return json({},415)
 const id=crypto.randomUUID()+'.'+ext
 await env.BUCKET!.put(id,b)
 return json({id})
 }
 const body=await req.text()
 if(new TextEncoder().encode(body).length>1500000)return json({},413)
 const {data:next,revision}:{data:Data,revision:number}=JSON.parse(body)
 if(!next||!Array.isArray(next.items)||!Array.isArray(next.groups)||!next.groups.length||!next.groups.every(g=>typeof g==='string'&&g.trim())||typeof next.title!=='string'||typeof next.intro!=='string'||next.items.some(p=>![p.id,p.code,p.name,p.info,p.stock].every(v=>typeof v==='string')||!p.name.trim()||!p.code.trim()||!next.groups.includes(p.group)||typeof p.visible!=='boolean'||typeof p.feature!=='boolean'||!Array.isArray(p.media)||p.media.length>12||p.media.some(m=>!key.test(m)&&!/^sample([0-9]|1[0-9]|2[0-8])$/.test(m)))||new Set(next.items.map(i=>i.code.toUpperCase())).size!==next.items.length)return json({},400)
 if(new Set(next.groups.map(g=>g.toLowerCase().trim())).size!==next.groups.length||next.groups.some(g=>g.trim().toLowerCase()==='all')||next.items.some(p=>
    (p.size!==undefined&&typeof p.size!=='string')||
    (p.rate!==undefined&&(typeof p.rate!=='string'||(p.rate!==''&&!/^\d{1,9}(\.\d{1,2})?$/.test(p.rate))))||
    (p.showRate!==undefined&&typeof p.showRate!=='boolean')))return json({},400)
 const r=await env.DB!.prepare('UPDATE catalog SET data=?,revision=revision+1 WHERE id=1 AND revision=? AND owner=?').bind(JSON.stringify(next),revision,user.userId).run()
 if(!r.meta.changes)return json({},409)
 const keep=new Set(next.items.flatMap(p=>p.media))
 const remove=data.items.flatMap(p=>p.media).filter(m=>key.test(m)&&!keep.has(m))
 if(remove.length)await env.BUCKET!.delete(remove).catch(()=>{})
 return json({revision:revision+1})
}
