(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document,H=D.documentElement;H.classList.add('js');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=t=>t*t*(3-2*t);
let L=null;if(!RM&&fine&&window.Lenis){L=new Lenis({lerp:.1,wheelMultiplier:1,prevent:n=>!!n.closest('dialog')});const r=t=>{L.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
const goTo=el=>L?L.scrollTo(el,{offset:-60,duration:1.3}):el.scrollIntoView({behavior:RM?'auto':'smooth'});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=a.hash.length>1&&$(a.hash);if(!t)return;e.preventDefault();$$('dialog[open]').forEach(d=>d.close());menu(false);goTo(t)}));
const mb=$('#mb'),menu=o=>{D.body.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);lock(o)};
const lock=o=>{D.body.style.overflow=o?'hidden':'';L&&(o?L.stop():L.start())};mb.onclick=()=>menu(!D.body.classList.contains('open'));

const nav=$('.nav');
// words over the walk-in scene
if($('.film')){const film=$('.film'),OV=$$('.ov').map(e=>[e,+e.dataset.a,+e.dataset.b]);const lay=(el,o,y)=>{el.style.opacity=o;el.style.visibility=o<.01?'hidden':'visible';el.style.transform=`translateY(${y}px)`};
// statement words
const say=$('.say p');say.innerHTML=say.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const ws=$$('span',say);if(RM)say.parentNode.parentNode.classList.add('no');
const tvb=$('.tvb');let FL=null;
const tick=()=>{const y=scrollY;nav.classList.toggle('on',y>12);
 const r=film.getBoundingClientRect(),Hh=innerHeight;nav.classList.toggle('dk',r.bottom>70);
 if(!RM){if(r.bottom>0){const p=window.LCP??cl(-r.top/(r.height-Hh));if(film.classList.contains('flat')){if(!FL){FL=[...['walk1','walk2'].map(n=>{const i=new Image;i.src='img/'+n+(innerWidth<701?'-m':'')+'.webp';i.alt='';$('.pst').append(i);return i})];FL.unshift($('.pst img'))}[[-1,.3],[.2,.62],[.64,2]].forEach(([x,y],k)=>{const i=k?ss(cl((p-x)/.08)):1,z=cl((p-x)/(Math.min(y,1)-x+.08));FL[k].style.opacity=i;FL[k].style.transform=`scale(${1+(k<2?.55:.12)*(k?z:cl(p/.32))})`})}for(const[e,a,b]of OV){const i=a?ss(cl((p-a)/.035)):1,o=b>1?0:ss(cl((p-b)/.035));lay(e,i*(1-o),34*(1-i)-44*o)}}
  const s=say.getBoundingClientRect();if(s.top<innerHeight&&s.bottom>0){const q=cl((innerHeight*.84-s.top)/(s.height+innerHeight*.3));ws.forEach((w,i)=>w.style.opacity=.14+.86*cl(q*(ws.length+4)-i,0,1))}}
 const tv=tvb.getBoundingClientRect();if(!RM&&tv.top<innerHeight&&tv.bottom>0){const q=1-ss(cl((innerHeight-tv.top)/(innerHeight*.75)));tvb.style.setProperty('--in',q*Math.min(innerWidth*.12,170)+'px');tvb.style.setProperty('--rd',q*44+'px')}
 requestAnimationFrame(tick)};tick()}else addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>12),{passive:true});
// sliders: arrows + drag
$$('.sl').forEach(s=>{const t=$('.trk',s),[p,n]=$$('.ar button',s.closest('section')).slice(-2);const st=()=>{p.disabled=t.scrollLeft<8;n.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-8};t.addEventListener('scroll',st,{passive:true});new ResizeObserver(st).observe(t);
 const go=d=>t.scrollBy({left:d*Math.min(t.clientWidth*.7,900),behavior:RM?'auto':'smooth'});p.onclick=()=>go(-1);n.onclick=()=>go(1);
 if(!fine)return;let dn=0,x0,s0,mv=0,v=0,lx;t.addEventListener('pointerdown',e=>{if(e.button)return;dn=1;mv=0;x0=lx=e.clientX;s0=t.scrollLeft;v=0});addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-x0;if(Math.abs(d)>5){mv=1;t.classList.add('dr')}if(mv){t.scrollLeft=s0-d;v=e.clientX-lx;lx=e.clientX}});
 addEventListener('pointerup',()=>{if(!dn)return;dn=0;if(!mv)return;const g=()=>{if(dn||Math.abs(v)<.5){t.classList.remove('dr');return}t.scrollLeft-=v;v*=.93;requestAnimationFrame(g)};g()});t.addEventListener('click',e=>{if(mv){e.stopPropagation();e.preventDefault();mv=0}},true);t.addEventListener('dragstart',e=>e.preventDefault())});
