const PRODUCTS = [
  {id:1,name:"Classic Cotton T-Shirt",category:"Men",price:499,mark:"TEE",description:"Soft everyday cotton t-shirt."},
  {id:2,name:"Relaxed Fit Shirt",category:"Men",price:899,mark:"SHIRT",description:"A smart-casual relaxed fit shirt."},
  {id:3,name:"Straight Fit Jeans",category:"Men",price:1199,mark:"DENIM",description:"Comfortable everyday denim."},
  {id:4,name:"Everyday Hoodie",category:"Men",price:1299,mark:"HOOD",description:"A cosy layer for cooler days."},
  {id:5,name:"Floral Summer Dress",category:"Women",price:1499,mark:"DRESS",description:"A light dress for sunny days."},
  {id:6,name:"Linen Blend Top",category:"Women",price:799,mark:"TOP",description:"An easy-to-style linen blend top."},
  {id:7,name:"Wide Leg Trousers",category:"Women",price:1099,mark:"PANTS",description:"Relaxed trousers with a clean finish."},
  {id:8,name:"Everyday Kurta",category:"Women",price:999,mark:"KURTA",description:"A comfortable everyday kurta."},
  {id:9,name:"Canvas Tote Bag",category:"Accessories",price:399,mark:"TOTE",description:"A handy everyday carry-all."},
  {id:10,name:"Classic Cap",category:"Accessories",price:299,mark:"CAP",description:"A simple finishing touch."},
  {id:11,name:"Minimal Belt",category:"Accessories",price:449,mark:"BELT",description:"A versatile wardrobe essential."},
  {id:12,name:"Crew Socks Pack",category:"Accessories",price:249,mark:"SOCKS",description:"Soft everyday socks."}
];
const USERS_KEY = "stylecart_users";
const SESSION_KEY = "stylecart_session";
const CART_KEY = "stylecart_cart";
const money = value => "₹" + Number(value).toLocaleString("en-IN");

function getUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); }
function saveUsers(users){ localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
function currentUser(){ return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
function setMessage(id,text,success=false){ const el=document.getElementById(id); if(el){el.textContent=text;el.className=success?"message success":"message";} }
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function seedDemoUser(){
  const users=getUsers();
  if(!users.some(u=>u.email==="demo@stylecart.test")){
    users.push({name:"StyleCart Demo",email:"demo@stylecart.test",password:"StyleCart123"});
    saveUsers(users);
  }
}
function updateHeader(){
  const loggedIn=!!currentUser();
  document.querySelectorAll("[data-guest]").forEach(el=>el.hidden=loggedIn);
  document.querySelectorAll("[data-logout]").forEach(el=>el.hidden=!loggedIn);
  updateCartCount();
}
function updateCartCount(){
  const count=getCart().reduce((sum,item)=>sum+item.quantity,0);
  document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=count);
}
function logout(){
  localStorage.removeItem(SESSION_KEY);
  updateHeader();
  window.location.href="login.html?loggedout=1";
}
function requireLogin(){
  if(!currentUser()){window.location.href="login.html?required=1";return false;}
  return true;
}
function productCard(product){
  return `<article class="product-card" data-product-id="${product.id}">
    <div class="product-visual" aria-label="${escapeHTML(product.name)}">${escapeHTML(product.mark)}</div>
    <div class="product-info"><span class="product-category">${escapeHTML(product.category)}</span>
    <h3>${escapeHTML(product.name)}</h3><p class="muted">${escapeHTML(product.description)}</p>
    <div class="product-price">${money(product.price)}</div>
    <button class="button add-to-cart" data-id="${product.id}" type="button">Add to cart</button></div></article>`;
}
function addToCart(id){
  if(!requireLogin())return;
  const cart=getCart(),existing=cart.find(item=>item.id===id);
  if(existing)existing.quantity+=1;else cart.push({id,quantity:1});
  saveCart(cart);
  alert("Product added to cart.");
}
function renderProducts(target,items){
  if(!target)return;
  target.innerHTML=items.length?items.map(productCard).join():'<div class="empty-state">No products found. Try another search.</div>';
  target.querySelectorAll(".add-to-cart").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.id))));
}
function renderCart(){
  const target=document.getElementById("cart-content");if(!target)return;
  const cart=getCart();
  if(!cart.length){target.innerHTML='<div class="empty-state"><h2>Your cart is empty</h2><p>Explore the collection and add something you love.</p><a class="button" href="products.html">Browse products</a></div>';return;}
  let total=0;
  const rows=cart.map(item=>{
    const p=PRODUCTS.find(product=>product.id===item.id);if(!p)return "";
    total+=p.price*item.quantity;
    return `<div class="cart-row"><div><strong>${escapeHTML(p.name)}</strong><div class="muted">${money(p.price)} each</div></div>
      <div class="cart-actions"><label for="qty-${p.id}">Qty</label><input id="qty-${p.id}" class="quantity-input" type="number" min="1" max="10" value="${item.quantity}" data-id="${p.id}"></div>
      <button class="text-button remove-item" data-id="${p.id}" type="button">Remove</button></div>`;
  }).join("");
  target.innerHTML=`${rows}<div class="cart-total">Total: ${money(total)}</div><div style="text-align:right"><a class="button" href="payment.html" id="checkout-button">Proceed to checkout</a></div>`;
  target.querySelectorAll(".quantity-input").forEach(input=>input.addEventListener("change",()=>{
    const qty=Math.max(1,Math.min(10,Number(input.value)||1));const items=getCart();const item=items.find(i=>i.id===Number(input.dataset.id));if(item)item.quantity=qty;saveCart(items);renderCart();
  }));
  target.querySelectorAll(".remove-item").forEach(btn=>btn.addEventListener("click",()=>{
    saveCart(getCart().filter(i=>i.id!==Number(btn.dataset.id)));renderCart();
  }));
}
function register(){
  const form=document.getElementById("register-form");if(!form)return;
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const name=form.elements.name.value.trim(),email=form.elements.email.value.trim().toLowerCase();
    const password=form.elements.password.value,confirm=form.elements.confirmPassword.value;
    if(!name||!email||!password||!confirm){setMessage("register-message","Please fill in all required fields.");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setMessage("register-message","Please enter a valid email address.");return;}
    if(password.length<8){setMessage("register-message","Password must contain at least 8 characters.");return;}
    if(password!==confirm){setMessage("register-message","Passwords do not match.");return;}
    const users=getUsers();if(users.some(user=>user.email===email)){setMessage("register-message","An account with this email already exists.");return;}
    users.push({name,email,password});saveUsers(users);setMessage("register-message","Registration successful. You can now log in.",true);form.reset();
  });
}
function login(){
  const form=document.getElementById("login-form");if(!form)return;
  const params=new URLSearchParams(location.search);
  if(params.has("loggedout"))setMessage("login-message","You have been logged out successfully.",true);
  if(params.has("required"))setMessage("login-message","Please log in to access that page.");
  form.addEventListener("submit",event=>{
    event.preventDefault();const email=form.elements.email.value.trim().toLowerCase(),password=form.elements.password.value;
    if(!email||!password){setMessage("login-message","Please enter both email and password.");return;}
    const user=getUsers().find(item=>item.email===email&&item.password===password);
    if(!user){setMessage("login-message","Invalid email or password.");return;}
    localStorage.setItem(SESSION_KEY,JSON.stringify({name:user.name,email:user.email}));
    window.location.href="products.html";
  });
}
function productPage(){
  const target=document.getElementById("product-list");if(!target)return;
  const search=document.getElementById("product-search"),filter=document.getElementById("category-filter"),count=document.getElementById("product-result-count");
  const params=new URLSearchParams(location.search);if(params.has("category"))filter.value=params.get("category");
  function apply(){const term=search.value.trim().toLowerCase(),category=filter.value;
    const list=PRODUCTS.filter(p=>(category==="All"||p.category===category)&&(p.name.toLowerCase().includes(term)||p.description.toLowerCase().includes(term)));
    count.textContent=`${list.length} product(s) found`;renderProducts(target,list);}
  search.addEventListener("input",apply);filter.addEventListener("change",apply);apply();
}
function checkout(){
  const summary=document.getElementById("checkout-summary");if(!summary)return;
  if(!requireLogin())return;
  const cart=getCart();if(!cart.length){summary.innerHTML='<p>Your cart is empty. <a href="products.html">Browse products</a>.</p>';document.getElementById("payment-form").hidden=true;return;}
  let total=0;cart.forEach(item=>{const p=PRODUCTS.find(x=>x.id===item.id);if(p)total+=p.price*item.quantity;});
  summary.innerHTML=`<strong>Order summary</strong><p><span>Items</span><span>${cart.reduce((s,i)=>s+i.quantity,0)}</span></p><p><strong>Total</strong><strong>${money(total)}</strong></p>`;
  const user=currentUser();document.getElementById("customer-name").value=user.name||"";document.getElementById("customer-email").value=user.email||"";
  const form=document.getElementById("payment-form");
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const name=form.elements.name.value.trim(),email=form.elements.email.value.trim(),address=form.elements.address.value.trim(),method=form.elements.method.value;
    if(!name||!email||!address||!method){setMessage("payment-message","Please complete all checkout fields.");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setMessage("payment-message","Please enter a valid email address.");return;}
    const orderId="SC"+Date.now().toString().slice(-7);
    localStorage.setItem("stylecart_last_order",JSON.stringify({orderId,total,method}));
    saveCart([]);window.location.href="success.html";
  });
}
function successPage(){
  const message=document.getElementById("order-message");if(!message)return;
  const order=JSON.parse(localStorage.getItem("stylecart_last_order")||"null");
  if(order)message.textContent=`Order ${order.orderId} confirmed. Demo total: ${money(order.total)}. Payment method: ${order.method}.`;
}
document.addEventListener("DOMContentLoaded",()=>{
  seedDemoUser();updateHeader();
  document.querySelectorAll("[data-logout]").forEach(btn=>btn.addEventListener("click",logout));
  register();login();productPage();renderCart();checkout();successPage();
  const featured=document.getElementById("featured-products");if(featured)renderProducts(featured,PRODUCTS.slice(0,4));
});
