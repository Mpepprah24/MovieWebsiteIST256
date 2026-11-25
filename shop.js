// Cart array to store items
let cart = [];
let total = 0;

// Function to add items to cart (generic for all products)
function addToCart(title, price, qtyId) {
    const qty = parseInt(document.getElementById(qtyId).value);
    const subtotal = price * qty;
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.title === title);
    
    if (existingItem) {
        // Update quantity if item exists
        existingItem.qty += qty;
        existingItem.subtotal = existingItem.price * existingItem.qty;
    } else {
        // Add new item
        cart.push({
            title: title,
            price: price,
            qty: qty,
            subtotal: subtotal
        });
    }
    
    // Show subtotal alert (as in original code)
    alert('Subtotal: $' + subtotal.toFixed(2));
    
    // Update total
    updateTotal();
    
    // Show banner
    showBanner();
}

// Function to update total
function updateTotal() {
    total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    updateCartBar();
}

// Function to update cart summary bar
function updateCartBar() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cart-count').textContent = totalItems;
    document.getElementById('cart-total-bar').textContent = total.toFixed(2);
}

// Function to show banner
function showBanner() {
    const banner = document.getElementById('cart-banner');
    banner.style.display = 'block';
    clearTimeout(banner._t);
    banner._t = setTimeout(() => banner.style.display = 'none', 2500);
}

// Function to open cart and display items
function openCart() {
    const list = document.getElementById('cart-items');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const totalDiv = document.getElementById('cart-total-display');
    const checkoutBtn = document.getElementById('checkout-btn');
    const modalTotal = document.getElementById('modal-total');
    const cartListDisplay = document.getElementById('cart-list-display');

    list.innerHTML = '';
    
    if (cart.length === 0) {
        emptyMsg.style.display = 'block';
        totalDiv.style.display = 'none';
        checkoutBtn.style.display = 'none';
    } else {
        emptyMsg.style.display = 'none';
        let cartTotal = 0;
        
        // Build cart list string for alert
        let cartListString = "🛒 YOUR CART:\n\n";
        
        cart.forEach(item => {
            const subtotal = item.price * item.qty;
            cartTotal += subtotal;
            
            // Add to modal display
            const li = document.createElement('li');
            li.innerHTML = `<span>${item.title} × ${item.qty}</span><span>$${subtotal.toFixed(2)}</span>`;
            list.appendChild(li);
            
            // Add to alert string
            cartListString += `${item.title} - Quantity: ${item.qty} - $${subtotal.toFixed(2)}\n`;
        });
        
        cartListString += `\nTOTAL: $${cartTotal.toFixed(2)}`;
        
        // Store cart list string for alert
        window.currentCartList = cartListString;
        
        modalTotal.textContent = cartTotal.toFixed(2);
        totalDiv.style.display = 'block';
        checkoutBtn.style.display = 'block';
    }
    
    document.getElementById('cart-modal').classList.add('open');
}

// Function to close cart modal
function closeCart() {
    document.getElementById('cart-modal').classList.remove('open');
}

// Function to get total (for View Cart button)
function getTotal() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        // Build cart list string
        let cartListString = "🛒 YOUR CART:\n\n";
        let cartTotal = 0;
        
        cart.forEach(item => {
            const subtotal = item.price * item.qty;
            cartTotal += subtotal;
            cartListString += `${item.title} - Quantity: ${item.qty} - $${subtotal.toFixed(2)}\n`;
        });
        
        cartListString += `\nTOTAL: $${cartTotal.toFixed(2)}`;
        
        // Show alert with cart list and total
        alert(cartListString);
    }
}

// Function to checkout
function checkout() {
    alert('Thank you for your purchase! (Demo checkout)');
    cart = [];
    total = 0;
    updateCartBar();
    closeCart();
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) closeCart();
        });
    }
});