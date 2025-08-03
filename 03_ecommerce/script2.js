document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Product 1", price: 29.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 59.999 },
  ];
  const cart = JSON.parse(localStorage.getItem("cartss")) || [];

  const productList = document.getElementById("product-list");
  const cartItemsDisplay = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
    <span>${product.name}-${product.price.toFixed(2)}</span>
    <button data-id="${product.id}">Add to cart</button>`;

    productList.appendChild(productDiv);
  });
  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));

      const finalproduct = products.find((p) => p.id === productId);

      addToCart(finalproduct);
      saveItems();
    }
  });
  function addToCart(prd) {
    cart.push(prd);
    renderCart();
  }
  function renderCart() {
    cartItemsDisplay.innerText = "";
    let totalPrice = 0;
    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");
      cart.forEach((item) => {
        totalPrice += item.price;
        const cartItem = document.createElement("div");
        cartItem.classList.add("item");

        cartItem.innerHTML = `
       <span>${item.name}-$${item.price.toFixed(2)}</span>
       <button>Remove</button>`;

        cartItemsDisplay.appendChild(cartItem);
        totalPriceDisplay.textContent = totalPrice;
        saveItems();
      });
    } else {
      emptyCartMessage.classList.remove("hidden");
    }
    saveItems();
  }

  cartItemsDisplay.addEventListener("click", (t) => {
    if (t.target.tagName === "BUTTON") {
      const itemElement = t.target.parentElement;
      const itemName = itemElement
        .querySelector("span")
        .textContent.split("-")[0]
        .trim();
      const itemIndex = cart.findIndex((item) => item.name === itemName);
      if (itemIndex !== -1) {
        cart.splice(itemIndex, 1);
        if (cart.length == 0) {
          totalPriceDisplay.textContent = `$0.00`;
        }
        renderCart();
        saveItems();
      }
    }
  });

  checkOutBtn.addEventListener("click", () => {
    alert("checkout successfully");
    totalPriceDisplay.textContent = 0;
    renderCart();
    saveItems();
  });

  function saveItems() {
    localStorage.setItem("cartss", JSON.stringify(cart));
  }
});
