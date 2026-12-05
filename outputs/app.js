const escapeHtml = value => String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const baseProducts = [
  { id:'aqua-cotton', name:'Aqua Blue Floral Print Cotton', desc:'Printed & woven • Sample available', price:560, image:'asset-04.jpeg', tag:'New', fabric:['Cotton','Printed'], colors:['Blue','Green','Teal'] },
  { id:'beige-satin', name:'Beige Floral Print Silk Satin', desc:'Printed & woven • Sample available', price:730, image:'asset-10.jpeg', tag:'Bestseller', fabric:['Satin','Printed'], colors:['Pink','Ivory','Coral','Gold'] },
  { id:'digital-viscose', name:'Digital Print Viscose Fabric', desc:'Printed & woven • Sample available', price:620, image:'asset-11.jpeg', tag:'Popular', fabric:['Viscose','Printed'], colors:['Blue','Pink','Teal'] },
  { id:'pink-poplin', name:'Baby Pink Solid Poplin', desc:'Soft everyday cotton • Sample available', price:495, image:'asset-03.jpeg', tag:'New', fabric:['Cotton','Plain'], colors:['Pink','Purple'] },
  { id:'embroidered-georgette', name:'Embroidered Georgette', desc:'Embroidered • Sample available', price:1350, image:'asset-16.jpeg', tag:'Premium', fabric:['Embroidered','Georgette'], colors:['Pink','Ivory','Maroon'] },
  { id:'floral-chiffon', name:'Garden Floral Chiffon', desc:'Lightweight print • Sample available', price:680, image:'asset-01.jpeg', tag:'New', fabric:['Chiffon','Printed'], colors:['Red','Green','Maroon'] },
  { id:'lavender-knit', name:'Lavender Stretch Knit', desc:'Soft stretch base • Sample available', price:540, image:'asset-03.jpeg', tag:'Popular', fabric:['Knits','Lycra & Spandex'], colors:['Purple','Mint'] },
  { id:'natural-linen', name:'Natural Textured Linen', desc:'Natural weave • Sample available', price:890, image:'asset-05.jpeg', tag:'Bestseller', fabric:['Linen','Cotton'], colors:['Ivory','Tan','Gold','White','Brown'] },
  { id:'printed-organza', name:'Colour Story Organza', desc:'Expressive print • Sample available', price:760, image:'asset-17.jpeg', tag:'New', fabric:['Organza','Printed'], colors:['Blue','Yellow','Pink','Teal'] },
  { id:'soft-knit', name:'Soft Cotton Knit', desc:'Comfortable knit • Sample available', price:590, image:'asset-06.jpeg', tag:'Popular', fabric:['Knits','Cotton'], colors:['Ivory','Grey','Navy'] },
  { id:'polyester-floral', name:'Floral Print Polyester', desc:'Bright printed base • Sample available', price:520, image:'asset-08.jpeg', tag:'New', fabric:['Polyester','Printed'], colors:['Red','Orange','Coral'] },
  { id:'gold-organza', name:'Soft Gold Organza', desc:'Lightweight occasion fabric • Sample available', price:820, image:'asset-02.jpeg', tag:'Premium', fabric:['Organza'], colors:['Gold','Ivory'] },
  { id:'teal-stretch', name:'Teal Stretch Jersey', desc:'Flexible knit base • Sample available', price:610, image:'asset-03.jpeg', tag:'Popular', fabric:['Lycra & Spandex','Knits'], colors:['Teal','Mint'] },
  { id:'blue-georgette', name:'Blue Floral Georgette', desc:'Soft drape • Sample available', price:940, image:'asset-16.jpeg', tag:'Bestseller', fabric:['Georgette','Embroidered'], colors:['Blue','Navy'] },
  { id:'black-polyester', name:'Black Polyester Base', desc:'Everyday solid • Sample available', price:510, image:'asset-07.jpeg', tag:'New', fabric:['Polyester'], colors:['Black','Grey','Brown'] }
];

