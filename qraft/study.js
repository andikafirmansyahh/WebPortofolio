const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s)
let region=2
const lang=()=>document.documentElement.lang
function choose(n){
 region=n
 all('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pick===region))
 const wrong=n===2,box=one('.outcome')
 box.classList.toggle('wrong',wrong)
 const id=lang()==='id'
 const line=wrong?(id?'Kode ini membuka peta. Coba nomor 1 atau 3 untuk mendaftar.':'This code leads to the map. Try 1 or 3 to register.'):(id?'Jalur /daftar cocok. Tinjau alamat lengkap sebelum membuat ulang QR.':'The /daftar path matches. Review the full URL before rebuilding the code.')
 box.innerHTML='<b>0'+n+' · '+(wrong?(id?'Lokasi':'Map'):(id?'Pendaftaran':'Registration'))+'</b>'+line
}
function language(next){
 document.documentElement.lang=next
 all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===next))
 choose(region)
}
all('[data-lang]').forEach(el=>el.onclick=()=>language(el.dataset.lang))
all('[data-pick]').forEach(el=>el.onclick=()=>choose(+el.dataset.pick))
function pane(el){
 const parent=el.parentElement,stage=one('#'+parent.dataset.for)
 stage.classList.add('chosen')
 ;[...parent.children].forEach(b=>b.setAttribute('aria-pressed',el===b))
 ;[...stage.children].forEach(b=>b.hidden=b.dataset.pane!==el.dataset.tab)
}
all('[data-tab]').forEach(el=>el.onclick=()=>pane(el))
pane(one('[data-for="steps"] [data-tab="1"]'))
let preferred='id';try{preferred=localStorage.getItem('portfolio.language')||'id'}catch{};language((new URLSearchParams(location.search).get('lang')||preferred)==='en'?'en':'id')
const dlg=one('dialog')
all('.stage img,.phones img,.report img,.poster img,.intro .device img').forEach(el=>{
 el.tabIndex=0
 el.setAttribute('role','button')
 el.setAttribute('aria-label','Perbesar / Enlarge · '+el.alt)
 el.onclick=()=>{const pic=one('dialog img');pic.src=el.src;pic.alt=el.alt;pic.classList.toggle('portrait',el.naturalWidth<el.naturalHeight);dlg.showModal();dlg.scrollTo(0,0)}
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
})
dlg.onclick=()=>dlg.close()
