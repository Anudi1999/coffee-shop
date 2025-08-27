// Coffee Shop App JavaScript

// Sample menu data
const menuData = [
    {
        id: 1,
        name: "Espresso",
        description: "Rich and bold single shot espresso",
        price: 350,
        category: "coffee",
        icon: "fas fa-mug-hot",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 2,
        name: "Cappuccino",
        description: "Perfect blend of espresso, steamed milk, and foam",
        price: 450,
        category: "coffee",
        icon: "fas fa-mug-hot",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 3,
        name: "Latte",
        description: "Smooth espresso with velvety steamed milk",
        price: 400,
        category: "coffee",
        icon: "fas fa-mug-hot",
        image: "https://images.unsplash.com/photo-1561043433-9265f73e685f?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 4,
        name: "Green Tea",
        description: "Refreshing and healthy green tea",
        price: 300,
        category: "tea",
        icon: "fas fa-leaf",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 5,
        name: "Chai Latte",
        description: "Spiced tea with steamed milk",
        price: 425,
        category: "tea",
        icon: "fas fa-leaf",
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 6,
        name: "Croissant",
        description: "Buttery and flaky French pastry",
        price: 375,
        category: "pastry",
        icon: "fas fa-birthday-cake",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 7,
        name: "Chocolate Muffin",
        description: "Rich chocolate muffin with chocolate chips",
        price: 325,
        category: "pastry",
        icon: "fas fa-birthday-cake",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 8,
        name: "Cookie",
        description: "Freshly baked chocolate chip cookie",
        price: 250,
        category: "snacks",
        icon: "fas fa-cookie-bite",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&crop=center"
    }
];

// Cart state
let cart = [];
let currentCategory = 'all';

// DOM elements
const menuGrid = document.getElementById('menuGrid');
const categoryCards = document.querySelectorAll('.category-card');
const cartBtn = document.querySelector('.cart-btn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const totalAmount = document.querySelector('.total-amount');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    displayMenu(menuData);
    setupEventListeners();
    setupTabNavigation();
    updateCartCount();
});

// Setup event listeners
function setupEventListeners() {
    // Category filtering
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterByCategory(category);
            
            // Update active state
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // Cart functionality
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', closeCartSidebar);

    // Bottom navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // CTA button
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('click', () => {
        document.querySelector('.menu').scrollIntoView({ behavior: 'smooth' });
    });

    // View all button
    const viewAllBtn = document.querySelector('.view-all-btn');
    viewAllBtn.addEventListener('click', () => {
        currentCategory = 'all';
        displayMenu(menuData);
        categoryCards.forEach(c => c.classList.remove('active'));
        document.querySelector('[data-category="all"]').classList.add('active');
    });
}

// Display menu items
function displayMenu(items) {
    menuGrid.innerHTML = '';
    
    items.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

// Create menu item element
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
        <div class="menu-item-image">
            <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="menu-item-content">
            <h3 class="menu-item-title">${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-footer">
                <span class="menu-item-price">LKR ${item.price}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add
                </button>
            </div>
        </div>
    `;
    return menuItem;
}

// Filter menu by category
function filterByCategory(category) {
    currentCategory = category;
    let filteredItems;
    
    if (category === 'all') {
        filteredItems = menuData;
    } else {
        filteredItems = menuData.filter(item => item.category === category);
    }
    
    displayMenu(filteredItems);
}

// Add item to cart
function addToCart(itemId) {
    const item = menuData.find(menuItem => menuItem.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartCount();
    updateCartDisplay();
    
    // Show success animation
    showAddToCartAnimation();
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    updateCartDisplay();
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartCount();
            updateCartDisplay();
        }
    }
}

// Update cart count display
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update cart display
function updateCartDisplay() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        totalAmount.textContent = 'LKR 0';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <span class="cart-item-price">LKR ${item.price}</span>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `LKR ${total}`;
}

// Open cart sidebar
function openCart() {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close cart sidebar
function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Show add to cart animation
function showAddToCartAnimation() {
    // Create floating notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ffd700, #ffed4e);
        color: #333;
        padding: 1rem 2rem;
        border-radius: 25px;
        z-index: 3000;
        animation: fadeInOut 1.5s ease-in-out;
        box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
    `;
    notification.innerHTML = '<i class="fas fa-check"></i> Added to cart!';
    
    document.body.appendChild(notification);
    
    // Remove notification after animation
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 1500);
}

