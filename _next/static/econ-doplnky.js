(function(){
  var KEY='econ-cookies', BASE='/propozice-econ-kv-digitalneucto-next';
  function ulozene(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function uloz(v){try{localStorage.setItem(KEY,JSON.stringify({volba:v,cas:new Date().toISOString()}))}catch(e){}}
  function lista(){
    if(document.querySelector('.cookie-lista'))return;
    var d=document.createElement('div');
    d.className='cookie-lista';d.setAttribute('role','dialog');d.setAttribute('aria-label','Nastavenie cookies');
    d.innerHTML='<p>Na tomto webe používame iba nevyhnutné cookies. Analytické a marketingové cookies použijeme len s vaším súhlasom. <a href="'+BASE+'/ochrana-osobnych-udajov/">Viac informácií</a></p>'+
      '<div class="cookie-tl"><button type="button" data-cookie="nevyhnutne">Len nevyhnutné</button><button type="button" class="hl-tl" data-cookie="vsetky">Prijať všetky</button></div>';
    document.body.appendChild(d);
  }
  function start(){ if(!ulozene()) lista(); }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();

  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-cookie]');
    if(b){uloz(b.getAttribute('data-cookie'));var l=document.querySelector('.cookie-lista');if(l)l.remove();return;}
    if(e.target.closest&&e.target.closest('.cookie-zmena')){e.preventDefault();lista();var t=document.querySelector('.cookie-lista button');if(t)t.focus();}
  });

  document.addEventListener('submit',function(e){
    var f=e.target;
    if(!f.classList||!f.classList.contains('ponuka-form'))return;
    e.preventDefault();
    var st=f.querySelector('.ponuka-stav');
    function hlas(t,c){if(st){st.textContent=t;st.className='ponuka-stav '+c;}}
    if(f.elements.web&&f.elements.web.value)return;
    var meno=f.elements.meno.value.trim(), mail=f.elements.email.value.trim();
    if(!meno){hlas('Prosím, vyplňte meno alebo názov firmy.','chyba');f.elements.meno.focus();return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){hlas('Prosím, zadajte platný e-mail, aby sme vám mohli poslať ponuku.','chyba');f.elements.email.focus();return;}
    if(f.elements.suhlas&&!f.elements.suhlas.checked){hlas('Prosím, zaškrtnite súhlas so spracovaním osobných údajov.','chyba');f.elements.suhlas.focus();return;}
    var r=[
      'Meno / firma: '+meno,
      'E-mail: '+mail,
      'Telefón: '+(f.elements.telefon.value.trim()||'–'),
      'Právna forma: '+f.elements.forma.value,
      'DPH: '+f.elements.dph.value,
      'Počet účtovných položiek mesačne: '+f.elements.doklady.value,
      'Zamestnanci: '+f.elements.zamestnanci.value,
      'Prevzatie od iného účtovníka: '+(f.elements.prechod.checked?'áno':'nie'),
      '',
      'Poznámka:',
      f.elements.poznamka.value.trim()||'–',
      '',
      'Súhlas so spracovaním osobných údajov: áno'
    ].join('\n');
    var url='mailto:econkv@gmail.com?subject='+encodeURIComponent('Dopyt na cenovú ponuku – DigitálneÚčto.sk')+'&body='+encodeURIComponent(r);
    hlas('Otvára sa váš e-mailový program s pripraveným dopytom. Potom ho už len odošlite.','ok');
    window.location.href=url;
  });
})();