const mergeProducts = source => { let removed = new Set(); try { removed = new Set(JSON.parse(localStorage.getItem('karan-admin-deleted-products')) || []); } catch {} const merged = new Map(baseProducts.filter(product => !removed.has(product.id)).map(product => [product.id, product])); (Array.isArray(source) ? source : []).filter(product => !removed.has(product.id)).forEach(product => merged.set(product.id, { ...merged.get(product.id), ...product })); return [...merged.values()].filter(product => product.available !== false && product.status !== 'draft'); };
let products = mergeProducts(window.KARAN_PRODUCTS || baseProducts);
const categoryImageSrc = image => /^(data:|https?:|blob:)/i.test(String(image||'')) ? image : `karan-homepage-assets/${image||'asset-01.jpeg'}`;
const renderFabricationCategories = categories => {
  const fabricationHost = document.getElementById('fabricChips');
  if (fabricationHost) fabricationHost.innerHTML = categories.slice(0,6).map((value,index) => { const image=window.KARAN_FABRICATION_IMAGES?.[value] || `asset-${String(index%18+1).padStart(2,'0')}.jpeg`; return `<button class="fabrication-chip" data-fabric="${escapeHtml(value)}"><img src="${escapeHtml(categoryImageSrc(image))}" alt="${escapeHtml(value)} fabric"><span>${escapeHtml(value)}</span></button>`; }).join('');
  const typeTrack = document.getElementById('typeTrack');
  if (typeTrack) typeTrack.innerHTML = categories.map((value,index) => {
    const image = window.KARAN_FABRICATION_IMAGES?.[value] || `asset-${String(index%18+1).padStart(2,'0')}.jpeg`;
    return `<a class="type-item" href="pages/shop.html?fabric=${encodeURIComponent(value)}"><img src="${escapeHtml(categoryImageSrc(image))}" alt="${escapeHtml(value)} fabric"><span>${escapeHtml(value)}</span></a>`;
  }).join('');
};
renderFabricationCategories(window.KARAN_FABRICATION_CATEGORIES||[]);
const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let cart = readStore('karan-cart', []);
let wishlist = new Set(readStore('karan-wishlist', []));
let currentCategory = '';
let currentColor = '';
let currentFabric = '';
let currentSearch = '';
let toastTimeout;

const money = value => value===null||value===undefined||value===''?'Price on request':`₹${Number(value).toLocaleString('en-IN')}`;
const imagePath = name => !name?'':/^(data:|https?:|blob:)/i.test(name)?name:name.startsWith('product-images/')?`karan-${name}`:`karan-homepage-assets/${name}`;
const colorLabel = color => typeof color==='string'?color:(color?.name||'Custom shade');
const productColorNames = product => (product.colors||[]).map(colorLabel);
function notify(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
}

function productCard(product) {
  const saved = wishlist.has(product.id);
  const detailUrl = `pages/fabric.html?id=${encodeURIComponent(product.id)}`;
  return `<article class="product-card" data-product-id="${product.id}">
    <div class="product-image"><a class="product-image-link" href="${detailUrl}" aria-label="View ${product.name} details">${product.image?`<img src="${imagePath(product.image)}" alt="${escapeHtml(product.imageAlt||product.name||'')}" loading="lazy">`:'<span class="product-photo-pending">Photo to be added</span>'}</a>${product.tag?`<span class="product-tag">${escapeHtml(product.tag)}</span>`:''}
      <button class="wish-toggle ${saved?'active':''}" data-wish="${product.id}" aria-label="${saved?'Remove':'Add'} ${product.name} ${saved?'from':'to'} wishlist" aria-pressed="${saved}">${saved?'♥':'♡'}</button></div>
    <div class="product-meta"><h3><a class="product-title-link" href="${detailUrl}">${escapeHtml(product.name)}</a></h3>${product.desc?`<p>${escapeHtml(product.desc)}</p>`:''}<div class="product-price">${money(product.price)} ${product.price==null?'':`<small>/ ${product.unit||'kg'}</small>`}</div>
      <div class="product-actions">${product.price==null?'<a class="secondary" href="pages/contact.html">Ask for a quote ↗</a>':`<button data-cart="${product.id}">＋ Add to Cart</button>`}<button class="secondary" data-sample="${product.id}">Request Free Sample ↗</button></div></div>
  </article>`;
}

