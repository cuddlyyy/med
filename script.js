// Honey Brutal - Корзина и логика
let cart = JSON.parse(localStorage.getItem('honeyBrutalCart')) || [];

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) cartCountEl.textContent = count;
    localStorage.setItem('honeyBrutalCart', JSON.stringify(cart));
    renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (!container) return;

    container.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-qty">${item.qty} шт.</span>
            <span class="cart-item-price">${item.price * item.qty} ₽</span>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
        `;
        container.appendChild(itemEl);
        total += item.qty * item.price;
    });
    if (totalEl) {
        totalEl.innerHTML = `ИТОГО: <span class="gold">${total}</span> ₽`;
    }
}

function addToCart(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, name, price, qty: 1 });
    updateCart();
    // Визуальный фидбэк
    const btn = event?.target;
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> ДОБАВЛЕНО';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 1000);
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Инициализация и обработчики
document.addEventListener('DOMContentLoaded', function() {
    updateCart();

    // Кнопки "В ЗАКУП"
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.honey-card, .card');
            if (!card) return;
            const id = parseInt(card.dataset.id);
            const name = card.dataset.name;
            const price = parseInt(card.dataset.price);
            addToCart(id, name, price);
        });
    });

    // Модалка корзины
    const cartModal = document.getElementById('cart-modal');
    const cartToggle = document.getElementById('cart-toggle');
    const closeBtn = document.querySelector('#cart-modal .close');

    if (cartToggle) {
        cartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            if (cartModal) cartModal.style.display = 'block';
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (cartModal) cartModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.style.display = 'none';
    });

    // Модалка заказа
    const orderModal = document.getElementById('order-modal');
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeOrder = document.querySelector('.close-order');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Корзина пуста!');
                return;
            }
            if (cartModal) cartModal.style.display = 'none';
            if (orderModal) orderModal.style.display = 'block';
        });
    }
    if (closeOrder) {
        closeOrder.addEventListener('click', () => {
            if (orderModal) orderModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === orderModal) orderModal.style.display = 'none';
    });

    // Форма заказа (Formspree)
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            formData.append('Корзина', JSON.stringify(cart));
            formData.append('Сумма', document.querySelector('#cart-total')?.innerText || '0');

            fetch('https://formspree.io/f/YOUR_FORM_ID', {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
            .then(response => {
                if (response.ok) {
                    alert('ЗАКУП ЗАФИКСЕН! Мы позвоним тебе в ближайший час.');
                    cart = [];
                    updateCart();
                    if (orderModal) orderModal.style.display = 'none';
                    this.reset();
                } else {
                    alert('Ошибка связи. Проверь интернет.');
                }
            })
            .catch(error => alert('Не удалось отправить. Попробуй позже.'));
        });
    }

    // Бургер-меню для мобилок
    const burger = document.getElementById('burger');
    const navLinks = document.querySelector('.nav-links');
    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }
});