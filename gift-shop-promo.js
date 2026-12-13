/* Website-only shopping discovery. No external redirects, user data, or gameplay changes. */
(function(){
  'use strict';
  if (!['posadaxmas.com','www.posadaxmas.com'].includes(location.hostname) || window.top !== window.self) return;
  const page=location.pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/';
  const game=['/play','/pinata','/tamalazo','/trineo'].includes(page);
  const style=document.createElement('style');
  style.textContent='.ps-shop-promo{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;width:100%;margin:14px auto;padding:14px 16px;border:1px solid #f5a52488;border-radius:16px;background:linear-gradient(125deg,#35244f,#26395b);color:#fff8ec;text-decoration:none;font:800 15px/1.35 system-ui,sans-serif;text-align:left;position:relative;z-index:1}.ps-shop-promo:hover{border-color:#ffd36a}.ps-shop-promo:focus-visible{outline:3px solid #ffd36a;outline-offset:3px}.ps-shop-promo strong{display:block;font-size:17px;color:#fff8ec}.ps-shop-promo small{display:block;color:#e4dded;font-size:12px;font-weight:600;margin-top:3px}.ps-shop-promo .ps-shop-go{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 13px;background:#ffd36a;color:#211b2e;border-radius:10px;font-weight:900;white-space:nowrap}.ps-shop-compact{padding:10px 12px;margin:10px auto;justify-content:center;text-align:center}.ps-shop-compact strong{font-size:14px}.ps-shop-compact .ps-shop-go{min-height:34px;font-size:12px}.ps-shop-host{max-width:680px;width:calc(100% - 32px)}';
  document.head.append(style);
  function language(){try{const l=localStorage.getItem('posada-lang');if(l==='es'||l==='en')return l;}catch(e){}return document.documentElement.lang==='es'?'es':'en';}
  function copy(a){const es=language()==='es';a.querySelector('strong').textContent=es?'🎁 Guía de regalos navideños':'🎁 Christmas gift guide';a.querySelector('small').textContent=es?'Ideas para toda la familia · Presupuestos de hasta $15 y más':'Ideas for the whole family · Budgets up to $15 and more';a.querySelector('.ps-shop-go').textContent=es?'Ver regalos →':'Shop gifts →';}
  function add(target,placement,where='append',compact=false){
    if(!target||target.querySelector('[data-ps-shop="'+placement+'"]')||document.querySelector('[data-ps-shop="'+placement+'"]'))return;
    const a=document.createElement('a');a.className='ps-shop-promo'+(compact?' ps-shop-compact':'')+(page==='/host'?' ps-shop-host':'');a.href='/regalos';a.dataset.psShop=placement;
    a.innerHTML='<span><strong></strong><small></small></span><span class="ps-shop-go"></span>';copy(a);
    a.addEventListener('click',()=>{if(typeof window.psTrack==='function')window.psTrack('gift_shop_entry',{placement:placement,page:page});});
    if(where==='after')target.after(a);else if(where==='before')target.before(a);else target.append(a);
  }
  function mount(){
    if(page==='/')add(document.querySelector('header.hero'),'home_hero','after');
    if(page==='/juegos')add(document.querySelector('main .sub'),'games_hub','after');
    if(page==='/host')add(document.getElementById('app'),'organizer','before',true);
    if(page==='/ideas')add(document.getElementById('app'),'gift_recommendations','before');
    if(page==='/friends')add(document.getElementById('intro'),'friends_hub','after',true);
    if(page==='/play'){add(document.querySelector('#menu .card'),'posada_menu','append',true);add(document.querySelector('#results .card'),'posada_results','append',true);}
    if(page==='/pinata'){add(document.querySelector('#result .foot'),'pinata_results','append',true);add(document.getElementById('arcHost'),'pinata_arcade','before',true);}
    if(page==='/tamalazo'||page==='/trineo'){add(document.querySelector('#start .card'),page.slice(1)+'_menu','append',true);add(document.querySelector('#over .card'),page.slice(1)+'_results','append',true);}
    document.querySelectorAll('[data-ps-shop]').forEach(copy);
  }
  mount();
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-l],[data-lang]'))setTimeout(mount,0);});
  new MutationObserver(mount).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
