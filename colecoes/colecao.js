// Dados das coleções (deve ser igual ao do script.js raiz)
const collections = [
    {
        id: 'streetwear',
        name: 'Inverno',
        description: 'ideais para um dia frio.',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        background: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        products: [7, 8, 2]
    },
    {
        id: 'esportivo',
        name: 'Esportivo',
        description: 'Performance e estilo para atividades físicas.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        background: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        products: [1, 5, 9]
    },
    {
        id: 'casual',
        name: 'Casual',
        description: 'Conforto e estilo para momentos descontraídos.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        background: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        products: [3, 4, 6]
    }
];

// Estado para a página de coleções
let collectionState = {
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    cart: JSON.parse(localStorage.getItem('cart')) || []
};

// Carregar página da coleção
function loadCollectionPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const collectionId = urlParams.get('id');
    
    if (!collectionId) {
        window.location.href = '../index.html';
        return;
    }
    
    const collection = collections.find(c => c.id === collectionId);
    
    if (!collection) {
        window.location.href = '../index.html';
        return;
    }
    
    // Atualizar título da página
    document.title = `${collection.name} - Estilo Urbano`;
    
    // Criar header da coleção
    const collectionHero = document.getElementById('collection-hero');
    collectionHero.innerHTML = `
        <div class="collection-hero-content">
            <h1>${collection.name}</h1>
            <p>${collection.description}</p>
        </div>
    `;
    collectionHero.style.background = `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${collection.background}')`;
    collectionHero.style.backgroundSize = 'cover';
    collectionHero.style.backgroundPosition = 'center';
    
    // Atualizar título da seção
    const collectionTitle = document.getElementById('collection-title');
    collectionTitle.textContent = `Produtos da Coleção ${collection.name}`;
    
    // Carregar produtos da coleção
    loadCollectionProducts(collection.products);
}

// Carregar produtos da coleção
function loadCollectionProducts(productIds) {
    const collectionProductsGrid = document.getElementById('collection-products');
    
    // Obter produtos do localStorage
    const allProducts = JSON.parse(localStorage.getItem('allProducts')) || [];
    
    const collectionProducts = allProducts.filter(product => 
        productIds.includes(product.id)
    );
    
    collectionProductsGrid.innerHTML = '';
    
    if (collectionProducts.length === 0) {
        collectionProductsGrid.innerHTML = '<p class="no-products">Nenhum produto encontrado nesta coleção.</p>';
        return;
    }
    
    collectionProducts.forEach(product => {
        const isFavorite = collectionState.favorites.some(fav => fav.id === product.id);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">R$ ${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${product.id}">
                        <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
        
        collectionProductsGrid.appendChild(productCard);
    });
    
    // Adicionar event listeners
    addCollectionEventListeners();
}

// Adicionar event listeners para os produtos da coleção
function addCollectionEventListeners() {
    // Favoritos
    document.querySelectorAll('#collection-products .favorite-btn').forEach(button => {
        button.addEventListener('click', function(event) {
            toggleFavoriteCollection(event);
        });
    });
    
    // Carrinho
    document.querySelectorAll('#collection-products .add-to-cart').forEach(button => {
        button.addEventListener('click', function(event) {
            addToCartCollection(event);
        });
    });
}

// Funções para favoritos e carrinho (adaptadas para a página de coleções)
function toggleFavoriteCollection(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const allProducts = JSON.parse(localStorage.getItem('allProducts')) || [];
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    const isAlreadyFavorite = collectionState.favorites.some(fav => fav.id === productId);
    
    if (isAlreadyFavorite) {
        collectionState.favorites = collectionState.favorites.filter(fav => fav.id !== productId);
        event.currentTarget.classList.remove('active');
        event.currentTarget.innerHTML = '<i class="far fa-heart"></i>';
    } else {
        collectionState.favorites.push(product);
        event.currentTarget.classList.add('active');
        event.currentTarget.innerHTML = '<i class="fas fa-heart"></i>';
    }
    
    updateBadgesCollection();
    saveToLocalStorageCollection();
}

