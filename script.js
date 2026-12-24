const categories = [
  ["Electronics","💻"],["Mobile Phones","📱"],["Computers & Accessories","🖥️"],["TVs & Audio","📺"],["Home & Kitchen","🍳"],["Fashion","👕"],["Beauty & Health","💄"],["Baby & Kids","🧸"],["Sports & Fitness","🏋️"],["Books & Stationery","📚"],["Automotive","🚗"],["More Categories","▦"]
];
const products = [
  {name:"Laptop Computer",cat:"Computers & Accessories",icon:"💻",tag:"Recommended"},
  {name:"Smartphone",cat:"Mobile Phones",icon:"📱",tag:"New Arrivals"},
  {name:"Wireless Headphones",cat:"Electronics",icon:"🎧",tag:"Best Sellers"},
  {name:"Smartwatch",cat:"Electronics",icon:"⌚",tag:"Deals"},
  {name:"Sports Sneakers",cat:"Sports & Fitness",icon:"👟",tag:"Recommended"},
  {name:"Blender",cat:"Home & Kitchen",icon:"🥤",tag:"New Arrivals"},
  {name:"Fashion Hoodie",cat:"Fashion",icon:"🧥",tag:"Best Sellers"},
  {name:"Beauty Set",cat:"Beauty & Health",icon:"🧴",tag:"Deals"},
  {name:"Children's Toy",cat:"Baby & Kids",icon:"🧸",tag:"Recommended"},
  {name:"Notebook Set",cat:"Books & Stationery",icon:"📒",tag:"New Arrivals"},
  {name:"Bluetooth Speaker",cat:"TVs & Audio",icon:"🔊",tag:"Best Sellers"},
  {name:"Fitness Dumbbells",cat:"Sports & Fitness",icon:"🏋️",tag:"Deals"}
];
const slides=[
  ["Shop eYuMie,","Shop eYuMie,<br>Shop With Pride","A wide product range. Secure payments. Reliable delivery."],
  ["Discover more","Discover More,<br>Enjoy More","Explore products across our growing catalogue."],
  ["Delivery you can trust","Shop Today,<br>We Deliver to your door step","Serving Kampala, Mukono, Mbale, Iganga, Kamuli and Jinja."]
];
let slide=0, activeTab="Recommended", activeCategory="All", cart=(()=>{try{return JSON.parse(localStorage.getItem("eyumie_cart")||"{}") }catch{return {}}})(), wished=new Set();
const $=id=>document.getElementById(id);
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function renderCategories(){
  $("categoryNav").innerHTML=categories.map(([name])=>`<button data-category="${name}">${name}</button>`).join("");
  $("categoryTiles").innerHTML=categories.slice(0,10).map(([name,icon])=>`<button class="category-tile" data-category="${name}"><span>${icon}</span><b>${name}</b></button>`).join("");
}
function filteredProducts(){
  let q=$("searchInput").value.trim().toLowerCase();
  let list=products.filter(p=>(activeTab==="Recommended"||p.tag===activeTab)&&(activeCategory==="All"||p.cat===activeCategory)&&(!q||(p.name+" "+p.cat).toLowerCase().includes(q)));
  if($("sortSelect").value==="az") list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function safeText(value){return String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]))}
