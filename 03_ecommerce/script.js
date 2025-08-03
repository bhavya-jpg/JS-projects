document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Product 1", price: 29.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 59.999 },
  ];
  const cart = [];

  const productList = document.getElementById("product-list");
  const cartItemsDisplay = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    //We created this div to visually represent each product on the webpage
    productDiv.classList.add("product");
    productDiv.innerHTML = `
    <span>${product.name}-${product.price.toFixed(2)}</span>
    <button data-id="${product.id}">Add to cart</button>
    `; //toFixed() it rounds off the price to 2 decimal places
    productList.appendChild(productDiv);
  });
  productList.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target.tagName === "BUTTON") {
      //tagName should be in caps
      const productId = parseInt(e.target.getAttribute("data-id"));
      //.target.getAttribute('data-id' this was a string type ,but above we are recieving product id in int ,so we gotta convert into int
      const finalproduct = products.find((p) => p.id === productId);
      addToCart(finalproduct);
    }
  });
  function addToCart(product) {
    cart.push(product);
    renderCart();
  }
  function renderCart() {
    cartItemsDisplay.innerText = "";
    let totalPrice = 0;

    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");
      cart.forEach((item, index) => {
        totalPrice += item.price;
        const cartItem = document.createElement("div");
        cartItem.innerHTML = `${item.name} -$${item.price.toFixed(2)}`;

        cartItemsDisplay.appendChild(cartItem);
        totalPriceDisplay.textContent = `${totalPrice}`;
      });
    } else {
      emptyCartMessage.classList.remove("hidden");
    }
  }
  checkOutBtn.addEventListener("click", () => {
    cart.length = 0;
    alert("checkout successfully");
    totalPriceDisplay.textContent = 0;
    renderCart();
  });
});
