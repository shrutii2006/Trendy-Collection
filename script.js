// LOAD CART COUNT WHEN PAGE LOADS
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = cart.length;

const cartCountSpan = document.getElementById("cart-count");
if (cartCountSpan) {
  cartCountSpan.innerText = cartCount;
}

// LOAD PRODUCTS
fetch("products.json")
  .then(res => res.json())
  .then(products => {
    const productsDiv = document.getElementById("products");
    if (!productsDiv) return;

    products.forEach(product => {
      const div = document.createElement("div");
      div.className = "product";

      div.innerHTML = `
        <img src="${product.image}" class="product-img">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button>Add to Cart</button>
      `;

      const button = div.querySelector("button");

      button.onclick = () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push({ ...product, quantity: 1 });
        localStorage.setItem("cart", JSON.stringify(cart));

        cartCountSpan.innerText = cart.length;
        alert(product.name + " added to cart");
      };

      productsDiv.appendChild(div);
    });
  });
  const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const name = product.querySelector("h3").innerText.toLowerCase();
    product.style.display = name.includes(value) ? "block" : "none";
  });
});
const priceFilter = document.getElementById("priceFilter");

priceFilter.addEventListener("change", () => {
  const maxPrice = priceFilter.value;
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const priceText = product.querySelector("p").innerText;
    const price = parseInt(priceText.replace("₹", ""));

    if (maxPrice === "all" || price <= maxPrice) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});