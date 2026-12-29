{
const $=i=>document.getElementById(i),M=Object.fromEntries(T.map(t=>[t.id,t]));
const ic={e:'M13 2L5 13h6l-1 9 9-12h-6z',a:'M5 19L19 5M4 16l4 4M16 4l4 4',v:'M12 20S4 15 4 9a4 4 0 0 1 8-1.500a4 4 0 0 1 8 1.500c0 6-8 11-8 11z',b:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z',f:'M12 3v12M6 10l6 6 6-6M4 21h16',p:'M12 3v18M9 3h6M9 21h6M6 8l-2 2M18 8l2 2',t:'M3 12h17M14 6l6 6-6 6M3 8v8',i:'M12 2v20M3.500 7l17 10M20.500 7l-17 10',
home:'M12 3Q12.700 11.300 21 12Q12.700 12.700 12 21Q11.300 12.700 3 12Q11.300 11.300 12 3Z',tree:'M12 4v5M12 9L6 14M12 9l6 5M12 2.500a1.500 1.500 0 1 0 0 3a1.500 1.500 0 0 0 0-3zM6 14a3 3 0 1 0 .01 0zM18 14a3 3 0 1 0 .01 0z',boss:'M5 9L3 3l6 3h6l6-3-2 6v5l-4 6H9l-4-6zM9 12l2 1M15 12l-2 1M10 17h4',ok:'M5 13l4.500 4.500L19 7'};
const I=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic[k]}"/></svg>`,med=(k,on)=>`<span class="med${on?' on':''}">${I(k)}</span>`;
const ST=[['q','Équilibré'],['s','Survivre'],['o','Plus de dégâts'],['e',"Plus d'endurance"],['m','Mieux immobiliser']];
const PAL=[[3,'2e'],[10,'3e'],[20,'4e']],STF='bfpt';
const TY={o:'Obligatoire',f:'Facultatif',s:'Secret'};
const K='guide-wukong',START={lv:{cons:1,cont:1,cras:1,exal:2},no:{},bo:{garde:1,lingxuzi:1,guangmou:1},st:'q',xp:10};
let S,hist=[],tab='f',q='',mine=false,cur='',scr={};
const clean=o=>{const r={lv:{},no:{},bo:{},st:ST.some(x=>x[0]===o?.st)?o.st:'q',xp:Math.min(400,Math.max(1,o?.xp|0||1))};
 for(const t of T){const n=Math.min(t.mx,Math.max(0,o?.lv?.[t.id]|0));if(n)r.lv[t.id]=n;if(o?.no?.[t.id])r.no[t.id]=1}
 for(const b of B)if((o?.bo||START.bo)[b.id])r.bo[b.id]=1;return r};
try{S=clean(JSON.parse(localStorage.getItem(K))||START)}catch(e){S=clean(START)}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const nom=t=>t.nm.replace('*',''),pl=(n,w)=>n+' '+w+(n>1?'s':'');
const staff=lv=>T.reduce((n,t)=>n+(STF.includes(t.g)?(lv[t.id]||0)*t.c:0),0),total=lv=>T.reduce((n,t)=>n+(lv[t.id]||0)*t.c,0);
const open=(t,lv)=>(!t.r.a||t.r.a.some(x=>lv[x]))&&(!t.r.s||staff(lv)>=t.r.s)&&(!t.r.l||S.xp>=t.r.l);
const best=lv=>{const sf=staff(lv),thr=PAL.find(x=>x[0]>sf);let b=null;
 for(const t of T){const n=lv[t.id]||0;if(n>=t.am||S.no[t.id]||!open(t,lv))continue;
  let v=t.p-t.d*n+(S.st!=='q'&&t.s.includes(S.st)?22:0);
  if(STF.includes(t.g)&&thr)v+=thr[0]===3?25:thr[0]-sf<=3?14:4;
  if(!b||v>b.v)b={t,v}}return b&&b.t};
const passe=(lv,t)=>{const a=staff(lv),b=a+(STF.includes(t.g)?t.c:0);return PAL.find(x=>x[0]>a&&x[0]<=b)};
const need=t=>{const o=[],lv=S.lv;if(t.r.l&&S.xp<t.r.l)o.push('le niveau '+t.r.l);if(t.r.s&&staff(lv)<t.r.s)o.push(t.r.s+' étincelles en postures');if(t.r.a&&!t.r.a.some(x=>lv[x]))o.push(t.r.a.map(x=>nom(M[x])).join(' ou '));return o.join(' et ')};
const niv=(t,n)=>t.mx>1&&!t.unk?`, niveau ${n}`:'';