function renderProducts(){
  const list=filteredProducts();
  $("resultCount").textContent=`Showing ${list.length} catalogue preview items. Product prices are intentionally not invented.`;
  $("productGrid").innerHTML=list.map(p=>{const key=p.name;return `<article class="product-card"><button class="wish" data-wish="${safeText(key)}" aria-label="Add ${safeText(key)} to wishlist">${wished.has(key)?"♥":"♡"}</button><div class="product-art">${p.imageUrl?`<img src="${safeText(p.imageUrl)}" alt="${safeText(p.name)}" loading="lazy">`:p.icon}</div><h3>${safeText(p.name)}</h3><div class="price">${safeText(p.priceLabel||"Price to be confirmed")}</div><div class="stock">✓ ${safeText(p.availability||"Catalogue preview")}</div><button class="add-cart" data-add="${safeText(key)}">＋ Add to Cart</button></article>`}).join("")||`<p class="muted">No matching products. Try another category or search.</p>`;
}
function setSlide(n){slide=(n+slides.length)%slides.length;$("heroTitle").innerHTML=slides[slide][1];$("heroText").textContent=slides[slide][2];$("heroDots").innerHTML=slides.map((_,i)=>`<button class="${i===slide?"active":""}" data-slide="${i}" aria-label="Slide ${i+1}"></button>`).join("")}
function updateCart(){
 try{localStorage.setItem("eyumie_cart",JSON.stringify(cart))}catch{}
 const count=Object.values(cart).reduce((a,b)=>a+b,0);$("cartCount").textContent=count;$("floatCount").textContent=count;
 const entries=Object.entries(cart);
 $("cartItems").innerHTML=entries.length?entries.map(([name,qty])=>`<div class="cart-line"><span>${name}<br><small>Quantity: ${qty}</small></span><button data-remove="${name}">Remove</button></div>`).join(""):`<p class="muted">Your cart is empty.</p>`;
}
function openCart(open){$("cartDrawer").classList.toggle("open",open);$("cartDrawer").setAttribute("aria-hidden",String(!open))}
function selectCategory(name){activeCategory=name;renderProducts();document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("selected",b.dataset.category===name));}
renderCategories();renderProducts();setSlide(0);updateCart();
$("categoryNav").addEventListener("click",e=>{if(e.target.dataset.category)selectCategory(e.target.dataset.category)});
$("categoryTiles").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){selectCategory(b.dataset.category);$("products").scrollIntoView({behavior:"smooth"})}});
document.querySelector(".all-categories").addEventListener("click",()=>selectCategory("All"));
$("productTabs").addEventListener("click",e=>{if(e.target.dataset.tab){activeTab=e.target.dataset.tab;document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b===e.target));renderProducts()}});
$("productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]");const wish=e.target.closest("[data-wish]");const remove=e.target.closest("[data-remove]");if(add){cart[add.dataset.add]=(cart[add.dataset.add]||0)+1;updateCart();toast("Added to your demo cart")}if(wish){const n=wish.dataset.wish;wished.has(n)?wished.delete(n):wished.add(n);renderProducts();toast(wished.has(n)?"Added to wishlist":"Removed from wishlist")}if(remove){delete cart[remove.dataset.remove];updateCart()}});
$("searchInput").addEventListener("input",()=>{renderProducts();const q=$("searchInput").value.toLowerCase().trim();const matches=products.filter(p=>(p.name+" "+p.cat).toLowerCase().includes(q)).slice(0,5);$("suggestions").hidden=!q||!matches.length;$("suggestions").innerHTML=matches.map(p=>`<button data-suggest="${p.name}">${p.icon} ${p.name} <small>— ${p.cat}</small></button>`).join("")});
$("suggestions").addEventListener("click",e=>{if(e.target.dataset.suggest){$("searchInput").value=e.target.dataset.suggest;$("suggestions").hidden=true;renderProducts()}});
$("searchBtn").addEventListener("click",()=>{$("suggestions").hidden=true;renderProducts()});
$("sortSelect").addEventListener("change",renderProducts);$("clearFilters").addEventListener("click",()=>{$("searchInput").value="";activeCategory="All";activeTab="Recommended";$("sortSelect").value="default";document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab==="Recommended"));renderProducts()});
$("heroPrev").addEventListener("click",()=>setSlide(slide-1));$("heroNext").addEventListener("click",()=>setSlide(slide+1));$("heroDots").addEventListener("click",e=>{if(e.target.dataset.slide)setSlide(Number(e.target.dataset.slide))});// Carousel autoplay is managed by the pause-aware timer below.
$("cartOpen").addEventListener("click",()=>openCart(true));$("floatingCart").addEventListener("click",()=>openCart(true));$("cartClose").addEventListener("click",()=>openCart(false));$("checkoutBtn").addEventListener("click",()=>toast("Checkout requires backend, payment and customer-account integration."));
document.body.addEventListener("click",e=>{const b=e.target.closest("[data-toast]");if(b){e.preventDefault();toast(b.dataset.toast)}});
function updateCountdown(){const now=new Date(),day=(6-now.getDay()+7)%7;const target=new Date(now);target.setDate(now.getDate()+(day===0&&now.getHours()>=23?7:day));target.setHours(23,59,59,999);let s=Math.max(0,Math.floor((target-now)/1000));$("days").textContent=String(Math.floor(s/86400)).padStart(2,"0");s%=86400;$("hours").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("mins").textContent=String(Math.floor(s/60)).padStart(2,"0");$("secs").textContent=String(s%60).padStart(2,"0")}
updateCountdown();setInterval(updateCountdown,1000);
// Motion and touch interactions for the storefront preview.
const heroEl=document.querySelector('.hero');
let carouselTimer=null, touchStartX=0, touchEndX=0;
function restartHeroMotion(){heroEl.classList.remove('motion-refresh');void heroEl.offsetWidth;heroEl.classList.add('motion-refresh')}
const originalSetSlide=setSlide;
setSlide=function(n){originalSetSlide(n);restartHeroMotion()};
function startCarousel(){if(carouselTimer)clearInterval(carouselTimer);carouselTimer=setInterval(()=>{if(!document.hidden&&!heroEl.matches(':hover')&&!heroEl.contains(document.activeElement))setSlide(slide+1)},6000)}
startCarousel();
heroEl.addEventListener('mouseenter',()=>clearInterval(carouselTimer));
heroEl.addEventListener('mouseleave',startCarousel);
heroEl.addEventListener('focusin',()=>clearInterval(carouselTimer));
heroEl.addEventListener('focusout',startCarousel);
heroEl.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
heroEl.addEventListener('touchend',e=>{touchEndX=e.changedTouches[0].screenX;const dx=touchEndX-touchStartX;if(Math.abs(dx)>45)setSlide(slide+(dx<0?1:-1))},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(carouselTimer);else startCarousel()});