// dialogs
$$('dialog').forEach(d=>{d.addEventListener('close',()=>lock(!!$('dialog[open]')));d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()})});
const open=d=>{d.showModal();d.scrollTop=0;lock(true)};
// gentle entrance
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.up').forEach(e=>io.observe(e));
const wa=t=>window.open('https://wa.me/917892782154?text='+encodeURIComponent(t),'_blank','noopener'),bad=(n,m,f)=>{n.textContent=m;n.classList.add('er');f.focus()};
// menu and order
if(window.LC_MENU){const M=window.LC_MENU,cart=new Map,mn=$('#items'),cn=$('#cats'),q=$('#q'),bar=$('#bar'),od=$('#order');let cat=0;
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),price={};M.forEach(c=>c[1].forEach(i=>price[i[0]]=i[1]));
try{Object.entries(JSON.parse(localStorage.lc||'{}')).forEach(([k,v])=>price[k]&&v>0&&cart.set(k,Math.min(50,v|0)))}catch(e){}
const row=([n,p])=>{const k=cart.get(n)||0;return `<li class="${k?'on':''}"><div><b>${esc(n)}</b><span>₹${p}</span></div><div class="st2">${k?`<button data-n="${esc(n)}" data-d="-1" aria-label="Remove one ${esc(n)}">−</button><i>${k}</i>`:''}<button data-n="${esc(n)}" data-d="1" aria-label="Add ${esc(n)}">${k?'+':'Add'}</button></div></li>`};
const draw=()=>{const t=q.value.trim().toLowerCase();cn.classList.toggle('mute',!!t);let h;
 if(t){const r=M.map(c=>[c[0],c[1].filter(i=>(i[0]+' '+c[0]).toLowerCase().includes(t))]).filter(c=>c[1].length);h=r.length?r.map(c=>`<h3>${esc(c[0])}</h3><ul>${c[1].map(row).join('')}</ul>`).join(''):`<p class="no">Nothing on the menu matches “${esc(q.value.trim())}”. Try “burger” or “shake”.</p>`}
 else h=`<h3>${esc(M[cat][0])}</h3><ul>${M[cat][1].map(row).join('')}</ul>`;mn.innerHTML=h};
cn.innerHTML=M.map((c,i)=>`<button data-i="${i}" aria-pressed="${i===0}">${esc(c[0])}</button>`).join('');
cn.onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=+b.dataset.i;q.value='';$$('button',cn).forEach((x,i)=>x.setAttribute('aria-pressed',i===cat));if(cn.scrollWidth>cn.clientWidth)cn.scrollTo({left:b.offsetLeft-cn.clientWidth/2+b.offsetWidth/2,behavior:RM?'auto':'smooth'});draw()};q.oninput=draw;
const tot=()=>[...cart].reduce((a,[n,k])=>[a[0]+k,a[1]+k*price[n]],[0,0]);
const sync=()=>{const[c,t]=tot();bar.classList.toggle('show',c>0);D.body.classList.toggle('hasbar',c>0);$('#bc').textContent=c+(c===1?' item':' items');$('#bt').textContent='₹'+t.toLocaleString('en-IN');$('#ot').textContent='₹'+t.toLocaleString('en-IN');
 $('#ol').innerHTML=[...cart].map(([n,k])=>row([n,price[n]])).join('');$('#oe').hidden=c>0;$('#of').hidden=!c;$$('.pk [data-n]').forEach(b=>{const k=cart.get(b.dataset.n);b.textContent=k?`Added (${k})`:'Add to order'});try{localStorage.lc=JSON.stringify(Object.fromEntries(cart))}catch(e){}};