/* pages */
const PAYS=`<svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="ci" x2="0" y2="1"><stop stop-color="#7d1719"/><stop offset="1" stop-color="#e0703a"/></linearGradient><linearGradient id="or" x2="0" y2="1"><stop stop-color="#ffe9b0"/><stop offset=".5" stop-color="#f4c654"/><stop offset="1" stop-color="#a86c17"/></linearGradient></defs>
<rect width="400" height="210" fill="url(#ci)"/><circle cx="262" cy="92" r="46" fill="#ffd97a"/>
<path d="M0 128Q30 84 52 98Q74 58 98 92Q128 74 150 112Q186 88 214 118Q250 98 282 122Q318 72 346 96Q372 78 400 110V210H0Z" fill="#b1392c"/>
<path d="M204 112h92a7 7 0 0 1 0 14h-30a6 6 0 0 0 0 12h-86a7 7 0 0 1 0-14h24a6 6 0 0 0 0-12z" fill="#ffe3b0" opacity=".85"/>
<path d="M0 160Q34 112 62 130Q88 98 112 138Q150 122 178 152Q226 130 262 156Q300 116 330 140Q364 118 400 146V210H0Z" fill="#6d191c"/>
<path d="M22 116h70a6 6 0 0 1 0 12H66a5 5 0 0 0 0 10H8a6 6 0 0 1 0-12h14a5 5 0 0 0 0-10z" fill="#ffd0a0" opacity=".6"/>
<path d="M0 188Q60 150 112 172Q176 148 226 178Q292 150 340 172Q374 160 400 170V210H0Z" fill="#1a0b0d"/>
<g transform="translate(196 176) rotate(8) scale(.92)"><rect x="-4.500" y="-118" width="9" height="124" fill="#4d0b0e"/><rect x="-7" y="-126" width="14" height="26" rx="3" fill="url(#or)"/><rect x="-7" y="-18" width="14" height="26" rx="3" fill="url(#or)"/></g></svg>`;
const rowT=(t,sub,on)=>`<button class="row${on?' on':''}" data-t="${t.id}">${med(t.g)}<span><b>${sub.n}</b><span${sub.j?' class="j"':''}>${sub.t}</span></span></button>`;
const P={
conseil(){const lv=S.lv,t=best(lv),sf=staff(lv),nx=PAL.find(x=>x[0]>sf),got=1+PAL.filter(x=>x[0]<=sf).length;
 let sim={...lv},pl8='';if(t)sim[t.id]=(sim[t.id]||0)+1;
 for(let k=0;k<6;k++){const u=best(sim);if(!u)break;const ps=passe(sim,u);sim[u.id]=(sim[u.id]||0)+1;pl8+=`<li>${rowT(u,{n:nom(u)+niv(u,sim[u.id]),t:ps?`Débloque ton ${ps[1]} point de concentration`:u.fx,j:ps})}</li>`}
 const ps=t&&passe(lv,t);
 return `<header class="hero">${PAYS}<h1>Guide Wukong</h1><button class="lvl" data-a="profil">Niveau ${S.xp}</button></header>
<section class="next">${t?`<div class="hd">${med(t.g,1)}<div><small>Ta prochaine étincelle</small><h2>${nom(t)}${niv(t,(lv[t.id]||0)+1)}</h2></div></div><p>${t.why||t.fx}${ps?` <b>Elle débloque aussi ton ${ps[1]} point de concentration.</b>`:''}</p><div class="acts"><button class="btn gold" data-a="add">C'est appris</button><button class="btn soft" data-t="${t.id}">Mode d'emploi</button></div><button class="lock" data-a="skip">Je ne peux pas encore la prendre</button>`:`<h2>Rien à conseiller</h2><p>Tous les talents accessibles sont pris. Mets ton niveau à jour pour en ouvrir d'autres.</p><button class="btn gold wide" data-a="profil">Changer mon niveau</button>`}</section>
<section class="sec"><h2>Ton besoin du moment</h2><div class="chips">${ST.map(x=>`<button class="chip" data-s="${x[0]}" aria-pressed="${S.st===x[0]}">${x[1]}</button>`).join('')}</div></section>
<section class="sec"><h2>Points de concentration</h2><div class="orbs">${[1,2,3,4].map(n=>`<i class="${n<=got?'f':''}"></i>`).join('')}<p>${nx?`Encore ${pl(nx[0]-sf,'étincelle')} en postures pour le ${nx[1]}`:'Les quatre points sont débloqués'}</p></div></section>
${pl8?`<section class="sec"><h2>Ensuite</h2><ul>${pl8}</ul></section>`:''}`},
talents(){return `<header class="top"><h1>Talents</h1><p>${pl(total(S.lv),'étincelle')} ${total(S.lv)>1?'dépensées':'dépensée'}. Touche + pour ajouter, le nom pour la fiche.</p></header>
<div class="seg"><div>${[['f','Fondamentaux'],['p','Postures'],['m','Mysticisme']].map(x=>`<button data-g="${x[0]}" aria-pressed="${tab===x[0]}">${x[1]}</button>`).join('')}</div></div>
<div class="find"><input id="q" type="search" placeholder="Chercher partout" aria-label="Chercher un talent" value="${q.replace(/"/g,'&quot;').replace(/</g,'&lt;')}"><button class="chip" data-a="mine" aria-pressed="${mine}">Appris</button></div><div id="tl">${liste()}</div>`},
combat(){const dess=['<path d="M20 60h60M50 24l30 36-30 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/><path d="M110 62Q150 6 190 62" fill="none" stroke="#ffe3b0" stroke-width="7" stroke-linecap="round"/><circle cx="190" cy="62" r="9" fill="#f4c654"/>','<path d="M30 66Q48 14 78 34M92 66Q110 14 140 34" fill="none" stroke="#ffe3b0" stroke-width="8" stroke-linecap="round"/><path d="M160 66Q178 14 208 34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11" opacity=".6"/>','<rect x="24" y="34" width="176" height="18" rx="9" fill="#6d1216"/><rect x="24" y="34" width="112" height="18" rx="9" fill="#f4c654"/><path d="M150 22v42" stroke="#fff" stroke-width="4" stroke-linecap="round"/>','<circle cx="62" cy="42" r="26" fill="none" stroke="#ffe3b0" stroke-width="7"/><circle cx="62" cy="42" r="11" fill="#f4c654"/><path d="M112 42h30M130 30l14 12-14 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M182 14l24 48h-48z" fill="none" stroke="#f4c654" stroke-width="7" stroke-linejoin="round"/>'];
 return `<header class="top"><h1>Combat</h1><p>Chaque coup t'engage : frappe quand le boss a fini, pas quand tu en as envie.</p></header>
<section class="sec"><h2>Le bon rythme</h2><ul class="steps" tabindex="0" aria-label="Les quatre temps d'un combat">${[['Esquive','Laisse passer tout son enchaînement, en esquivant au dernier moment.'],['Deux coups, pas plus','Place deux ou trois coups légers. Le coup de trop est celui qui tue.'],['Respire','Recule et laisse remonter ton endurance avant de recommencer.'],['Dépense ton point','Boss au sol ou immobilisé : place ta grosse attaque avec Triangle.']].map((x,i)=>`<li><svg viewBox="0 0 230 84" aria-hidden="true">${dess[i]}</svg><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul></section>
<section class="sec"><h2>À comprendre</h2><ul>${L.map(l=>`<li><button class="row" data-l="${l[0]}">${med(l[1])}<span><b>${l[2]}</b><span>${l[3]}</span></span></button></li>`).join('')}</ul></section>
<section class="sec"><h2>Les touches</h2><div class="keys">${[['Carré','Attaque légère'],['Triangle','Attaque lourde, à maintenir pour charger'],['Rond','Esquive'],['L1','Bâton tournoyant, contre les projectiles'],['R1','Boire à la gourde'],['R2','Ouvre les sorts, puis une touche'],['R3','Verrouiller la cible']].map(k=>`<b>${k[0]}</b><span>${k[1]}</span>`).join('')}</div></section>`},
boss(){const n=B.filter(b=>S.bo[b.id]).length,p=B.find(b=>b.ty==='o'&&!S.bo[b.id]&&B.indexOf(b)>Math.max(-1,...B.map((x,i)=>S.bo[x.id]&&x.ty==='o'?i:-1)))||B.find(b=>!S.bo[b.id]);
 return `<header class="top"><h1>Boss</h1><p>Chapitre 1, ${n} sur ${B.length} vaincus</p><div class="bar"><i style="width:${n/B.length*100}%"></i></div></header>
${p?`<section class="sec"><div class="next" style="margin:0 -4px"><small>Prochain sur ta route</small><h2>${p.nm}</h2><p>${p.re}</p><button class="btn gold wide" data-b="${p.id}">Préparer le combat</button></div></section>`:''}
<section class="sec"><h2>Tous les boss</h2><ul>${B.map(b=>`<li class="row"><button class="open" data-b="${b.id}"><span><b>${b.nm}</b><span>${TY[b.ty]}, difficulté ${String(b.df).replace('.',',')} sur 10</span></span></button><button class="tick" data-k="${b.id}" aria-pressed="${!!S.bo[b.id]}" aria-label="${b.nm} vaincu">${I('ok')}</button></li>`).join('')}</ul></section>`}
};
const nrm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const TAB={f:'eav',p:'bfpt',m:'i'};
function liste(){const s=nrm(q.trim());let h='';
 for(const g of s?Object.keys(G):TAB[tab]){const A=T.filter(t=>t.g===g&&(!mine||S.lv[t.id])&&(!s||nrm(t.nm+' '+t.fx).includes(s)));if(!A.length)continue;
  h+=`<section class="sec"><h2>${G[g].split(', ').pop()}</h2><ul>`+A.map(t=>{const n=S.lv[t.id]||0,w=!n&&need(t);return `<li class="row ${n?'on':w?'dim':''}"><button class="open" data-t="${t.id}">${med(t.g,n)}<span><b>${nom(t)}</b><span>${w?'Il faut '+w:t.fx}</span>${t.mx>1&&!t.unk?`<span class="pips" aria-label="${n} sur ${t.mx}">${Array.from({length:t.mx},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</span>`:t.unk&&n?`<span class="j">Niveau ${n}</span>`:''}</span></button><button class="plus" data-p="${t.id}" aria-label="Ajouter ${nom(t)}" ${n>=t.mx?'disabled':''}>+</button></li>`}).join('')+'</ul></section>'}
 return h||`<p class="sec empty">${mine?'Aucun talent appris ici.':'Aucun talent trouvé.'}</p>`}
const NAV=[['conseil','home','Conseil'],['talents','tree','Talents'],['combat','a','Combat'],['boss','boss','Boss']];
function render(){const c=document.querySelector('.chips')?.scrollLeft||0;$('page').innerHTML=P[cur]();const x=document.querySelector('.chips');if(x)x.scrollLeft=c;
 $('nav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" ${cur===n[0]?'aria-current="page"':''}>${I(n[1])}${n[2]}</a>`).join('')}