// Reveal lower homepage sections as they enter the viewport.
const revealTargets=document.querySelectorAll('.section,.saturday,.benefits,.info-grid,footer');
revealTargets.forEach(el=>el.classList.add('reveal-on-scroll'));
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.08});revealTargets.forEach(el=>revealObserver.observe(el))}else revealTargets.forEach(el=>el.classList.add('is-visible'));

// The floating cart can be repositioned with a finger or mouse; a tap still opens it.
const floatCart=$('floatingCart');let dragStart=null, dragged=false, startPos=null;
floatCart.addEventListener('pointerdown',e=>{dragStart={x:e.clientX,y:e.clientY};dragged=false;const r=floatCart.getBoundingClientRect();startPos={x:r.left,y:r.top};floatCart.classList.add('dragging');floatCart.setPointerCapture(e.pointerId)});
floatCart.addEventListener('pointermove',e=>{if(!dragStart)return;const dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y;if(Math.abs(dx)+Math.abs(dy)>7)dragged=true;if(dragged){const x=Math.max(6,Math.min(innerWidth-floatCart.offsetWidth-6,startPos.x+dx));const y=Math.max(6,Math.min(innerHeight-floatCart.offsetHeight-6,startPos.y+dy));floatCart.style.left=x+'px';floatCart.style.top=y+'px';floatCart.style.right='auto';floatCart.style.bottom='auto'}});
floatCart.addEventListener('pointerup',()=>{floatCart.classList.remove('dragging');if(dragged){floatCart.dataset.moved='1';setTimeout(()=>delete floatCart.dataset.moved,180)}dragStart=null});
floatCart.addEventListener('pointercancel',()=>{floatCart.classList.remove('dragging');dragStart=null});
floatCart.addEventListener('click',e=>{if(floatCart.dataset.moved==='1'){e.preventDefault();e.stopImmediatePropagation()}},true);
const originalUpdateCart=updateCart;
updateCart=function(){originalUpdateCart();floatCart.classList.remove('bump');void floatCart.offsetWidth;floatCart.classList.add('bump')};

// Restart the headline entrance whenever the carousel advances.
const titleNode=$('heroTitle');
const titleObserver=new MutationObserver(()=>{titleNode.style.animation='none';void titleNode.offsetWidth;titleNode.style.animation='titleIn .65s ease both'});
titleObserver.observe(titleNode,{childList:true,subtree:true,characterData:true});

