const products = [
  {id:1,name:"Wireless Headphones",category:"Electronics",price:1499,emoji:"🎧"},
  {id:2,name:"Smart Watch",category:"Electronics",price:2199,emoji:"⌚"},
  {id:3,name:"Classic Sneakers",category:"Fashion",price:1799,emoji:"👟"},
  {id:4,name:"Everyday Backpack",category:"Fashion",price:999,emoji:"🎒"},
  {id:5,name:"Desk Lamp",category:"Lifestyle",price:699,emoji:"💡"},
  {id:6,name:"Water Bottle",category:"Lifestyle",price:399,emoji:"🧴"},
  {id:7,name:"Bluetooth Speaker",category:"Electronics",price:1299,emoji:"🔊"},
  {id:8,name:"Sunglasses",category:"Fashion",price:599,emoji:"🕶️"}
];
let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("quickcart-cart") || "[]");
const grid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function renderProducts(){
  const term = document.getElementById("searchInput").value.toLowerCase().trim();
  const visible = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && p.name.toLowerCase().includes(term));
  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-art">${p.emoji}</div>
      <div class="product-info">
        <span class="category">${p.category}</span><h3>${p.name}</h3>
        <div class="product-bottom"><span class="price">₹${p.price.toLocaleString("en-IN")}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to cart +</button></div>
      </div>
    </article>`).join("") : '<p class="empty">No products found. Try another search.</p>';
}
function saveCart(){localStorage.setItem("quickcart-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  const count=cart.reduce((sum,x)=>sum+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  const items=cart.map(x=>({...products.find(p=>p.id===x.id),qty:x.qty})).filter(x=>x.id);
  document.getElementById("cartItems").innerHTML=items.length?items.map(p=>`
    <div class="cart-row"><div class="cart-emoji">${p.emoji}</div><div><h4>${p.name}</h4><small>₹${p.price.toLocaleString("en-IN")} each</small>
    <div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${p.qty}</b><button onclick="changeQty(${p.id},1)">+</button></div></div>
    <button class="remove" onclick="removeItem(${p.id})">Remove</button></div>`).join(""):'<p class="empty">Your cart is empty.<br>Add a product to get started.</p>';
  const total=items.reduce((sum,p)=>sum+p.price*p.qty,0);
  document.getElementById("cartTotal").textContent="₹"+total.toLocaleString("en-IN");
}
function openCart(){cartPanel.classList.add("open");overlay.classList.add("show");}
function closeCart(){cartPanel.classList.remove("open");overlay.classList.remove("show");}
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("filters").addEventListener("click",e=>{if(!e.target.matches("button"))return;activeCategory=e.target.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===e.target));renderProducts();});
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!cart.length){alert("Your cart is empty.");return;}alert("Demo order placed successfully! This project does not collect payment.");cart=[];saveCart();closeCart();});
renderProducts();renderCart();