function addToCartCollection(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const allProducts = JSON.parse(localStorage.getItem('allProducts')) || [];
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = collectionState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        collectionState.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateBadgesCollection();
    saveToLocalStorageCollection();
    
    // Feedback visual
    const button = event.currentTarget;
    const originalText = button.textContent;
    button.textContent = 'Adicionado!';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 1500);
}

function updateBadgesCollection() {
    const favoritesCount = document.getElementById('favorites-count');
    const cartCount = document.getElementById('cart-count');
    
    if (favoritesCount) {
        favoritesCount.textContent = collectionState.favorites.length;
    }
    if (cartCount) {
        cartCount.textContent = collectionState.cart.reduce((total, item) => total + item.quantity, 0);
    }
}

function saveToLocalStorageCollection() {
    localStorage.setItem('favorites', JSON.stringify(collectionState.favorites));
    localStorage.setItem('cart', JSON.stringify(collectionState.cart));
}

// Sincronizar com localStorage ao carregar
function syncWithLocalStorage() {
    collectionState.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    collectionState.cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateBadgesCollection();
}

// Configurar modais (funções adaptadas)
function setupModals() {
    const favoritesBtn = document.getElementById('favorites-btn');
    const cartBtn = document.getElementById('cart-btn');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    const checkoutBtn = document.getElementById('checkout-btn');
    const backToCartBtn = document.getElementById('back-to-cart');
    const confirmPurchaseBtn = document.getElementById('confirm-purchase');
    const closeSuccessBtn = document.getElementById('close-success');
    
    if (favoritesBtn) favoritesBtn.addEventListener('click', openFavoritesModal);
    if (cartBtn) cartBtn.addEventListener('click', openCartModal);
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', closeAllModals);
    });
    
    if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckoutModal);
    if (backToCartBtn) backToCartBtn.addEventListener('click', backToCart);
    if (confirmPurchaseBtn) confirmPurchaseBtn.addEventListener('click', confirmPurchase);
    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeAllModals);
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