function renderRails() {
  const arrivals = products.filter(product => product.tag === 'New').sort((a,b) => Date.parse(b.createdAt||b.updatedAt||0) - Date.parse(a.createdAt||a.updatedAt||0));
  document.getElementById('arrivalTrack').innerHTML = arrivals.map(productCard).join('');
  const best = [...products].sort((a,b) => (b.tag === 'Bestseller') - (a.tag === 'Bestseller'));
  const bestTrack = document.getElementById('bestTrack');
  bestTrack.classList.add('best-track');
  bestTrack.innerHTML = best.map(productCard).join('');
  const arrivalHasAny = arrivals.some(matches);
  document.getElementById('arrivalEmpty').hidden = arrivalHasAny;
  document.querySelectorAll('.product-card').forEach(card => {
    const product = products.find(item => item.id === card.dataset.productId);
    card.hidden = !matches(product);
  });
  refreshHeaderCounts();
}

function matches(product) {
  if (!product) return false;
  const query = currentSearch.trim().toLowerCase();
  const textMatch = !query || `${product.name} ${product.desc} ${product.fabric.join(' ')} ${productColorNames(product).join(' ')}`.toLowerCase().includes(query);
  const categoryMatch = !currentCategory || product.fabric.some(value => value.toLowerCase().includes(currentCategory.toLowerCase())) || product.name.toLowerCase().includes(currentCategory.toLowerCase());
  const colorMatch = !currentColor || productColorNames(product).includes(currentColor);
  const fabricMatch = !currentFabric || product.fabric.some(value => value.toLowerCase().includes(currentFabric.toLowerCase()));
  return textMatch && categoryMatch && colorMatch && fabricMatch;
}
function filteredProducts() { return products.filter(matches); }

function refreshHeaderCounts() {
  document.getElementById('cartCount').textContent = cart.reduce((sum,item) => sum + item.qty,0);
  document.getElementById('wishlistCount').textContent = wishlist.size;
}

function addToCart(id) {
  const entry = cart.find(item => item.id === id);
  if (entry) entry.qty += 1; else cart.push({id,qty:1});
  writeStore('karan-cart',cart);
  window.KaranAnalytics?.track('add_to_cart',{currency:'INR',value:Number(products.find(item=>item.id===id)?.price)||undefined,items:[{item_id:id}]});
  renderCart();
  notify(`${products.find(item=>item.id===id).name} added to your cart`);
}
function toggleWishlist(id) {
  wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
  writeStore('karan-wishlist',[...wishlist]);
  renderRails();
  renderCatalog();
  notify(wishlist.has(id) ? 'Saved to your wishlist' : 'Removed from your wishlist');
}

