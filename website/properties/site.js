{
// Inside the preview overlay the parent page switches pages; on the normal site these are plain links.
if(parent!==self)document.addEventListener('click',e=>{const a=e.target.closest('a[data-nav]');if(a){e.preventDefault();parent.postMessage({mreNav:a.dataset.nav},'*')}});
const $=i=>document.getElementById(i),shots=[...document.querySelectorAll('.shot')],box=$('box'),track=$('track');
if(shots.length){
shots.forEach(s=>{const f=document.createElement('figure'),i=new Image(),c=document.createElement('figcaption');i.alt=s.querySelector('img').alt;i.dataset.src=s.dataset.full;c.textContent=i.alt;f.append(i,c);track.append(f)});
const figs=[...track.children],at=()=>Math.round(track.scrollLeft/track.clientWidth);
const load=n=>[n-1,n,n+1].forEach(k=>{const i=figs[k]?.firstChild;if(i&&!i.src)i.src=i.dataset.src});
const go=(n,b)=>{n=Math.max(0,Math.min(figs.length-1,n));load(n);track.scrollTo({left:n*track.clientWidth,behavior:b||'smooth'})};
shots.forEach((s,n)=>s.addEventListener('click',()=>{box.showModal();document.body.style.overflow='hidden';go(n,'instant')}));
track.addEventListener('scroll',()=>load(at()),{passive:true});
$('prev').onclick=()=>go(at()-1);$('next').onclick=()=>go(at()+1);$('x').onclick=()=>box.close();
box.addEventListener('close',()=>document.body.style.overflow='');
box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(at()+(e.key==='ArrowLeft'?-1:1))}});
}
const form=$('lead'),mail='Majorrealestatellc1@gmail.com';
if(form){
form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);
for(const id of['f-name','f-email'])if(!$(id).value.trim()||!$(id).checkValidity()){$('note').textContent=id==='f-name'?'Please add your name.':'Please add a valid email address.';$(id).focus();return}
const body=['Name: '+f.get('name'),'Company: '+f.get('company'),'Email: '+f.get('email'),'Phone: '+f.get('phone'),'I would like to: '+f.get('want'),'Buyer type: '+f.get('buyer'),'',f.get('message')].join('\n');
$('done').classList.add('show');
try{location.href='mailto:'+mail+'?subject='+encodeURIComponent(form.dataset.prop+': '+f.get('want'))+'&body='+encodeURIComponent(body)}catch(_){}});
$('copy').onclick=async e=>{try{await navigator.clipboard.writeText(mail);e.target.textContent='Copied'}catch(_){e.target.textContent=mail}};
}
}
