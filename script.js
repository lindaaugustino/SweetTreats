let sweets = [
{ name:"Chocolate Cake", price:6, img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587", ratings:[] },
{ name:"Strawberry Cupcake", price:4, img:"https://images.unsplash.com/photo-1587668178277-295251f900ce", ratings:[] },
{ name:"Donut", price:3, img:"https://images.unsplash.com/photo-1551024601-bec78aea704b", ratings:[] },
{ name:"Macarons", price:5, img:"https://images.unsplash.com/photo-1569864358642-9d1684040f43", ratings:[] }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function average(arr){
if(arr.length===0) return "No ratings";
return (arr.reduce((a,b)=>a+b)/arr.length).toFixed(1);
}

function loadMenu(){

let menu=document.getElementById("menu");
menu.innerHTML="";

sweets.forEach((s,i)=>{

menu.innerHTML+=`

<div class="item">

<img src="${s.img}">

<h3>${s.name}</h3>

<p>$${s.price}</p>

<p>⭐ ${average(s.ratings)}</p>

<button onclick="rate(${i})">Rate</button>
<button onclick="addToCart(${i})">Add to cart</button>

</div>

`;

});

}

function addToCart(i){

cart.push({...sweets[i],qty:1});

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}

function displayCart(){

let div=document.getElementById("cart");
div.innerHTML="";

let total=0;

cart.forEach((c,index)=>{

div.innerHTML+=`

<p>

${c.name} - $${c.price}

<button onclick="removeItem(${index})">❌</button>

</p>

`;

total+=c.price;

});

document.getElementById("total").innerText="Total: $"+total;

}

function removeItem(i){

cart.splice(i,1);

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}

function rate(i){

let r=prompt("Rate 1-5");

if(r>=1 && r<=5){

sweets[i].ratings.push(Number(r));

loadMenu();

}

}

function checkout(){

if(cart.length===0){

alert("Cart empty");

return;

}

orders.push([...cart]);

localStorage.setItem("orders",JSON.stringify(orders));

cart=[];

localStorage.setItem("cart","[]");

displayCart();

showOrders();

alert("Order placed 🍪");

}

function showOrders(){

let div=document.getElementById("orders");
div.innerHTML="";

orders.forEach((order,i)=>{

div.innerHTML+=`<p>Order ${i+1}: ${order.length} items</p>`;

});

}

function signup(){

let u=document.getElementById("username").value;
let p=document.getElementById("password").value;

localStorage.setItem(u,p);

alert("Account created");

}

function login(){

let u=document.getElementById("username").value;
let p=document.getElementById("password").value;

if(localStorage.getItem(u)===p){

document.getElementById("user").innerText="Logged in as "+u;

}else{

alert("Wrong login");

}

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

function searchSweet(){

let text=document.getElementById("search").value.toLowerCase();

document.querySelectorAll(".item").forEach(item=>{

item.style.display=item.innerText.toLowerCase().includes(text)
? "block" : "none";

});

}

loadMenu();
displayCart();
showOrders();