function renderCart() {
  const host = document.getElementById('cartItems');
  const lines = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return '';
    return `<div class="cart-row"><img src="${imagePath(product.image)}" alt=""><div><b>${product.name}</b><small>${item.qty} × ${money(product.price)} / metre</small></div><button data-remove-cart="${product.id}" aria-label="Remove ${product.name}">Remove</button></div>`;
  }).join('');
  host.innerHTML = lines || '<p class="modal-copy">Your cart is empty. Explore the fabric collection to add a selection.</p>';
  const total = cart.reduce((sum,item) => sum + (products.find(p=>p.id===item.id)?.price || 0) * item.qty,0);
  document.getElementById('cartTotal').textContent = cart.length ? `Subtotal: ${money(total)} / metre selections` : '';
  refreshHeaderCounts();
}
function headerPreview(type) {
  const panel = document.getElementById('headerPopover');
  const saved = products.filter(product => wishlist.has(product.id));
  const cartProducts = cart.map(item => ({...item, product:products.find(product=>product.id===item.id)})).filter(item=>item.product);
  const previewRows = (items, mode) => items.slice(0,3).map(item => {
    const product = mode === 'cart' ? item.product : item;
    const detail = mode === 'cart' ? `${item.qty} × ${money(product.price)} / metre` : `${money(product.price)} / metre`;
    return `<div class="popover-product"><img src="${imagePath(product.image)}" alt=""><div><b>${product.name}</b><small>${detail}</small></div></div>`;
  }).join('');
  const content = {
    account:`<span class="popover-kicker">YOUR KARAN ACCOUNT</span><h3>${readStore('karan-customer',null)?.name ? `Welcome back, ${readStore('karan-customer',null).name}` : 'Your account'}</h3><p>Keep your fabric enquiries and saved details close at hand.</p><button class="popover-action" type="button" data-open-auth>${readStore('karan-customer',null)?.name?'Manage your account':'Sign in or create an account'} <span>↗</span></button>`,
    wishlist:`<span class="popover-kicker">SAVED FOR LATER</span><h3>Your wishlist <small>${wishlist.size}</small></h3>${saved.length ? previewRows(saved,'wishlist') : '<p>You have no saved fabrics yet. Tap the heart on a fabric to save it here.</p>'}<a class="popover-action" href="pages/wishlist.html">View your wishlist <span>↗</span></a>`,
    cart:`<span class="popover-kicker">YOUR SELECTION</span><h3>Fabric enquiry <small>${cart.reduce((sum,item)=>sum+item.qty,0)}</small></h3>${cartProducts.length ? previewRows(cartProducts,'cart') : '<p>Your selection is empty. Explore the fabrics and add pieces to discuss with our team.</p>'}<a class="popover-action" href="pages/cart.html">Review your selection <span>↗</span></a>`
  };
  panel.innerHTML = content[type];
  panel.hidden = false;
  panel.dataset.open = type;
  document.querySelectorAll('[data-header-popover]').forEach(button => button.setAttribute('aria-expanded', String(button.dataset.headerPopover === type)));
}
function closeHeaderPopover() {
  const panel = document.getElementById('headerPopover');
  panel.hidden = true;
  delete panel.dataset.open;
  document.querySelectorAll('[data-header-popover]').forEach(button => button.setAttribute('aria-expanded','false'));
}
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden','false');
  document.getElementById('drawerShade').classList.add('open');
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden','true');
  document.getElementById('drawerShade').classList.remove('open');
}

function openModal(id, productName='') {
  closeCart();
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => backdrop.hidden = true);
  const backdrop = document.getElementById(id);
  backdrop.hidden = false;
  const firstField = backdrop.querySelector('input,textarea');
  if (id === 'sampleModal') document.getElementById('sampleFabric').value = productName;
  setTimeout(() => firstField?.focus(), 0);
}
function closeModal(backdrop) { backdrop.hidden = true; }

function openCatalog({category='',color='',fabric='',search='',wishlistOnly=false}={}) {
  currentCategory = category;
  currentColor = color;
  currentFabric = fabric;
  currentSearch = search;
  const catalog = document.getElementById('catalog');
  catalog.classList.add('open');
  catalog.dataset.wishlistOnly = wishlistOnly ? 'true' : 'false';
  const labels = [category,color,fabric,search && `“${search}”`,wishlistOnly && 'Wishlist'].filter(Boolean);
  document.getElementById('catalogLabel').textContent = labels.length ? `Showing: ${labels.join(' · ')}` : 'Browse our selected fabrics.';
  document.getElementById('clearFilters').hidden = !(category||color||fabric||search);
  document.getElementById('colorChips').querySelectorAll('[data-color]').forEach(button => button.classList.toggle('active', button.dataset.color === color));
  document.getElementById('fabricChips').querySelectorAll('[data-fabric]').forEach(button => button.classList.toggle('active', button.dataset.fabric === fabric));
  renderCatalog();
  catalog.scrollIntoView({behavior:'smooth',block:'start'});
}

function renderCatalog() {
  const wishlistOnly = document.getElementById('catalog').dataset.wishlistOnly === 'true';
  const results = filteredProducts().filter(product => !wishlistOnly || wishlist.has(product.id));
  document.getElementById('catalogGrid').innerHTML = results.map(productCard).join('');
  document.getElementById('catalogEmpty').hidden = results.length > 0;
}