// Add CSS animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(style);

// Search functionality
const searchBtn = document.querySelector('.search-btn');
searchBtn.addEventListener('click', () => {
    const searchTerm = prompt('Search for your favorite drink or food:');
    if (searchTerm) {
        const filteredItems = menuData.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        displayMenu(filteredItems);
        
        // Reset category selection
        categoryCards.forEach(c => c.classList.remove('active'));
        document.querySelector('[data-category="all"]').classList.add('active');
    }
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.menu-item');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add scroll effects
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - open cart
            if (!cartSidebar.classList.contains('open')) {
                openCart();
            }
        } else {
            // Swipe right - close cart
            if (cartSidebar.classList.contains('open')) {
                closeCartSidebar();
            }
        }
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCartSidebar();
    }
    if (e.key === 'c' && e.ctrlKey) {
        e.preventDefault();
        openCart();
    }
});

// Add some fun micro-interactions
const logo = document.querySelector('.logo');
logo.addEventListener('click', () => {
    logo.style.transform = 'scale(1.1) rotate(5deg)';
    setTimeout(() => {
        logo.style.transform = 'scale(1) rotate(0deg)';
    }, 200);
});

// Add coffee steam animation
const coffeeCup = document.querySelector('.coffee-cup');
if (coffeeCup) {
    setInterval(() => {
        const steam = document.createElement('div');
        steam.style.cssText = `
            position: absolute;
            top: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 4px;
            height: 20px;
            background: rgba(255,255,255,0.6);
            border-radius: 2px;
            animation: steamRise 2s ease-out forwards;
        `;
        
        coffeeCup.appendChild(steam);
        
        setTimeout(() => {
            if (steam.parentNode) {
                steam.parentNode.removeChild(steam);
            }
        }, 2000);
    }, 3000);
}

// Add steam animation CSS
const steamStyle = document.createElement('style');
steamStyle.textContent = `
    @keyframes steamRise {
        0% { opacity: 0.8; transform: translateX(-50%) translateY(0) scale(1); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-30px) scale(0.5); }
    }
`;
document.head.appendChild(steamStyle);

// Tab Navigation System
function setupTabNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Update navigation active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Show corresponding tab content
            if (index === 0) { // Home
                document.getElementById('menuTab').classList.add('active');
            } else if (index === 1) { // Menu
                document.getElementById('menuTab').classList.add('active');
            } else if (index === 2) { // Favorites
                document.getElementById('favoritesTab').classList.add('active');
                displayFavorites();
            } else if (index === 3) { // Profile
                document.getElementById('profileTab').classList.add('active');
            }
        });
    });
}

// Favorites System
let favorites = JSON.parse(localStorage.getItem('coffeeShopFavorites')) || [];

function addToFavorites(itemId) {
    const item = menuData.find(item => item.id === itemId);
    if (item && !favorites.find(fav => fav.id === itemId)) {
        favorites.push(item);
        localStorage.setItem('coffeeShopFavorites', JSON.stringify(favorites));
        showFavoriteNotification();
        updateFavoriteButtons();
    }
}

function removeFromFavorites(itemId) {
    favorites = favorites.filter(fav => fav.id !== itemId);
    localStorage.setItem('coffeeShopFavorites', JSON.stringify(favorites));
    updateFavoriteButtons();
    if (document.getElementById('favoritesTab').classList.contains('active')) {
        displayFavorites();
    }
}

function isInFavorites(itemId) {
    return favorites.find(fav => fav.id === itemId) !== undefined;
}

function displayFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const emptyFavorites = document.getElementById('emptyFavorites');
    
    if (favorites.length === 0) {
        favoritesGrid.style.display = 'none';
        emptyFavorites.style.display = 'block';
    } else {
        favoritesGrid.style.display = 'grid';
        emptyFavorites.style.display = 'none';
        
        favoritesGrid.innerHTML = '';
        favorites.forEach(item => {
            const favoriteItem = createFavoriteItem(item);
            favoritesGrid.appendChild(favoriteItem);
        });
    }
}

function createFavoriteItem(item) {
    const favoriteItem = document.createElement('div');
    favoriteItem.className = 'menu-item';
    favoriteItem.innerHTML = `
        <div class="menu-item-image">
            <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="menu-item-content">
            <h3 class="menu-item-title">${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-footer">
                <span class="menu-item-price">LKR ${item.price}</span>
                <div class="favorite-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                    <button class="remove-favorite-btn" onclick="removeFromFavorites(${item.id})">
                        <i class="fas fa-heart-broken"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    return favoriteItem;
}

function updateFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(btn => {
        const itemId = parseInt(btn.dataset.itemId);
        if (isInFavorites(itemId)) {
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.classList.add('active');
        } else {
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.classList.remove('active');
        }
    });
}

function showFavoriteNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff6b6b, #ee5a24);
        color: white;
        padding: 1rem 2rem;
        border-radius: 25px;
        z-index: 3000;
        animation: fadeInOut 1.5s ease-in-out;
        box-shadow: 0 10px 30px rgba(255, 107, 107, 0.4);
    `;
    notification.innerHTML = '<i class="fas fa-heart"></i> Added to favorites!';
    document.body.appendChild(notification);
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 1500);
}

// Update createMenuItem to include favorite button
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
        <div class="menu-item-image">
            <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="menu-item-content">
            <h3 class="menu-item-title">${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-footer">
                <span class="menu-item-price">LKR ${item.price}</span>
                <div class="favorite-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                    <button class="favorite-btn ${isInFavorites(item.id) ? 'active' : ''}" 
                            onclick="toggleFavorite(${item.id})" data-item-id="${item.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </button>
            </div>
        </div>
    `;
    return menuItem;
}

function toggleFavorite(itemId) {
    if (isInFavorites(itemId)) {
        removeFromFavorites(itemId);
    } else {
        addToFavorites(itemId);
    }
}

// Checkout System
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Hide cart sidebar
    closeCartSidebar();
    
    // Show checkout overlay
    showCheckoutOverlay();
}

function showCheckoutOverlay() {
    // Create checkout overlay
    const checkoutOverlay = document.createElement('div');
    checkoutOverlay.className = 'checkout-overlay';
    checkoutOverlay.id = 'checkoutOverlay';
    
    checkoutOverlay.innerHTML = `
        <div class="checkout-container">
            <div class="checkout-header">
                <h2>Checkout</h2>
                <button class="close-checkout" onclick="closeCheckout()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="checkout-content">
                <div class="checkout-section">
                    <h3>Order Summary</h3>
                    <div class="order-summary" id="orderSummary">
                        <!-- Order items will be populated here -->
                    </div>
                    <div class="order-total">
                        <span>Total:</span>
                        <span class="total-amount">LKR 0</span>
                    </div>
                </div>
                
                <div class="checkout-section">
                    <h3>Delivery Information</h3>
                    <form id="deliveryForm" class="delivery-form">
                        <div class="form-group">
                            <label for="fullName">Full Name</label>
                            <input type="text" id="fullName" name="fullName" required>
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" name="phone" required>
                        </div>
                        <div class="form-group">
                            <label for="address">Delivery Address</label>
                            <textarea id="address" name="address" rows="3" required></textarea>
                        </div>
                        <div class="form-group">
                            <label for="instructions">Special Instructions (Optional)</label>
                            <textarea id="instructions" name="instructions" rows="2"></textarea>
                        </div>
                    </form>
                </div>
                
                <div class="checkout-section">
                    <h3>Payment Method</h3>
                    <div class="payment-methods">
                        <label class="payment-option">
                            <input type="radio" name="paymentMethod" value="cash" checked>
                            <span class="payment-label">
                                <i class="fas fa-money-bill-wave"></i>
                                Cash on Delivery
                            </span>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="paymentMethod" value="card">
                            <span class="payment-label">
                                <i class="fas fa-credit-card"></i>
                                Credit/Debit Card
                            </span>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="paymentMethod" value="mobile">
                            <span class="payment-label">
                                <i class="fas fa-mobile-alt"></i>
                                Mobile Payment
                            </span>
                        </label>
                    </div>
                </div>
                
                <div class="checkout-section">
                    <h3>Estimated Delivery Time</h3>
                    <div class="delivery-time">
                        <i class="fas fa-clock"></i>
                        <span>20-30 minutes</span>
                    </div>
                </div>
            </div>
            
            <div class="checkout-footer">
                <button class="back-to-cart-btn" onclick="closeCheckout()">
                    <i class="fas fa-arrow-left"></i>
                    Back to Cart
                </button>
                <button class="place-order-btn" onclick="placeOrder()">
                    <i class="fas fa-check"></i>
                    Place Order
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(checkoutOverlay);
    
    // Populate order summary
    populateOrderSummary();
    
    // Show overlay with animation
    setTimeout(() => {
        checkoutOverlay.classList.add('active');
    }, 10);
}

