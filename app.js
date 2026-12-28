const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const press=(list,on)=>list.forEach(b=>b.setAttribute('aria-pressed',b===on));
/* Store links. The pack page goes here once approved; until then buttons lead to the comparison table. */
const STORE={full:'',free:''};
$$('[data-store]').forEach(a=>{const u=STORE[a.dataset.store];if(u)a.href=u});
/* grass on a stone edge */
const rnd=n=>{const x=Math.sin(n*91.7)*43758.5;return x-Math.floor(x)};
$$('.ground').forEach((s,k)=>{let o='';const W=1920;
 for(let x=-20,i=0;x<W+20;i++){const w=38+rnd(i+k*50)*52,d=70+rnd(i+7+k)*66,t=rnd(i+3)*14;o+=`<path d="M${x} 40H${x+w+1}L${x+w-4} ${d}L${x+w*.55} ${d+t}L${x+5} ${d-8}Z" fill="#7c8290"/><path d="M${x} 40H${x+w*.42}L${x+w*.55} ${d+t}L${x+5} ${d-8}Z" fill="#9aa0ac"/><path d="M${x+w*.8} 40H${x+w+1}L${x+w-4} ${d}Z" fill="#5d6370"/>`;x+=w}
 const bl=(y,h,n,q,b)=>{let d=`M0 ${b}V${y}`;for(let i=0;i<n;i++){const a=i/n*W,w=W/n;d+=`L${a+w*.45} ${y-h*(.35+rnd(i*q)*.65)}L${a+w} ${y+rnd(i)*3}`}return d+`V${b}`};
 const hang=()=>{let d='';for(let i=0;i<120;i++){const a=i*16;d+=`L${W-a-8} ${50+rnd(i+9)*18}L${W-a-16} 48`}return d+'Z'};
 s.innerHTML=o+`<path d="${bl(20,16,150,2.3,48)}${hang()}" fill="#6fa835"/><path d="${bl(31,13,180,1.7,46)}Z" fill="#8fc043"/>`});
/* play videos only while they are on screen */
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{v._on=on;on&&!calm?v.play().catch(()=>{}):v.pause()}),{rootMargin:'120px'});
if(calm)$('.hero video').removeAttribute('autoplay');
$$('video').forEach(v=>{if(v.closest('.castle'))v.src='media/castle.mp4';io.observe(v)});
const swap=(v,src)=>{v.src=src;v.load();if(v._on)v.play().catch(()=>{})};
/* before / after, eight models */
const ba=$('.ba');$('input',ba).addEventListener('input',e=>ba.style.setProperty('--p',e.target.value+'%'));
const M=[['fortress','Royal Fortress L3','5,952'],['ballista','Ballista L3','5,324'],['cannon','Cannon L3','4,611'],['frost','Frost L3','4,132'],['totem','Totem L3','4,084'],['runner','Runner','3,000'],['crusher','Crusher','2,750'],['slime','Slime','1,587']];
const ml=$('.mlist');ml.innerHTML=M.map(([k,n],i)=>`<button data-m="${i}" aria-label="${n}"><img src="media/mesh-${k}-thumb.webp" alt="" width="88" height="88"></button>`).join('');
const model=i=>{const[k,n,t]=M[i];press($$('button',ml),$$('button',ml)[i]);$('.m',ba).src=`media/mesh-${k}-material.webp`;$('.m',ba).alt=`${n}, finished textures`;$('.w',ba).src=`media/mesh-${k}-wire.webp`;$('.w',ba).alt=`${n}, wireframe`;$('.fact span').textContent=n;$('.fact b').textContent=t+' tris'};
ml.addEventListener('click',e=>{const b=e.target.closest('button');if(b)model(+b.dataset.m)});model(0);
/* towers */
const T=[['Ballista','#e08a3c','5,324'],['Cannon','#d13c3c','4,611'],['Flame','#ff7a1f','4,617'],['Frost','#3fd6f0','4,132'],['Lightning','#c45bf0','4,150'],['Totem','#35c98b','4,084']];
const EVEN=['Frost','Totem']; // effects that stay around the tower
const tl=$('.tlist'),sv=$('.trio video');
tl.innerHTML=T.map(([n,c],i)=>`<button data-t="${i}" style="--c:${c}"><img src="media/tab-${n.toLowerCase()}.webp" alt="" width="200" height="184">${n}</button>`).join('');
const tower=i=>{const[n,,tris]=T[i],k=n.toLowerCase();press($$('button',tl),$$('button',tl)[i]);
 [['.l1',1],['.l2',2],['.l3i',3]].forEach(([q,l])=>{const m=$('.trio '+q);m.src=`media/tower-${k}-l${l}.jpg`;m.alt=`${n} tower, level ${l}`});
 sv.classList.remove('on');swap(sv,`media/tower-${k}-fx.mp4`);$('.tinfo').textContent=tris+' tris';$('.trio').classList.toggle('even',EVEN.includes(n))};