function setCategory(category) {
  openCatalog({category});
}

function scrollRail(id, direction) {
  const rail = document.getElementById(id);
  const card = rail.querySelector('.product-card:not([hidden])');
  const distance = card ? card.getBoundingClientRect().width + 12 : rail.clientWidth * .8;
  rail.scrollBy({left:direction*distance,behavior:'smooth'});
}

document.addEventListener('click', event => {
  const cartButton = event.target.closest('[data-cart]');
  if (cartButton) { if (window.KaranAuth && !KaranAuth.require({type:'cart',id:cartButton.dataset.cart})) return; return addToCart(cartButton.dataset.cart); }
  const wishlistButton = event.target.closest('[data-wish]');
  if (wishlistButton) { if (window.KaranAuth && !KaranAuth.require({type:'wishlist',id:wishlistButton.dataset.wish})) return; return toggleWishlist(wishlistButton.dataset.wish); }
  const sampleButton = event.target.closest('[data-sample]');
  if (sampleButton) {
    const product = products.find(item=>item.id===sampleButton.dataset.sample);
    return openModal('sampleModal',product?.name || '');
  }
  if (event.target.closest('[data-open-sample]')) { event.preventDefault(); return openModal('sampleModal'); }
  if (event.target.closest('[data-open-contact]')) { event.preventDefault(); return openModal('contactModal'); }
  const categoryLink = event.target.closest('[data-category-link]');
  if (categoryLink) { event.preventDefault(); document.getElementById('mainNav').classList.remove('open'); location.href=`pages/shop.html?fabric=${encodeURIComponent(categoryLink.dataset.categoryLink)}`; }
  const catalogLink = event.target.closest('a[href="#catalog"]');
  if (catalogLink) { event.preventDefault(); location.href='pages/shop.html'; }
  const remove = event.target.closest('[data-remove-cart]');
  if (remove) { cart=cart.filter(item=>item.id!==remove.dataset.removeCart); writeStore('karan-cart',cart); renderCart(); }
});

document.getElementById('searchForm').addEventListener('submit',event=>{
  event.preventDefault();
  const query=document.getElementById('searchInput').value.trim();
  location.href=`pages/shop.html${query?`?q=${encodeURIComponent(query)}`:''}`;
});
document.getElementById('searchInput').addEventListener('input',event=>{
  currentSearch=event.target.value.trim();
  renderRails();
  if (currentSearch.length >= 2) document.getElementById('arrivalEmpty').hidden = filteredProducts().length>0;
  else document.getElementById('arrivalEmpty').hidden=true;
});
document.getElementById('searchToggle').addEventListener('click',()=>{
  const header=document.querySelector('.site-header');
  header.classList.toggle('search-open');
  if(header.classList.contains('search-open')) document.getElementById('searchInput').focus();
});
document.getElementById('menuToggle').addEventListener('click',event=>{
  const nav=document.getElementById('mainNav');
  const open=nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded',String(open));
});
const setupSampleMenus=()=>{const menus=[...document.querySelectorAll('.nav-samples')];const setOpen=(menu,open)=>{menu.dataset.open=String(open);menu.querySelector('.samples-menu-toggle').setAttribute('aria-expanded',String(open))};menus.forEach(menu=>{const toggle=menu.querySelector('.samples-menu-toggle');menu.addEventListener('pointerenter',()=>{if(matchMedia('(hover: hover)').matches)setOpen(menu,true)});menu.addEventListener('pointerleave',()=>{if(menu.dataset.pinned!=='true'&&!menu.contains(document.activeElement))setOpen(menu,false)});menu.addEventListener('focusin',()=>setOpen(menu,true));menu.addEventListener('focusout',event=>{if(!menu.contains(event.relatedTarget))setOpen(menu,false)});toggle.addEventListener('click',event=>{event.stopPropagation();const open=menu.dataset.pinned!=='true';menus.forEach(item=>{const selected=item===menu&&open;item.dataset.pinned=String(selected);setOpen(item,selected)});if(!open)toggle.blur()})});document.addEventListener('click',event=>{if(!event.target.closest('.nav-samples'))menus.forEach(menu=>{menu.dataset.pinned='false';setOpen(menu,false)})});document.addEventListener('keydown',event=>{if(event.key==='Escape'){const active=menus.find(menu=>menu.dataset.open==='true');menus.forEach(menu=>{menu.dataset.pinned='false';setOpen(menu,false)});active?.querySelector('.samples-menu-toggle').blur()}})};setupSampleMenus();
document.querySelectorAll('[data-header-popover]').forEach(button=>button.addEventListener('click',event=>{
  event.stopPropagation();
  if(button.dataset.headerPopover==='account'&&window.KaranAuth){return KaranAuth.open()}
  const panel=document.getElementById('headerPopover');
  if(!panel.hidden&&panel.dataset.open===button.dataset.headerPopover) closeHeaderPopover();
  else headerPreview(button.dataset.headerPopover);
}));
document.addEventListener('click',event=>{if(!event.target.closest('#headerPopover')&&!event.target.closest('[data-header-popover]'))closeHeaderPopover();});
document.addEventListener('karan:auth-complete',event=>{const action=event.detail?.action;if(action?.type==='cart')addToCart(action.id);else if(action?.type==='wishlist')toggleWishlist(action.id)});
document.getElementById('cartClose').addEventListener('click',closeCart);
document.getElementById('drawerShade').addEventListener('click',closeCart);
document.getElementById('catalogClose').addEventListener('click',()=>document.getElementById('catalog').classList.remove('open'));
document.getElementById('clearFilters').addEventListener('click',()=>openCatalog());