function populateOrderSummary() {
    const orderSummary = document.getElementById('orderSummary');
    const totalElement = document.querySelector('.checkout-overlay .total-amount');
    
    let total = 0;
    orderSummary.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const orderItem = document.createElement('div');
        orderItem.className = 'order-summary-item';
        orderItem.innerHTML = `
            <div class="order-item-info">
                <span class="order-item-name">${item.name}</span>
                <span class="order-item-quantity">x${item.quantity}</span>
            </div>
            <span class="order-item-price">LKR ${itemTotal}</span>
        `;
        orderSummary.appendChild(orderItem);
    });
    
    totalElement.textContent = `LKR ${total}`;
}

function placeOrder() {
    const form = document.getElementById('deliveryForm');
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const orderData = {
        items: cart,
        delivery: {
            fullName: formData.get('fullName'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            instructions: formData.get('instructions')
        },
        payment: paymentMethod,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        orderId: generateOrderId(),
        orderDate: new Date().toISOString(),
        status: 'pending'
    };
    
    // Save order to localStorage
    saveOrder(orderData);
    
    // Show success message
    showOrderSuccess(orderData);
    
    // Clear cart
    cart = [];
    updateCartCount();
    updateCartDisplay();
    
    // Close checkout
    closeCheckout();
}

function saveOrder(orderData) {
    let orders = JSON.parse(localStorage.getItem('coffeeShopOrders')) || [];
    orders.push(orderData);
    localStorage.setItem('coffeeShopOrders', JSON.stringify(orders));
}

function generateOrderId() {
    return 'ORD-' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase();
}

function showOrderSuccess(orderData) {
    const successOverlay = document.createElement('div');
    successOverlay.className = 'order-success-overlay';
    
    successOverlay.innerHTML = `
        <div class="order-success-container">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>Your order has been confirmed and is being prepared.</p>
            <div class="order-details">
                <div class="order-detail-item">
                    <span class="label">Order ID:</span>
                    <span class="value">${orderData.orderId}</span>
                </div>
                <div class="order-detail-item">
                    <span class="label">Total Amount:</span>
                    <span class="value">LKR ${orderData.total}</span>
                </div>
                <div class="order-detail-item">
                    <span class="label">Estimated Delivery:</span>
                    <span class="value">20-30 minutes</span>
                </div>
            </div>
            <button class="continue-shopping-btn" onclick="closeOrderSuccess()">
                Continue Shopping
            </button>
        </div>
    `;
    
    document.body.appendChild(successOverlay);
    
    setTimeout(() => {
        successOverlay.classList.add('active');
    }, 10);
}

function closeOrderSuccess() {
    const successOverlay = document.querySelector('.order-success-overlay');
    if (successOverlay) {
        successOverlay.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(successOverlay);
        }, 300);
    }
}

function closeCheckout() {
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    if (checkoutOverlay) {
        checkoutOverlay.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(checkoutOverlay);
        }, 300);
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}