sv.addEventListener('playing',()=>sv.classList.add('on'));
tl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)tower(+b.dataset.t)});tower(1);
/* enemies */
/* two layers per enemy: the next clip loads underneath, then all three cross-fade together */
const pairs=$$('.act2').map(d=>({e:d.parentNode.dataset.e,v:$$('video',d)}));let front=0,turn=0;pairs.forEach(({v})=>v[0].classList.add('on'));
const ready=v=>new Promise(r=>{if(v.readyState>2)return r();v.addEventListener('canplay',r,{once:true});setTimeout(r,2500)});
const clip=async c=>{const my=++turn,back=1-front;press($$('.clips button'),$(`.clips [data-c=${c}]`));
 await Promise.all(pairs.map(({e,v})=>{const b=v[back];b.preload='auto';b.src=`media/${e}-${c}.mp4`;b.load();return ready(b)}));
 if(my!==turn)return;front=back;pairs.forEach(({v})=>{v[back].currentTime=0;if(v[back]._on&&!calm)v[back].play().catch(()=>{});v[back].classList.add('on');v[1-back].classList.remove('on')});
 setTimeout(()=>{if(my===turn)pairs.forEach(({v})=>v[1-back].pause())},400)};
$('.clips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)clip(b.dataset.c)});clip('idle');
/* fortress levels follow the scroll */
const L=$('.levels'),sh=$$('.shots img'),sb=$$('.steps button');let cur=-1;
const step=()=>{const r=L.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight))),i=Math.floor(p*3);if(i!==cur){cur=i;sh.forEach((m,j)=>m.classList.toggle('on',j<=i));press(sb,sb[i])}};
addEventListener('scroll',step,{passive:true});addEventListener('resize',step);step();
$('.steps').addEventListener('click',e=>{const b=e.target.closest('button');if(b)scrollTo({top:L.offsetTop+(L.offsetHeight-innerHeight)*(+b.dataset.s+.5)/3,behavior:calm?'auto':'smooth'})});

/* platform previews */
{const roll=$('.roll>div'),box=$('.roll');let y=0,dir=1,on=false,last=0,hold=1200;
 const step=t=>{if(!on)return;const dt=Math.min(t-last,50);last=t;const max=roll.offsetHeight-box.offsetHeight;if(hold>0)hold-=dt;else{y+=dir*dt*.075;if(y>=max||y<=0){y=Math.max(0,Math.min(max,y));dir*=-1;hold=1600}}roll.style.transform=`translateY(${-y}px)`;requestAnimationFrame(step)};
 const run=v=>{if(v&&!on&&!calm){on=true;last=performance.now();requestAnimationFrame(step)}else if(!v)on=false};
 new IntersectionObserver(e=>run(e[0].isIntersecting)).observe(box);box.addEventListener('pointerenter',()=>run(false));box.addEventListener('pointerleave',()=>run(true));
 const d=$('.full-case'),inner=$('div',d);$('#openbe').addEventListener('click',()=>{if(!inner.children.length)inner.innerHTML=roll.innerHTML;$$('video',d).forEach(v=>io.observe(v));d.showModal();d.scrollTop=0;document.documentElement.style.overflow='hidden'});
 d.addEventListener('close',()=>{$$('video',d).forEach(v=>v.pause());document.documentElement.style.overflow=''});$('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()});
 const gm=$('.gm'),gv=$('.gv');$('.gt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($$('.gt button'),b);const v=b.dataset.v,s=`media/pf/${b.dataset.a}.webp`;gm.hidden=!!v;gv.hidden=!v;if(v){gv.poster=s;gv.src=`media/pf/${v}.mp4`;gv.controls=calm;gv.setAttribute('aria-label',b.getAttribute('aria-label'));if(!calm)gv.play().catch(()=>{})}else{gv.pause();gm.src=s;gm.alt=b.getAttribute('aria-label')}});
 const car=$('.car'),at=()=>Math.round(car.scrollLeft/car.clientWidth);car.addEventListener('scroll',()=>$('.cn').textContent=`${at()+1} / 7`,{passive:true});
 $('.cb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)car.scrollTo({left:(at()+ +b.dataset.d+7)%7*car.clientWidth,behavior:calm?'auto':'smooth'})});
 const rv=$('.reel'),sn=$('.snd');sn.addEventListener('click',()=>{rv.muted=!rv.muted;sn.setAttribute('aria-pressed',!rv.muted);sn.textContent=rv.muted?'Sound on':'Sound off';if(!rv.muted){rv.currentTime=0;rv.play().catch(()=>{})}});
 $('.rl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press($$('.rl button'),b);const k=b.dataset.r;rv.poster=`media/pf/${k}.webp`;rv.src=`media/pf/${k}.mp4`;rv.setAttribute('aria-label','Instagram Reel. '+b.getAttribute('aria-label'));rv.play().catch(()=>{});const r=rv.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)rv.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})})}