document.getElementById('arrivalPrev').addEventListener('click',()=>scrollRail('arrivalViewport',-1));
document.getElementById('arrivalNext').addEventListener('click',()=>scrollRail('arrivalViewport',1));
document.getElementById('bestPrev').addEventListener('click',()=>scrollRail('bestViewport',-1));
document.getElementById('bestNext').addEventListener('click',()=>scrollRail('bestViewport',1));
document.getElementById('typePrev').addEventListener('click',()=>document.getElementById('typeViewport').scrollBy({left:-180,behavior:'smooth'}));
document.getElementById('typeNext').addEventListener('click',()=>document.getElementById('typeViewport').scrollBy({left:180,behavior:'smooth'}));

const defaultLocations=[
  {id:'gandhinagar-delhi',name:'Gandhinagar',type:'Main Head Office',region:'Gandhinagar, Delhi, India',address:'',mapUrl:'',phone:'7065094416',workingDays:'Tuesday–Sunday',hours:'',description:'Our main head office supports fabric sourcing, sales and business enquiries.',active:true},
  {id:'surat-gujarat',name:'Surat',type:'Manufacturing Plant',region:'Surat, Gujarat, India',address:'',mapUrl:'',phone:'7065094416',workingDays:'Tuesday–Sunday',hours:'',description:'Our manufacturing plant supports production and fabric requirements.',active:true},
  {id:'panipat-haryana',name:'Panipat',type:'Warehouse',region:'Panipat, Haryana, India',address:'',mapUrl:'',phone:'7065094416',workingDays:'Tuesday–Sunday',hours:'',description:'Our warehouse supports stock coordination and dispatch enquiries.',active:true},
  {id:'ghaziabad-loni',name:'Ghaziabad–Loni',type:'Second Branch',region:'Ghaziabad–Loni, Uttar Pradesh, India',address:'',mapUrl:'',phone:'7065094416',workingDays:'Tuesday–Sunday',hours:'',description:'Our second branch supports local business and fabric enquiries.',active:true}
];
const locationSelectors=document.getElementById('locationSelectors');
const locationDetails=document.getElementById('locationDetails');
const getLocations=()=>{const saved=readStore('karan-admin-settings',{}).locations;return (Array.isArray(saved)?saved:defaultLocations).filter(location=>location.active!==false)};
const getLocationMapUrl=location=>{const candidate=(location.mapUrl||'').trim();if(candidate){try{const parsed=new URL(candidate);if(parsed.protocol==='https:'&&(parsed.hostname==='maps.app.goo.gl'||parsed.hostname==='maps.google.com'||parsed.hostname.endsWith('.google.com')))return parsed.href}catch{} }const query=location.address||candidate||location.region||`${location.name}, India`;return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`};
const renderLocationSelectors=()=>{if(!locationSelectors)return;locationSelectors.innerHTML=getLocations().map((location,index)=>`<button class="location-selector" type="button" data-location="${escapeHtml(location.id)}" aria-expanded="false" aria-controls="locationDetails"><span class="location-index">${String(index+1).padStart(2,'0')}</span><span class="location-name"><b>${escapeHtml(location.name)}</b><small>${escapeHtml(location.region||'India')}</small></span><span class="location-toggle" aria-hidden="true">+</span></button>`).join('')};
renderLocationSelectors();
locationSelectors?.addEventListener('click',event=>{
  const button=event.target.closest('[data-location]');if(!button)return;
  const alreadyOpen=button.getAttribute('aria-expanded')==='true';
  locationSelectors.querySelectorAll('[data-location]').forEach(item=>item.setAttribute('aria-expanded','false'));
  if(alreadyOpen){locationDetails.hidden=true;locationDetails.innerHTML='';return;}
  const location=getLocations().find(item=>item.id===button.dataset.location);if(!location)return;
  button.setAttribute('aria-expanded','true');
  const phone=(location.phone||'').replace(/[^+\d]/g,'');const phoneLink=phone?`<a href="tel:${escapeHtml(phone)}">${escapeHtml(location.phone)}</a>`:'<b>Contact details to be added</b>';
  const info=[location.address?`<div><span>Office / facility address</span><b>${escapeHtml(location.address)}</b></div>`:`<div><span>Area / city</span><b>${escapeHtml(location.region||'India')}</b></div>`,`<div><span>Sales &amp; business enquiries</span>${phoneLink}</div>`,location.workingDays?`<div><span>Working days</span><b>${escapeHtml(location.workingDays)}</b></div>`:'',location.hours?`<div><span>Business hours</span><b>${escapeHtml(location.hours)}</b></div>`:''].filter(Boolean).join('');
  const call=phone?`<a class="button outline" href="tel:${escapeHtml(phone)}">Call ${escapeHtml(location.phone)} <span class="cta-arrow">↗</span></a>`:'';
  const whatsapp=phone?`<a class="button primary" href="https://wa.me/${encodeURIComponent(phone.replace(/^\+/,''))}?text=${encodeURIComponent(`Hello, I would like to enquire about fabric support for ${location.name}, ${location.region||''}.`)}" target="_blank" rel="noreferrer">Connect on WhatsApp <span class="cta-arrow">↗</span></a>`:'';
  const mapLink=`<a class="button outline location-map-link" href="${escapeHtml(getLocationMapUrl(location))}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>View location on map <span class="cta-arrow">↗</span></a>`;
  locationDetails.innerHTML=`<div class="location-detail-copy"><span class="eyebrow">${escapeHtml(location.type||'Location')}</span><h3>${escapeHtml(location.name)}</h3><p>${escapeHtml(location.description||'Connect with our team about fabrics, samples and B2B enquiries.')}</p><div class="location-info-grid">${info}</div></div><div class="location-detail-actions">${mapLink}${call}${whatsapp}</div>`;
  locationDetails.hidden=false;
});
window.addEventListener('storage',event=>{if(event.key==='karan-admin-settings'){renderLocationSelectors();if(locationDetails){locationDetails.hidden=true;locationDetails.innerHTML=''}}});const typeViewport=document.getElementById('typeViewport');
let typeTimer;
let typePaused=false;
function moveTypes() {
  if(typePaused||document.hidden)return;
  const end=typeViewport.scrollWidth-typeViewport.clientWidth;
  if(end<=0)return;
  if(typeViewport.scrollLeft>=end-4) typeViewport.scrollTo({left:0,behavior:'smooth'});
  else typeViewport.scrollBy({left:90,behavior:'smooth'});
}
function startTypeScroll(){clearInterval(typeTimer);typeTimer=setInterval(moveTypes,4300);}
typeViewport.addEventListener('mouseenter',()=>typePaused=true);
typeViewport.addEventListener('mouseleave',()=>typePaused=false);
typeViewport.addEventListener('focusin',()=>typePaused=true);
typeViewport.addEventListener('focusout',()=>typePaused=false);
document.addEventListener('visibilitychange',moveTypes);
startTypeScroll();

