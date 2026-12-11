/* Header și footer în stilul smart.org.ro pentru finantari.smart.org.ro.
   Se include cu <script src="site-chrome.js" defer></script>. În iframe (încorporat pe smart.org.ro) nu se afișează,
   pentru că acolo pagina gazdă are deja headerul și footerul ei. Meniul de mai jos se ține la zi manual cu cel de pe smart.org.ro. */
(function(){
  if(window.parent!==window) return;
  var SITE='https://www.smart.org.ro';
  var LOGO='smart-logo.svg'; // copie locală a siglei de pe smart.org.ro
  var MENU=[
    ['Acasă',SITE+'/',[['Asociația','/asociatia/'],['Echipa','/echipa/'],['Parteneri','/parteneri/'],['SMART 500','/smart-500-2/'],['Media','/media/']]],
    ['Servicii',null,[['Consultanță fonduri europene','/consultanta-fonduri-europene/'],['Consiliere juridică finanțări','/consiliere-juridica-finantari/'],['Securitate cibernetică','/securitate-cibernetica/'],['Amprenta de carbon','/amprenta-de-carbon/']]],
    ['Finanțări',(document.body.dataset.home||'./'),null,true],
    ['HUB',null,[['Smart Hub Galați','/smart-hub-galati/'],['Smart Hub București','/smart-hub-bucuresti-2/']]],
    ['Proiecte',null,[['Proiecte în derulare','/proiecte-in-derulare/'],['Proiecte finalizate','/proiecte-finalizate/'],['Anunțuri de participare','/anunturi-de-participare/'],['Anunțuri de atribuire','/anunturi-de-atribuire/'],['Clarificări','/clarificari/']]],
    ['Donează',SITE+'/doneaza/'],
    ['Contact',SITE+'/contact/']
  ];
  var CTA=['Programare consultanță',SITE+'/programare-consultanta/'];
  var LEGAL=[['Anunțuri achiziții','/anunturi-achizitii/'],['Termeni și condiții','/termeni-si-conditii/'],['Politici Cookies','/politici-cookies/'],['Politica GDPR','/wp-content/uploads/Protectia-datelor-cu-caracter-personal.pdf'],['Programare consultanță','/programare-consultanta/']];

  var css=`
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@400;600&display=swap');
  .sc-h{background:#fff;border-bottom:1px solid #e6e9ef;position:sticky;top:0;z-index:50;font-family:"Open Sans",Arial,sans-serif}
  .sc-h .sc-in{max-width:1180px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:20px}
  .sc-logo img{height:50px;width:auto;display:block}
  .sc-nav{display:flex;align-items:center;gap:2px;margin-left:auto}
  .sc-nav>div{position:relative}
  .sc-nav a.sc-top,.sc-nav button.sc-top{display:block;padding:10px 11px;font:600 14px "Open Sans",Arial,sans-serif;color:#0c1239;text-decoration:none;background:none;border:0;cursor:pointer}
  .sc-nav a.sc-top:hover,.sc-nav button.sc-top:hover,.sc-nav .sc-on>.sc-top{color:#00baff}
  .sc-sub{display:none;position:absolute;left:0;top:100%;min-width:250px;background:#fff;border-top:3px solid #00baff;box-shadow:0 10px 30px rgba(12,18,57,.12);padding:6px 0}
  .sc-nav>div:hover>.sc-sub,.sc-nav>div:focus-within>.sc-sub{display:block}
  .sc-sub a{display:block;padding:8px 16px;font-size:14px;color:#0c1239;text-decoration:none}
  .sc-sub a:hover{background:#f2f8fd;color:#00baff}
  .sc-cta{margin-left:10px;padding:10px 16px;border-radius:4px;background:#36b04a;color:#fff!important;font:600 14px "Open Sans",Arial,sans-serif;text-decoration:none;white-space:nowrap}
  .sc-cta:hover{background:#2c9a3e}
  .sc-burger{display:none;margin-left:auto;background:none;border:0;padding:8px;cursor:pointer}
  .sc-burger span{display:block;width:24px;height:2px;background:#0c1239;margin:5px 0}
  @media (max-width:1020px){
    .sc-burger{display:block}
    .sc-nav{display:none;position:absolute;left:0;right:0;top:100%;background:#fff;flex-direction:column;align-items:stretch;gap:0;padding:6px 0 14px;border-bottom:1px solid #e6e9ef;box-shadow:0 10px 30px rgba(12,18,57,.1);max-height:80vh;overflow:auto}
    .sc-h.sc-open .sc-nav{display:flex}
    .sc-nav a.sc-top,.sc-nav button.sc-top{padding:11px 18px;width:100%;text-align:left}
    .sc-sub{position:static;display:block;box-shadow:none;border:0;padding:0 0 4px 14px;min-width:0}
    .sc-cta{margin:8px 18px 0;text-align:center}
  }
  .sc-h ~ .wrap aside.formbox{top:90px}
  .sc-f{font-family:"Open Sans",Arial,sans-serif;color:#c9cde0;margin-top:40px}
  .sc-f .sc-cols{background:#0c1239}
  .sc-f .sc-in{max-width:1180px;margin:0 auto;padding:40px 16px;display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:28px}
  .sc-f h4{font:700 18px Montserrat,Arial,sans-serif;color:#fff;margin:0 0 12px;text-transform:uppercase}
  .sc-f p{margin:0 0 8px;font-size:14px;line-height:1.6}
  .sc-f a{color:#c9cde0;text-decoration:none}
  .sc-f a:hover{color:#00baff}
  .sc-f ul{list-style:none;margin:0;padding:0}
  .sc-f li{margin:0 0 7px;font-size:14px}
  .sc-f li a::before{content:"› ";color:#00baff}
  .sc-f .sc-logo-f{height:44px;width:auto;margin-bottom:12px;filter:brightness(0) invert(1)}
  .sc-f .sc-bar{background:#36b04a;color:#fff;font-size:13.5px}
  .sc-f .sc-bar div{max-width:1180px;margin:0 auto;padding:14px 16px}
  .sc-f .sc-bar a{color:#fff;font-weight:600}
  @media (max-width:900px){ .sc-f .sc-in{grid-template-columns:1fr 1fr} }
  @media (max-width:560px){ .sc-f .sc-in{grid-template-columns:1fr} .sc-logo img{height:42px} }
  `;
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  function a(text,href,cls){ var e=document.createElement('a'); e.textContent=text; e.href=href; if(cls) e.className=cls; return e; }
  function abs(h){ return /^https?:|^\.\//.test(h)? h : SITE+h; }

  // header
  var h=document.createElement('header'); h.className='sc-h';
  var hin=document.createElement('div'); hin.className='sc-in'; h.appendChild(hin);
  var lg=a('',SITE+'/','sc-logo'); lg.setAttribute('aria-label','Centrul de Dezvoltare SMART – pagina principală');
  var img=document.createElement('img'); img.src=LOGO; img.alt='Centrul de Dezvoltare SMART'; lg.appendChild(img); hin.appendChild(lg);
  var bg=document.createElement('button'); bg.className='sc-burger'; bg.setAttribute('aria-label','Meniu'); bg.setAttribute('aria-expanded','false');
  bg.innerHTML='<span></span><span></span><span></span>'; hin.appendChild(bg);
  var nav=document.createElement('nav'); nav.className='sc-nav'; nav.setAttribute('aria-label','Meniu principal');
  MENU.forEach(function(m){
    var w=document.createElement('div'); if(m[3]) w.className='sc-on';
    var top; if(m[1]){ top=a(m[0],m[1],'sc-top'); } else { top=document.createElement('button'); top.type='button'; top.className='sc-top'; top.textContent=m[0]+' ▾'; }
    w.appendChild(top);
    if(m[2]){ var sb=document.createElement('div'); sb.className='sc-sub'; m[2].forEach(function(s){ sb.appendChild(a(s[0],abs(s[1]))); }); w.appendChild(sb); }
    nav.appendChild(w);
  });
  nav.appendChild(a(CTA[0],CTA[1],'sc-cta'));
  hin.appendChild(nav);
  bg.onclick=function(){ var o=h.classList.toggle('sc-open'); bg.setAttribute('aria-expanded',String(o)); };
  document.body.insertBefore(h,document.body.firstChild);

  // footer
  var f=document.createElement('footer'); f.className='sc-f';
  f.innerHTML='<div class="sc-cols"><div class="sc-in">'
    +'<div><img class="sc-logo-f" alt="Centrul de Dezvoltare SMART"><h4>Be SMART!</h4><p>Funcționăm pe un principiu simplu: dacă vrei să trăiești într-o comunitate mai bună, trebuie să contribui la formarea ei. De aceea, tot ceea ce reprezentăm începe cu soluții de interes comunitar care se traduc în afaceri cu un câștig măsurabil.</p></div>'
    +'<div><h4>HUB Galați</h4><p>Str. Brăilei nr. 3, etaj 1, Galați</p><p><a href="tel:+40318241597">+40 31 824 15 97</a></p></div>'
    +'<div><h4>HUB București</h4><p>Str. Blanduziei nr. 1, Sector 2, București</p><p><a href="tel:+40318241590">+40 31 824 15 90</a></p><p><a href="mailto:office@smart.org.ro">office@smart.org.ro</a></p></div>'
    +'<div><h4>Linkuri utile</h4><ul class="sc-legal"></ul></div>'
    +'</div></div><div class="sc-bar"><div>© <span class="sc-y"></span> <a href="'+SITE+'/">Centrul de Dezvoltare SMART</a> · Consultanță fonduri nerambursabile</div></div>';
  f.querySelector('.sc-logo-f').src=LOGO;
  f.querySelector('.sc-y').textContent=new Date().getFullYear();
  var ul=f.querySelector('.sc-legal');
  LEGAL.forEach(function(l){ var li=document.createElement('li'); var x=a(l[0],abs(l[1])); if(/\.pdf$/.test(l[1])){x.target='_blank';x.rel='noopener';} li.appendChild(x); ul.appendChild(li); });
  var li=document.createElement('li'); li.appendChild(a('Nota de informare – formular finanțări','confidentialitate.html')); ul.appendChild(li);
  document.body.appendChild(f);
})();
