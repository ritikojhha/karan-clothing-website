(() => {
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if(document.getElementById('homeCollections')){
    const saved=read('karan-admin-collections',null);
    if(Array.isArray(saved)){
      const items=saved.filter(item=>item.published!==false).slice(0,4);
      document.getElementById('homeCollections').innerHTML=items.map((item,index)=>`<a class="collection-card" href="pages/collections.html#collection-${index+1}"><img src="karan-homepage-assets/${escape(item.image)}" alt="${escape(item.title)}"><span><b>${escape(item.title)}</b><small>${escape(item.description)}</small></span></a>`).join('')||'<p class="review-preview-empty">New fabric collections are being prepared.</p>';
    }
    const approved=read('karan-admin-reviews',[]).filter(item=>item.status==='approved').slice(0,4);
    const reviewHost=document.getElementById('homeReviews');
    reviewHost.innerHTML=approved.length?approved.map(item=>`<article><div class="stars" aria-label="${Number(item.rating)||5} out of 5 stars">${'★'.repeat(Math.max(1,Math.min(5,Number(item.rating)||5)))}</div><blockquote>“${escape(item.text)}”</blockquote><footer><b>${escape(item.name)}</b>${escape(item.role||'')}${item.source==='admin-editorial'?'<small>Brand editorial note</small>':''}</footer></article>`).join(''):'<p class="review-preview-empty">Customer reviews will appear here after they are approved.</p>';
  }
  const applicationHost=document.getElementById('applicationCards');
  const renderApplicationCategories=()=>{
    if(!applicationHost)return;
    const categories=window.KARAN_APPLICATION_CATEGORIES||[];
    const products=(window.KARAN_PRODUCTS||[]).filter(product=>product.available!==false&&product.status!=='draft');
    const uses=product=>Array.isArray(product.finishedProducts)?product.finishedProducts:String(product.finishedProducts||'').split(',').map(value=>value.trim()).filter(Boolean);
    const categoryCard=category=>{
      const count=products.filter(product=>uses(product).some(value=>value.toLowerCase()===category.label.toLowerCase())).length;
      const categoryImage=/^(data:|https?:|blob:)/i.test(String(category.image||''))?category.image:`karan-homepage-assets/${category.image||'asset-01.jpeg'}`;
      return `<a class="collection-card application-card" data-category-id="${escape(category.id)}" href="pages/shop.html?application=${encodeURIComponent(category.label)}"><img src="${escape(categoryImage)}" alt="Fabric options for ${escape(category.label)}"><span><b>${escape(category.label)}</b><small>${escape(category.description)}${count?` · ${count} fabric${count===1?'':'s'}`:''}</small></span></a>`;
    };
    const viewAll=`<a class="collection-card application-more-card" href="pages/garments.html"><span><b>View All</b><small>Explore every garment</small><i aria-hidden="true">↗</i></span></a>`;
    applicationHost.innerHTML=categories.slice(0,7).map(categoryCard).join('')+viewAll;
  };
  renderApplicationCategories();
  window.addEventListener('storage',event=>{if(event.key!=='karan-admin-settings')return;try{const saved=JSON.parse(event.newValue||'{}');if(Array.isArray(saved.garmentCategoryDetails))window.KARAN_APPLICATION_CATEGORIES=saved.garmentCategoryDetails;else if(Array.isArray(saved.productPageGarments))window.KARAN_APPLICATION_CATEGORIES=saved.productPageGarments.map((label,index)=>({id:`custom-${index+1}`,label,image:'asset-01.jpeg',description:`Explore fabrics suited to ${String(label).toLowerCase()}.`}));renderApplicationCategories()}catch{}});
  const priceHost=document.getElementById('priceCards');
  if(priceHost){
    const bands=[
      {id:'under-200',label:'Under ₹200',image:'asset-03.jpeg',matches:p=>p.unit==='kg'&&Number(p.price)<200},
      {id:'under-400',label:'Under ₹400',image:'asset-04.jpeg',matches:p=>p.unit==='kg'&&Number(p.price)<400},
      {id:'under-600',label:'Under ₹600',image:'asset-05.jpeg',matches:p=>p.unit==='kg'&&Number(p.price)<600},
      {id:'under-800',label:'Under ₹800',image:'asset-10.jpeg',matches:p=>p.unit==='kg'&&Number(p.price)<800},
      {id:'800-plus',label:'₹800 and above',image:'asset-16.jpeg',matches:p=>p.unit==='kg'&&Number(p.price)>=800}
    ];
    const products=(window.KARAN_PRODUCTS||[]).filter(product=>product.available!==false&&product.status!=='draft');
    priceHost.innerHTML=bands.map(band=>{const count=products.filter(product=>product.unit!=='metre'&&band.matches(product)).length;return `<a class="price-card" href="pages/shop.html?priceBand=${encodeURIComponent(band.id)}"><img src="karan-homepage-assets/${escape(band.image)}" alt="Fabric priced ${escape(band.label)} per kilogram"><span class="price-card-copy"><b>${escape(band.label)}</b><small>per kg</small><em>${count?`${count} fabric${count===1?'':'s'}`:'View matching fabrics'} <i>↗</i></em></span></a>`}).join('');
  }
  const settings=read('karan-admin-settings',{});
  if(settings.footerHeadline)document.querySelectorAll('.footer-promise h2').forEach(el=>el.textContent=settings.footerHeadline);
  if(settings.heroTitle){const heading=document.querySelector('.hero h1');if(heading)heading.textContent=settings.heroTitle;}
  let phone=String(settings.phone||'').replace(/\D/g,'');
  if(phone){if(phone.length===10)phone=`91${phone}`;document.querySelectorAll('a[href^="tel:"]').forEach(link=>link.href=`tel:+${phone}`);document.querySelectorAll('a[href*="wa.me/"]').forEach(link=>{const url=new URL(link.href);url.pathname=`/${phone}`;link.href=url.toString();});document.querySelectorAll('.footer-contact-grid a[href^="tel:"]').forEach(link=>link.textContent=`+${phone}`);}
  if(settings.location)document.querySelectorAll('.footer-contact-grid > div:first-child p').forEach(el=>el.textContent=settings.location);
  if(settings.hours)document.querySelectorAll('.footer-contact-grid > div:nth-child(2) p').forEach(el=>el.textContent=settings.hours);
  const pageSlug=document.body.dataset.slug||((location.pathname.endsWith('/')||/\/index\.html$/i.test(location.pathname))?'home':'');
  const pageOverrides=read('karan-admin-pages',{}),pageCopy=pageSlug==='about'?null:pageOverrides[pageSlug];
  window.addEventListener('storage',event=>{if(event.key==='karan-admin-pages')location.reload()});
  if(pageCopy){
    if(pageCopy.browserTitle)document.title=pageCopy.browserTitle;
    const descriptionMeta=document.querySelector('meta[name="description"]');
    if(pageCopy.description&&descriptionMeta)descriptionMeta.content=pageCopy.description;
    const home=pageSlug==='home',hero=home?document.querySelector('.hero'):document.querySelector('.page-hero');
    if(pageCopy.heading){const heading=home?document.querySelector('.hero-copy h1'):hero?.querySelector('h1')||document.querySelector('.career-detail-copy h1');if(heading)heading.textContent=pageCopy.heading;}
    if(pageCopy.kicker){const kicker=home?document.querySelector('.hero-copy .eyebrow'):hero?.querySelector('.eyebrow');if(kicker)kicker.textContent=pageCopy.kicker;}
    if(pageCopy.description){const summary=home?document.querySelector('.hero-copy>p'):hero?.querySelector('p');if(summary)summary.textContent=pageCopy.description;}
    if(pageCopy.content){const block=document.createElement('section');block.className='page-admin-copy';block.setAttribute('aria-label','Additional page information');block.innerHTML=String(pageCopy.content).split(/\n\s*\n/).map(paragraph=>`<p>${escape(paragraph)}</p>`).join('');if(home&&hero)hero.insertAdjacentElement('afterend',block);else{const target=document.getElementById('pageContent');if(target)target.insertAdjacentElement('afterbegin',block);else document.querySelector('main')?.append(block)}}
  }
})();