document.getElementById('moreColors').addEventListener('click',event=>{
  const extras=[...document.querySelectorAll('.extra-color')];
  const reveal=extras[0].hidden;
  extras.forEach(button=>button.hidden=!reveal);
  event.currentTarget.textContent=reveal?'Fewer colours −':'More colours +';
});
document.getElementById('colorChips').addEventListener('click',event=>{
  const button=event.target.closest('[data-color]');if(!button)return;
  location.href=`pages/shop.html?color=${encodeURIComponent(button.dataset.color)}`;
});
document.getElementById('fabricChips').addEventListener('click',event=>{
  const button=event.target.closest('[data-fabric]');if(!button)return;
  location.href=`pages/shop.html?fabric=${encodeURIComponent(button.dataset.fabric)}`;
});

document.querySelectorAll('[data-close-modal]').forEach(button=>button.addEventListener('click',()=>closeModal(button.closest('.modal-backdrop'))));
document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',event=>{if(event.target===backdrop)closeModal(backdrop);}));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
    closeCart();
    closeHeaderPopover();
  }
});

function sendWhatsApp(form,subject){
  const details=[...new FormData(form).entries()].filter(([,value])=>String(value).trim()).map(([key,value])=>`${key}: ${value}`);
  const message=`${subject} — Karan Clothing\n${details.join('\n')}`;
  const link=document.createElement('a');
  link.href=`https://wa.me/917065094416?text=${encodeURIComponent(message)}`;
  link.target='_blank';link.rel='noopener noreferrer';link.click();
  form.reset();form.closest('.modal-backdrop').hidden=true;
  notify('WhatsApp opened with a draft. Review it and tap Send.');
}
document.getElementById('sampleForm').addEventListener('submit',event=>{event.preventDefault();sendWhatsApp(event.currentTarget,'Free fabric sample request');});
document.getElementById('contactForm').addEventListener('submit',event=>{event.preventDefault();sendWhatsApp(event.currentTarget,'Wholesale and sourcing enquiry');});
document.getElementById('newsletterForm').addEventListener('submit',event=>{
  event.preventDefault();const form=event.currentTarget;const email=new FormData(form).get('email');
  const subscribers=readStore('karan-newsletter',[]);if(!subscribers.includes(email)){subscribers.push(email);writeStore('karan-newsletter',subscribers);}
  form.reset();notify('Thanks — email saved in this browser. Mailing list is not connected yet.');
});

