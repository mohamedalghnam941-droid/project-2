document.addEventListener("DOMContentLoaded", () => {
  const cartList = document.getElementById("cart-list");
  const totalItems = document.getElementById("total");
  const totalPriceEl = document.getElementById("total-price");
  
  function addToCart(productName, price) {
    let existingItem = document.querySelector(`#cart-list li[data-name="${productName}"]`);

    if (existingItem) {
      let count = parseInt(existingItem.getAttribute("data-count")) + 1;
      existingItem.setAttribute("data-count", count);
      existingItem.setAttribute("data-price", price);
      existingItem.textContent = `${count} × ${productName} (${count * price} EGP)`;
    } else {
      let li = document.createElement("li");
      li.setAttribute("data-name", productName);
      li.setAttribute("data-count", "1");
      li.setAttribute("data-price", price);
      li.textContent = `1 × ${productName} (${price} EGP)`;
      cartList.appendChild(li);
    }

    updateTotals();
  }
  function removeFromCart(productName) {
    let existingItem = document.querySelector(`#cart-list li[data-name="${productName}"]`);
    if (existingItem) {
      let count = parseInt(existingItem.getAttribute("data-count")) - 1;
      if (count > 0) {
        let price = parseInt(existingItem.getAttribute("data-price"));
        existingItem.setAttribute("data-count", count);
        existingItem.textContent = `${count} × ${productName} (${count * price} EGP)`;
      } else {
        existingItem.remove();
      }
    }
    updateTotals();
  }
  function updateTotals() {
    let items = document.querySelectorAll("#cart-list li");
    let total = 0;
    let totalPrice = 0;

    items.forEach(li => {
      let count = parseInt(li.getAttribute("data-count"));
      let price = parseInt(li.getAttribute("data-price"));
      total += count;
      totalPrice += count * price;
    });

    totalItems.textContent = total;
    totalPriceEl.textContent = totalPrice;
  }

  function clearCart() {
    cartList.innerHTML = "";
    totalItems.textContent = 0;
    totalPriceEl.textContent = 0;
  }

  document.querySelector(".close-cart")?.addEventListener("click", clearCart);

  document.querySelectorAll(".product").forEach(product => {
    let name = product.querySelector(".product-name").textContent;
    let price = parseInt(product.querySelector(".product-price").getAttribute("data-price"));

    product.querySelector(".add").addEventListener("click", () => addToCart(name, price));
    product.querySelector(".remove").addEventListener("click", () => removeFromCart(name));
  });
});