D.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n,d=+b.dataset.d,k=Math.max(0,Math.min(50,(cart.get(n)||0)+d)),id=b.closest('#items,#ol');k?cart.set(n,k):cart.delete(n);draw();sync();if(id){const f=$$('[data-n]',id).filter(x=>x.dataset.n===n);(f.find(x=>x.dataset.d==d)||f[0])?.focus({preventScroll:true})}});
$$('.oo').forEach(b=>b.onclick=()=>open(od));draw();sync();
$('#of').onsubmit=e=>{e.preventDefault();const f=e.target.elements,n=$('#on'),v=k=>f[k].value.trim();if(!v('name'))return bad(n,'Add your name so we know whose order it is.',f.name);if(!v('area'))return bad(n,'Add your area and city so we can check if we serve it.',f.area);
 wa(`*Lé Chai order request*\nName: ${v('name')}\nArea: ${v('area')}\nType: ${v('type')}\n\n${[...cart].map(([n,k])=>`${k} x ${n} - ₹${k*price[n]}`).join('\n')}\n\n*Total: ₹${tot()[1]}*${v('note')?'\nNote: '+v('note'):''}\n\nPlease confirm if you can serve my area.`);n.classList.remove('er');n.textContent='Opening WhatsApp. Press send there to finish.'};
new IntersectionObserver(es=>D.body.classList.toggle('inmenu',es[0].isIntersecting),{rootMargin:'-55% 0px -10% 0px'}).observe($('#menu'))}
// calculator
const cal=$('#cal');if(cal){const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN'),g=k=>+$('#k-'+k).value,run=()=>{$$('input',cal).forEach(i=>{const u=i.dataset.u,v=(+i.value).toLocaleString('en-IN');i.previousElementSibling.textContent=u==='%'?v+'%':u+v;i.style.setProperty('--p',(i.value-i.min)/(i.max-i.min)*100+'%')});
 const s=g('c')*g('b')*30,fx=g('r')+g('s')+g('o'),c=s*g('f')/100+fx,p=s-c,m=g('b')*(1-g('f')/100)*30,be=Math.ceil(fx/m);$('#r-s').textContent=inr(s);$('#r-c').textContent=inr(c);$('#r-t').textContent=p>=0?'Left each month on these numbers':'Short each month on these numbers';$('#r-p').textContent=inr(Math.abs(p));$('.res').classList.toggle('neg',p<0);$('#r-n').textContent=`With these numbers, the café covers its monthly costs at ${be.toLocaleString('en-IN')} customers a day.`};cal.addEventListener('input',run);run()}
// enquiry
const cf=$('#cf');if(cf){const f=cf.elements,fr=()=>{const y=f.type.selectedIndex===0;$$('.q',cf).forEach(e=>e.hidden=!y)};f.type.onchange=fr;fr();cf.onsubmit=e=>{e.preventDefault();const n=$('#fn'),v=k=>f[k].value.trim();if(!v('name'))return bad(n,'Add your name, then send again.',f.name);if(!v('phone'))return bad(n,'Add your phone number so the founders can call you.',f.phone);if(!v('city'))return bad(n,'Add your city, then send again.',f.city);
 const q=f.type.selectedIndex===0?`\nPlace: ${v('place')}\nSize: ${v('size')}\nOpening: ${v('when')}`:'',t=`Hi Lé Chai, I am ${v('name')} from ${v('city')}.\nI want to: ${v('type')}\nPhone: ${v('phone')}${q}${v('message')?'\n\n'+v('message'):''}`;n.classList.remove('er');
 if(e.submitter&&e.submitter.value==='mail'){location.href='mailto:info@niyazio.com?subject='+encodeURIComponent('Lé Chai: '+v('type'))+'&body='+encodeURIComponent(t);n.textContent='Opening your email app.'}else{wa(t);n.textContent='Opening WhatsApp. Press send there to finish.'}}}
})();