renderRails();
renderCart();
window.addEventListener('storage', event => {
  if (event.key === 'karan-admin-settings') {
    try {
      const settings = JSON.parse(event.newValue || '{}');
      if (Array.isArray(settings.fabricationCategoryDetails)) window.KARAN_FABRICATION_DETAILS=settings.fabricationCategoryDetails;
      window.KARAN_FABRICATION_CATEGORIES = Array.isArray(settings.fabricationCategoryDetails) ? settings.fabricationCategoryDetails.map(item=>item.label) : Array.isArray(settings.productPageFabrications) ? settings.productPageFabrications : [...(window.KARAN_DEFAULT_FABRICATION_CATEGORIES||[])];
      window.KARAN_FABRICATION_IMAGES = Object.fromEntries((window.KARAN_FABRICATION_DETAILS||[]).map(item=>[item.label,item.image]));
      renderFabricationCategories(window.KARAN_FABRICATION_CATEGORIES);
    } catch {}
    return;
  }
  if (event.key !== 'karan-admin-products') return;
  try {
    const saved = JSON.parse(event.newValue || '[]');
    products = mergeProducts(saved);
    renderRails();
    renderCatalog();
    renderCart();
  } catch {}
});
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('[data-static-src]').forEach(image=>{image.src=image.dataset.staticSrc;});
}
