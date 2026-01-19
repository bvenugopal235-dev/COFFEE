let cart = [];
let total = 0;

function addToCart(product, price) {
    cart.push({ name: product, price: price });
    total += price;
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartList = document.getElementById('cart-list');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    // Update cart count
    cartCount.textContent = cart.length;

    // Update cart list
    cartList.innerHTML = '';
    cart.forEach((item, index) => {
        cartList.innerHTML += `<li>${item.name} - $${item.price.toFixed(2)}</li>`;
    });

    // Update total
    cartTotal.textContent = total.toFixed(2);
}