function route(){const p=P[location.hash.slice(1)]?location.hash.slice(1):'conseil';if(p===cur)return;if(cur)scr[cur]=scrollY;cur=p;render();scrollTo(0,scr[p]||0)}

/* fiche */
const D=$('sheet');let vue=null,timer;
const F={
t(id){const t=M[id],n=S.lv[id]||0,w=need(t);return `<p class="kind">${G[t.g]}</p><h2 id="st">${nom(t)}</h2><p class="lead">${t.fx} Coûte ${pl(t.c,'étincelle')}${t.mx>1&&!t.unk?' par niveau':''}.</p>${w&&!n?`<p class="warn">Il faut d'abord ${w}.</p>`:''}<div class="use"><h3>Comment t'en servir</h3><p>${H[id]}</p></div>${t.why?`<h3>Pourquoi la prendre</h3><p>${t.why}</p>`:''}<div class="count"><button class="btn soft" data-m="${id}" aria-label="Retirer un niveau" ${n?'':'disabled'}>−</button><strong>${n?(t.mx>1?'Niveau '+n+(t.unk?'':' sur '+t.mx):'Appris'):'Pas appris'}</strong><button class="btn gold" data-p="${id}" aria-label="Ajouter un niveau" ${n>=t.mx?'disabled':''}>+</button></div>${S.no[id]?`<button class="btn soft wide" style="margin-top:12px" data-u="${id}">Conseiller de nouveau ce talent</button>`:''}${t.nm.includes('*')?'<p class="note">Nom traduit de l\'anglais : il peut être différent dans ton jeu.</p>':''}`},
l(id){const l=L.find(x=>x[0]===id);return `<p class="kind">${l[3]}</p><h2 id="st">${l[2]}</h2><ul class="pts" style="margin-top:12px">${l[4].map(p=>`<li>${p}</li>`).join('')}</ul>`},
b(id){const b=B.find(x=>x.id===id),k=S.bo[id],li=a=>`<ul class="pts">${a.map(p=>`<li>${p}</li>`).join('')}</ul>`;return `<p class="kind">${TY[b.ty]}, difficulté ${String(b.df).replace('.',',')} sur 10</p><h2 id="st">${b.nm}</h2><p class="lead">${b.ou}. ${b.re}</p><div class="use"><h3>Ta tactique</h3>${li(b.ta)}</div><h3>Ce qu'il fait</h3>${li(b.at)}<h3>Ce que tu gagnes</h3><p>${b.rw}</p><button class="btn ${k?'soft':'gold'} wide" style="margin-top:20px" data-k="${id}">${k?'Remettre à battre':"Je l'ai vaincu"}</button>`},
profil(){return `<p class="kind">Ta partie</p><h2 id="st">Niveau du personnage</h2><div class="count"><button class="btn soft" data-x="-1" aria-label="Baisser le niveau">−</button><strong>${S.xp}</strong><button class="btn gold" data-x="1" aria-label="Monter le niveau">+</button></div><p class="lead">De nouveaux talents s'ouvrent aux niveaux 15, 20, 30, 45 et 60.</p>
<h3>Changer de téléphone</h3><p>Ta progression reste sur ce téléphone. Copie ton code ici, puis colle-le sur l'autre.</p><textarea id="code" aria-label="Code de sauvegarde" placeholder="Colle un code ici" autocomplete="off" spellcheck="false"></textarea><div class="stack" style="margin-top:10px"><button class="btn soft" data-a="copy">Copier mon code</button><button class="btn soft" data-a="rest">Restaurer le code collé</button></div>
<h3>Réattribuer mes étincelles</h3><p>À faire après une réattribution au sanctuaire. Tes boss vaincus sont conservés.</p><div class="stack" style="margin-top:10px"><button class="btn soft" data-a="reset">Remettre les talents à zéro</button></div><p class="note">Coûts et tactiques viennent de guides de joueurs ; l'ordre conseillé est un avis. Guide de fan, sans lien avec Game Science.</p>`}};
const remplir=()=>{$('body').innerHTML=F[vue[0]](vue[1])};
function ouvrir(k,id){vue=[k,id];clearTimeout(timer);remplir();$('body').scrollTop=0;if(!D.open){D.showModal();history.pushState({f:1},'');D.style.transform='';D.offsetHeight;D.classList.add('in')}}
function cacher(){if(!D.open)return;D.classList.remove('in','drag');D.style.transform='';clearTimeout(timer);timer=setTimeout(()=>{D.close();vue=null},260)}
const fermer=()=>{if(history.state?.f)history.back();else cacher()};
addEventListener('popstate',()=>{if(!history.state?.f)cacher();route()});addEventListener('hashchange',route);
D.addEventListener('cancel',e=>{e.preventDefault();fermer()});
D.addEventListener('click',e=>{if(e.target===D)fermer()});$('close').addEventListener('click',fermer);
{let y0=null,t0,id;const g=$('grab');
 g.addEventListener('pointerdown',e=>{if(y0!==null)return;y0=e.clientY;t0=e.timeStamp;id=e.pointerId;g.setPointerCapture(id);D.classList.add('drag')});
 g.addEventListener('pointermove',e=>{if(e.pointerId!==id||y0===null)return;const d=e.clientY-y0;D.style.transform=`translateY(${d>0?d:0}px)`});
 const fin=e=>{if(e.pointerId!==id||y0===null)return;const d=e.clientY-y0,v=d/Math.max(1,e.timeStamp-t0);y0=null;D.classList.remove('drag');D.offsetHeight;if(e.type==='pointerup'&&(d>110||(d>20&&v>.5)))fermer();else D.style.transform=''};
 g.addEventListener('pointerup',fin);g.addEventListener('pointercancel',fin)}

/* message bref */
let tt;function toast(m,lib,f){const x=$('toast'),hote=D.classList.contains('in')?D:document.body;try{if(x.matches(':popover-open'))x.hidePopover()}catch(e){}if(x.parentNode!==hote)hote.append(x);x.textContent='';const s=document.createElement('span');s.textContent=m;x.append(s);
 if(lib){const b=document.createElement('button');b.textContent=lib;b.onclick=()=>{ranger();f()};x.append(b)}
 try{x.showPopover()}catch(e){}x.offsetHeight;x.classList.add('in');clearTimeout(tt);tt=setTimeout(ranger,4500)}
function ranger(){const x=$('toast');clearTimeout(tt);x.classList.remove('in');setTimeout(()=>{if(!x.classList.contains('in'))try{x.hidePopover()}catch(e){}},190)}
const vib=()=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)navigator.vibrate?.(8)};