// Funções dos modais (adaptadas para coleções)
function openFavoritesModal() {
    const favoritesList = document.getElementById('favorites-list');
    const favoritesModal = document.getElementById('favorites-modal');
    
    if (!favoritesList) return;
    
    favoritesList.innerHTML = '';
    
    if (collectionState.favorites.length === 0) {
        favoritesList.innerHTML = '<p>Nenhum produto favoritado ainda.</p>';
    } else {
        collectionState.favorites.forEach(product => {
            const favoriteItem = document.createElement('div');
            favoriteItem.className = 'favorite-item';
            favoriteItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="favorite-item-image">
                <div class="favorite-item-details">
                    <h4 class="favorite-item-name">${product.name}</h4>
                    <p class="favorite-item-price">R$ ${product.price.toFixed(2)}</p>
                    <div class="favorite-item-actions">
                        <button class="remove-btn remove-favorite" data-id="${product.id}">Remover</button>
                        <button class="add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
                    </div>
                </div>
            `;
            favoritesList.appendChild(favoriteItem);
        });
        
        // Adicionar event listeners
        document.querySelectorAll('.remove-favorite').forEach(button => {
            button.addEventListener('click', removeFavoriteFromModal);
        });
        
        document.querySelectorAll('.favorite-item .add-to-cart').forEach(button => {
            button.addEventListener('click', addToCartFromModal);
        });
    }
    
    if (favoritesModal) favoritesModal.classList.add('active');
}

function openCartModal() {
    renderCartItems();
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) cartModal.classList.add('active');
}

function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (collectionState.cart.length === 0) {
        cartItems.innerHTML = '<p>Seu carrinho está vazio.</p>';
        if (cartTotal) cartTotal.textContent = '0.00';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        let total = 0;
        
        collectionState.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">R$ ${item.price.toFixed(2)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                            <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                            <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn remove-from-cart" data-id="${item.id}">Remover</button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        
        if (cartTotal) cartTotal.textContent = total.toFixed(2);
        if (checkoutBtn) checkoutBtn.disabled = false;
        
        // Adicionar event listeners
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', decreaseQuantity);
        });
        
        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', increaseQuantity);
        });
        
        document.querySelectorAll('.remove-from-cart').forEach(button => {
            button.addEventListener('click', removeFromCart);
        });
    }
}

function decreaseQuantity(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const item = collectionState.cart.find(item => item.id === productId);
    
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        collectionState.cart = collectionState.cart.filter(item => item.id !== productId);
    }
    
    updateBadgesCollection();
    renderCartItems();
    saveToLocalStorageCollection();
}

function increaseQuantity(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const item = collectionState.cart.find(item => item.id === productId);
    
    item.quantity += 1;
    
    updateBadgesCollection();
    renderCartItems();
    saveToLocalStorageCollection();
}

function removeFromCart(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    collectionState.cart = collectionState.cart.filter(item => item.id !== productId);
    
    updateBadgesCollection();
    renderCartItems();
    saveToLocalStorageCollection();
}

function removeFavoriteFromModal(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    collectionState.favorites = collectionState.favorites.filter(fav => fav.id !== productId);
    
    updateBadgesCollection();
    openFavoritesModal();
    saveToLocalStorageCollection();
}

function addToCartFromModal(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const allProducts = JSON.parse(localStorage.getItem('allProducts')) || [];
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = collectionState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        collectionState.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateBadgesCollection();
    saveToLocalStorageCollection();
    
    // Feedback visual
    const button = event.currentTarget;
    const originalText = button.textContent;
    button.textContent = 'Adicionado!';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 1500);
}

function openCheckoutModal() {
    const cartModal = document.getElementById('cart-modal');
    const checkoutModal = document.getElementById('checkout-modal');
    
    if (cartModal) cartModal.classList.remove('active');
    if (checkoutModal) checkoutModal.classList.add('active');
}

function backToCart() {
    const checkoutModal = document.getElementById('checkout-modal');
    const cartModal = document.getElementById('cart-modal');
    
    if (checkoutModal) checkoutModal.classList.remove('active');
    if (cartModal) cartModal.classList.add('active');
}

function confirmPurchase() {
    const checkoutForm = document.getElementById('checkout-form');
    const confirmPurchaseBtn = document.getElementById('confirm-purchase');
    const checkoutModal = document.getElementById('checkout-modal');
    const successModal = document.getElementById('success-modal');
    
    if (!checkoutForm || !checkoutForm.checkValidity()) {
        if (checkoutForm) checkoutForm.reportValidity();
        return;
    }
    
    // Simular processamento
    if (confirmPurchaseBtn) {
        confirmPurchaseBtn.disabled = true;
        confirmPurchaseBtn.textContent = 'Processando...';
    }
    
    setTimeout(() => {
        // Limpar carrinho
        collectionState.cart = [];
        updateBadgesCollection();
        saveToLocalStorageCollection();
        
        // Mostrar modal de sucesso
        if (checkoutModal) checkoutModal.classList.remove('active');
        if (successModal) successModal.classList.add('active');
        
        // Resetar botão
        if (confirmPurchaseBtn) {
            confirmPurchaseBtn.disabled = false;
            confirmPurchaseBtn.textContent = 'Confirmar Compra';
        }
        
        // Limpar formulário
        if (checkoutForm) checkoutForm.reset();
    }, 2000);
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Inicializar página da coleção
document.addEventListener('DOMContentLoaded', function() {
    syncWithLocalStorage();
    setupModals();
    
    // Verificar se estamos em uma página de coleção
    if (window.location.pathname.includes('/colecoes/')) {
        loadCollectionPage();
    }
});