// Customer-facing Supabase integration. Only the public storefront API is used here.
// No staff, warehouse, barcode, employee or internal-management tables are queried.
const accountModal=$('accountModal');
let accountMode='register';
const backendConfig=window.EYUMIE_SUPABASE_CONFIG||{};
const supabaseReady=!!(window.supabase&&backendConfig.url&&backendConfig.anonKey&&!backendConfig.url.includes('YOUR_')&&!backendConfig.anonKey.includes('YOUR_'));
const sb=supabaseReady?window.supabase.createClient(backendConfig.url,backendConfig.anonKey):null;
function setAccountMode(mode){accountMode=mode;document.querySelectorAll('[data-account-tab]').forEach(b=>b.classList.toggle('active',b.dataset.accountTab===mode));const login=mode==='login';$('accountName').required=!login;$('accountPhone').required=!login;$('accountNameLabel').hidden=login;$('accountName').hidden=login;$('accountPhone').previousElementSibling.hidden=login;$('accountPhone').hidden=login;$('accountPassword').autocomplete=login?'current-password':'new-password';$('accountTitle').textContent=login?'Welcome back':'Your eYuMie account';$('accountSubmit').textContent=login?'Sign in':'Sign up'}
function openAccount(){accountModal.classList.add('open');accountModal.setAttribute('aria-hidden','false');setAccountMode('register')}
$('footerAccount').addEventListener('click',openAccount);$('headerSubscribe').addEventListener('click',()=>document.querySelector('#newsletterEmail').scrollIntoView({behavior:'smooth',block:'center'}));$('accountClose').addEventListener('click',()=>{accountModal.classList.remove('open');accountModal.setAttribute('aria-hidden','true')});accountModal.addEventListener('click',e=>{if(e.target===accountModal){accountModal.classList.remove('open');accountModal.setAttribute('aria-hidden','true')}});document.querySelector('.account-tabs').addEventListener('click',e=>{if(e.target.dataset.accountTab)setAccountMode(e.target.dataset.accountTab)});
$('accountForm').addEventListener('submit',async e=>{e.preventDefault();if(!sb){$('accountStatus').textContent='Account service is not connected yet. Add your Supabase project URL and public anon key in supabase-config.js.';toast('Customer accounts are not connected yet.');return}const email=$('accountEmail').value.trim(),password=$('accountPassword').value;const button=$('accountSubmit');button.disabled=true;button.textContent='Please wait…';$('accountStatus').textContent='';try{let result;if(accountMode==='register'){result=await sb.auth.signUp({email,password,options:{data:{full_name:$('accountName').value.trim(),phone:$('accountPhone').value.trim()}}});if(!result.error)$('accountStatus').textContent=result.data.session?'Your account is ready.':'Check your email to confirm your eYuMie account.'}else{result=await sb.auth.signInWithPassword({email,password});if(!result.error){$('accountStatus').textContent='You are signed in successfully.';toast('Welcome back to eYuMie.')}}if(result.error)throw result.error;if(!result.error&&accountMode==='register')toast('Account registration submitted.')}catch(err){$('accountStatus').textContent=err.message||'Unable to complete account request.';toast('Account request could not be completed.')}finally{button.disabled=false;button.textContent=accountMode==='login'?'Sign in':'Sign up'}});
$('newsletterForm').addEventListener('submit',async e=>{e.preventDefault();const email=$('newsletterEmail').value.trim();if(!sb){$('newsletterStatus').textContent='Newsletter service is not connected yet. Configure Supabase to activate subscriptions.';toast('Newsletter service is not connected yet.');return}const button=$('newsletterForm').querySelector('button');button.disabled=true;try{const {error}=await sb.from('newsletter_subscribers').insert({email});if(error&&error.code!=='23505')throw error;$('newsletterStatus').textContent='Thank you! Your email has been added to eYuMie updates.';toast('Thank you for subscribing.');$('newsletterForm').reset()}catch(err){$('newsletterStatus').textContent=err.message||'Subscription could not be saved. Please try again.';toast('Subscription could not be saved.')}finally{button.disabled=false}});
async function loadPublicCatalogue(){if(!sb)return;try{const {data,error}=await sb.from('storefront_products').select('id,name,category,tag,price_label,image_url,availability').order('created_at',{ascending:false});if(error)throw error;if(Array.isArray(data)&&data.length){products.splice(0,products.length,...data.map(row=>({name:row.name,cat:row.category||'Other',icon:'🛍️',tag:row.tag||'Recommended',priceLabel:row.price_label||'Price to be confirmed',imageUrl:row.image_url||'',availability:row.availability||'Available'})));renderProducts();$('resultCount').textContent=`Showing ${data.length} products from the eYuMie catalogue.`}}catch(err){console.warn('Public catalogue is unavailable; showing preview catalogue.',err);$('resultCount').textContent='Showing catalogue preview items while the live catalogue is unavailable.'}}
loadPublicCatalogue();
