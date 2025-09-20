// =================== LOGIN ===================
document.getElementById("loginForm")?.addEventListener("submit", function(e){
  e.preventDefault();
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(email.includes("@") && email.includes(".")){
    localStorage.setItem("loggedIn","true");
    Swal.fire("Success","Logged in successfully!","success").then(()=>{
      window.location.href="home.html";
    });
  } else {
    Swal.fire("Error","Please enter a valid email.","error");
  }
});

// =================== PROTECTED PAGES ===================
if(window.location.pathname.includes("home.html") || 
   window.location.pathname.includes("add-product.html") || 
   window.location.pathname.includes("about.html")) {
  if(localStorage.getItem("loggedIn") !== "true"){ 
    window.location.href="index.html"; 
  }
}

// =================== LOGOUT ===================
function logout(){ 
  localStorage.removeItem("loggedIn"); 
  window.location.href="index.html"; 
}

// =================== DEFAULT PRODUCTS ===================
let defaultProducts = [
  { name: "Camera", price: 800, image: "images/camera.jpg" },
  { name: "Headphones", price: 150, image: "images/hed.jpg" },
  { name: "Laptop", price: 1000, image: "images/lab.jpg" },
  { name: "Smartwatch", price: 200, image: "images/m.jpg" },
  { name: "Computer", price: 10000, image: "images/cop.jpg" },
  { name: "Hard Disk", price: 3000, image: "images/hard.jpg" },
  { name: "USB", price: 400, image: "images/588.jpg" },
  { name: "Power Bank", price: 1500, image: "images/power.jpg" },
  { name: "Charger", price: 400, image: "images/port.jpg" },
  { name: "Mouse", price: 90, image: "images/mouse.jpg" }
];

// =================== PRODUCTS ===================
let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveProducts(){ localStorage.setItem("products", JSON.stringify(products)); }

function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); }

const buttonColors = ["primary","success","warning","info","danger","secondary"];
function renderProducts(){
  const container = document.getElementById("productContainer");
  if(!container) return;
  container.innerHTML = "";
  products.forEach((p,i)=>{
    let addBtnColor = buttonColors[i % buttonColors.length];
    let removeBtnColor = buttonColors[(i+1) % buttonColors.length];
    container.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card shadow hover-effect" style="transition: transform 0.3s;">
          <img src="${p.image}" class="card-img-top" height="200" alt="${p.name}">
          <div class="card-body text-center">
            <h5>${p.name}</h5>
            <p>$${p.price}</p>
            <button class="btn btn-${addBtnColor} btn-sm me-2" onclick="addToCart(${i})">Add to Cart</button>
            <button class="btn btn-${removeBtnColor} btn-sm" onclick="removeProduct(${i})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  // Hover effect
  document.querySelectorAll(".hover-effect").forEach(card=>{
    card.addEventListener("mouseenter",()=>{ card.style.transform="scale(1.05)"; });
    card.addEventListener("mouseleave",()=>{ card.style.transform="scale(1)"; });
  });
}
renderProducts();

// =================== ADD PRODUCT ===================
document.getElementById("productForm")?.addEventListener("submit", function(e){
  e.preventDefault();
  let name = document.getElementById("pname").value;
  let price = document.getElementById("pprice").value;
  let image = document.getElementById("pimage").value;

  products.push({name, price, image});
  saveProducts();
  Swal.fire("Success","Product added successfully!","success").then(()=>{
    window.location.href="home.html"; // بعد الإضافة نروح Home
  });

  e.target.reset();
});

// =================== CART FUNCTIONS ===================
function addToCart(i){
  cart.push(products[i]);
  saveCart();
  renderCart();
  Swal.fire("Added!","Product added to cart","success");
}

function renderCart(){
  const cartItems = document.getElementById("cartItems");
  if(!cartItems) return;
  cartItems.innerHTML = "";
  cart.forEach((c,i)=>{
    cartItems.innerHTML+=`
      <div class="d-flex justify-content-between align-items-center mb-2 border-bottom pb-1">
        <span>${c.name} - $${c.price}</span>
        <button class="btn btn-sm btn-danger" onclick="removeFromCart(${i})">X</button>
      </div>
    `;
  });
}

function removeFromCart(i){
  Swal.fire({
    title: 'Are you sure?',
    text: "Do you want to remove this item from cart?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, remove it!',
    cancelButtonText: 'Cancel'
  }).then((result)=>{
    if(result.isConfirmed){
      cart.splice(i,1);
      saveCart();
      renderCart();
      Swal.fire('Removed!','Item has been removed.','success');
    }
  });
}

// =================== REMOVE PRODUCT ===================
function removeProduct(i){
  Swal.fire({
    title: 'Are you sure?',
    text: "Do you want to remove this product?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, remove it!',
    cancelButtonText: 'Cancel'
  }).then((result)=>{
    if(result.isConfirmed){
      products.splice(i,1);
      saveProducts();
      renderProducts();
      Swal.fire('Removed!','Product has been removed.','success');
    }
  });
}

function toggleCart(){
  document.getElementById("cartSidebar")?.classList.toggle("open");
}

renderCart();
