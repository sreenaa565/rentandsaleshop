document.querySelector(".shop-menu").onclick=function(){
    document.querySelector(".shop-about").classList.toggle("hide")
}

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productName, price, image) {
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productName, price: price, image: image, quantity: 1 });
    }

    saveCart();
     updateCartCount();
    alert(`${productName} added to cart!`);
}
function updateCartCount() {
  const countSpan = document.getElementById("cart-count");
  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
  });

  if (countSpan) {
    countSpan.textContent = totalItems;
    countSpan.style.display = totalItems > 0 ? 'inline-block' : 'none';
  }
}



const form=document.getElementById("myForm");
const message=document.getElementById("message");

form.addEventListener("submit",function(event){
    event.preventDefault();

const firstname=document.getElementById("first-name").value;
const lastname=document.getElementById("last-name").value;
const email=document.getElementById("email").value;

if(firstname===""){
    message.style.color="red";
    message.textContent="firstname is required";
    return;   
}
if(lastname===""){
    message.style.color="red";
    message.textContent="lastname is required";
    return;   
}

if(!email.includes("@")||!email.includes(".")){
    message.style.color="red";
    message.textContent="email is required";
    return;
}
const userData={
    firstname:firstname,
    lastname:lastname,
    email:email
};
localStorage.setItem("user",JSON.stringify(userData));
message.style.color="green";
message.textContent="Registered Successfully";
form.reset();

});


