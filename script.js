// Menu data - yahan apne items add karo
const menu = [
  { id: 1, name: "Margherita Pizza", price: 199, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400" },
  { id: 2, name: "Veg Burger", price: 99, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: 3, name: "Masala Dosa", price: 149, img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400" },
  { id: 4, name: "Cold Coffee", price: 79, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" }
];

let cart = [];

// Menu dikhao page load pe
function displayMenu() {
  const menuList = document.getElementById("menuList");
  menu.forEach(item => {
    menuList.innerHTML += `
      <div class="food-card">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Cart me add karo
function addToCart(id) {
  const item = menu.find(food => food.id === id);
  cart.push(item);
  updateCart();
}

// Cart update karo
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const totalPrice = document.getElementById("totalPrice");
  const finalTotal = document.getElementById("finalTotal");
  
  cartItems.innerHTML = "";
  let total = 0;
  
  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <li>
        ${item.name} - ₹${item.price}
        <button onclick="removeFromCart(${index})">❌</button>
      </li>
    `;
  });
  
  cartCount.innerText = cart.length;
  totalPrice.innerText = total;
  finalTotal.innerText = total;
}

// Cart se hatao
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Order place karo
function placeOrder() {
  if(cart.length === 0) {
    alert("Bhai pehle kuch order toh karo 😅");
    return;
  }
  alert(`Order placed! Total: ₹${cart.reduce((sum, item) => sum + item.price, 0)}\nDhanyawad Ganesh Dhaba me aane ke liye! 🙏`);
  cart = [];
  updateCart();
}

// Page load hote hi menu dikhao
displayMenu();