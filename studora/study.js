const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s),root=document.documentElement
function pick(key,n){
 const buttons=all('[data-select="'+key+'"] button')
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
 if(key==='lang'){
 root.lang=n?'en':'id'
 document.title='Studora · '+(n?'UI/UX case study':'Studi kasus UI/UX')+' — Andika Firmansyah'
 all('[data-alt]').forEach(el=>{
 const im=el.querySelector("img"),alt=el.dataset.alt.split('|')[n]
 im.alt=alt;el.setAttribute('aria-label',(n?'Enlarge · ':'Perbesar · ')+alt)
 if(!im.dataset.shot)return
 im.orig??=im.src
 let next=n?(typeof embeds!=='undefined'?embeds[im.dataset.shot]:'assets/en-'+im.dataset.shot+'.webp'):im.orig
 if(im.getAttribute('src')!==next)im.src=next
 })
 }else{
 const stage=one('#'+key);[...stage.children].forEach((a,i)=>a.hidden=i!==n)
 }
}
let preferred='id';try{preferred=localStorage.getItem('portfolio.language')||'id'}catch{}
all('[data-select]').forEach(group=>{
 const key=group.dataset.select
 ;[...group.children].forEach((b,i)=>b.onclick=()=>{
 pick(key,i)
 if(key==='lang'){try{const u=new URL(location.href);u.searchParams.set('lang',root.lang);history.replaceState(null,'',u)}catch{}}
 })
 pick(key,key==='lang'&&(new URLSearchParams(location.search).get('lang')||preferred)==='en'?1:0)
})
const dlg=one('dialog'),preview=dlg.querySelector('img')
all('.shot').forEach(btn=>btn.onclick=()=>{
 const img=btn.querySelector('img')
 preview.src=img.src;preview.alt=img.alt;dlg.classList.toggle('portrait',img.naturalWidth<img.naturalHeight);dlg.showModal();dlg.scrollTop=0;dlg.scrollLeft=0
})
dlg.onclick=ev=>{if(ev.target===preview&&!dlg.classList.contains('portrait'))dlg.classList.toggle('zoomed');else dlg.close()}
dlg.onclose=()=>dlg.classList.remove('zoomed')
const scrollProgress=()=>one('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight))+')'
addEventListener('scroll',scrollProgress,{passive:true});scrollProgress()