function maj(){save();const y=scrollY;render();scrollTo(0,y);if(D.open&&vue){const c=$('body').scrollTop;remplir();$('body').scrollTop=c}}
function change(f,m){const a=JSON.stringify(S);S=JSON.parse(a);f(S);maj();if(m)toast(m,'Annuler',()=>{S=JSON.parse(a);maj()})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('#toast'))return;const d=b.dataset,act=d.a;
 const ref=['p','m','k','x','s','g'].find(k=>d[k]),dans=b.closest('#sheet')?'#sheet ':'main ';
 if(d.t)ouvrir('t',d.t);else if(d.l)ouvrir('l',d.l);else if(d.b)ouvrir('b',d.b);else if(act==='profil')ouvrir('profil');
 else if(d.p||act==='add'){const t=act?best(S.lv):M[d.p];if(!t)return;change(s=>{s.lv[t.id]=(s.lv[t.id]||0)+1;delete s.no[t.id]},D.open?null:nom(t)+' ajouté');vib();if(act)scrollTo({top:0})}
 else if(d.m)change(s=>{if(--s.lv[d.m]<1)delete s.lv[d.m]});
 else if(act==='skip'){const t=best(S.lv);if(t)change(s=>{s.no[t.id]=1},nom(t)+' mis de côté')}
 else if(d.u)change(s=>{delete s.no[d.u]});
 else if(d.k){const o=B.find(x=>x.id===d.k),v=!S.bo[d.k];change(s=>{if(v)s.bo[d.k]=1;else delete s.bo[d.k]},v?o.nm+' vaincu':null);if(v)vib()}
 else if(d.s)change(s=>{s.st=d.s});
 else if(d.x)change(s=>{s.xp=Math.min(400,Math.max(1,s.xp+ +d.x))});
 else if(d.g){tab=d.g;q='';render();const h=document.querySelector('.top').offsetHeight;if(scrollY>h)scrollTo(0,h)}
 else if(act==='mine'){mine=!mine;render()}
 else if(act==='reset')change(s=>{s.lv={};s.no={}},'Talents remis à zéro');
 else if(act==='copy'){const c=btoa(JSON.stringify(S));$('code').value=c;(navigator.clipboard?.writeText(c)||Promise.reject()).then(()=>toast('Code copié'),()=>{$('code').select();toast('Sélectionne le code et copie-le')})}
 else if(act==='rest'){let o;try{o=JSON.parse(atob($('code').value.trim()));if(!o||!o.lv||typeof o.lv!=='object')throw 0}catch(x){return toast("Ce code n'est pas valide")}change(s=>Object.assign(s,clean(o)),'Progression restaurée')}
 if(ref&&!b.isConnected){const n=document.querySelector(`${dans}[data-${ref}="${d[ref]}"]`);if(n&&!n.disabled)n.focus({preventScroll:true})}});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;$('tl').innerHTML=liste()}});
if(history.state?.f)history.replaceState(null,'');
route();
if('serviceWorker' in navigator){const deja=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(deja)toast('Nouvelle version prête','Recharger',()=>location.reload())});
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
}
