// Dados dos produtos
const products = [
    {
        id: 1,
        name: "Nike Air Max 270",
        category: "Tênis de Corrida",
        price: 899.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 2,
        name: "Nike Air Force 1",
        category: "Tênis Casual",
        price: 799.99,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80"
    },
    {
        id: 3,
        name: "Nike Dunk Low",
        category: "Tênis Skate",
        price: 749.99,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1025&q=80"
    },
    {
        id: 4,
        name: "Nike Blazer Mid",
        category: "Tênis Casual",
        price: 699.99,
        image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    },
    {
        id: 5,
        name: "Nike React Infinity",
        category: "Tênis de Corrida",
        price: 999.99,
        image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=715&q=80"
    },
    {
        id: 6,
        name: "Nike Jordan 1",
        category: "Tênis Basquete",
        price: 1199.99,
        image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    },
    // Novos produtos de lançamento
    {
        id: 7,
        name: "Camiseta fallen angel - briyan johnson",
        category: "Camiseta",
        price: 129.99,
        image: "https://www.streaker.com.br/cdn/shop/files/S9581e8a9c8ba469e92197415a7cddd36S.webp?v=1738866889"
    },
    {
        id: 8,
        name: "Calção fallen angel - briyan johnson",
        category: "Calção",
        price: 99.99,
        image: "https://images.tcdn.com.br/img/img_prod/775752/short_alive_streetwear_moletom_azul_3841_1_574bcac83b76cbe422667a02b3be7c0b.jpg"
    },
    {
        id: 9,
        name: "Camisa 'Urban' - briyan johnson",
        category: "Camisa Oversized",
        price: 119.99,
        image: "https://www.tsetecustom.com/cdn/shop/products/Camiseta_B_sica_Urban_Street_Art.jpg?v=1754325416"
    }
];

// Dados das coleções principais
const featuredCollections = [
    {
        id: 'streetwear',
        name: 'Inverno',
        description: 'ideais para um dia frio.',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        products: [7, 8, 2]
    },
    {
        id: 'esportivo',
        name: 'Esportivo',
        description: 'Performance e estilo para atividades físicas.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        products: [1, 5, 9]
    },
    {
        id: 'casual',
        name: 'Casual',
        description: 'Conforto e estilo para momentos descontraídos.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
        products: [3, 4, 6]
    }
];

// Produtos de lançamento (IDs dos 3 novos produtos)
const releasesProducts = [7, 8, 9];

// Estado da aplicação
let state = {
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    products: products,
    filteredProducts: products // Adicionando produtos filtrados para a pesquisa
};

// Elementos DOM
const productsGrid = document.getElementById('products-grid');
const releasesGrid = document.getElementById('releases-grid');
const featuredGrid = document.getElementById('featured-grid');
const favoritesBtn = document.getElementById('favorites-btn');
const cartBtn = document.getElementById('cart-btn');
const favoritesModal = document.getElementById('favorites-modal');
const cartModal = document.getElementById('cart-modal');
const checkoutModal = document.getElementById('checkout-modal');
const successModal = document.getElementById('success-modal');
const closeModalButtons = document.querySelectorAll('.close-modal');
const favoritesList = document.getElementById('favorites-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const favoritesCount = document.getElementById('favorites-count');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const backToCartBtn = document.getElementById('back-to-cart');
const confirmPurchaseBtn = document.getElementById('confirm-purchase');
const closeSuccessBtn = document.getElementById('close-success');
const checkoutForm = document.getElementById('checkout-form');
const searchInput = document.getElementById('search-input'); // Barra de pesquisa
const searchBtn = document.getElementById('search-btn'); // Botão de pesquisa
const searchResults = document.getElementById('search-results'); // Container para resultados da pesquisa
const searchModal = document.getElementById('search-modal'); // Modal de resultados da pesquisa

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Salvar produtos no localStorage para uso nas páginas de coleção
    localStorage.setItem('allProducts', JSON.stringify(products));
    
    // Renderizar todas as seções
    if (releasesGrid) renderReleases();
    if (featuredGrid) renderFeatured();
    if (productsGrid) renderProducts();
    
    updateBadges();
    
    // Event Listeners
    if (favoritesBtn) favoritesBtn.addEventListener('click', openFavoritesModal);
    if (cartBtn) cartBtn.addEventListener('click', openCartModal);
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', closeAllModals);
    });
    
    if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckoutModal);
    if (backToCartBtn) backToCartBtn.addEventListener('click', backToCart);
    if (confirmPurchaseBtn) confirmPurchaseBtn.addEventListener('click', confirmPurchase);
    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeAllModals);
    
    // Event Listeners para barra de pesquisa
    if (searchInput) {
        searchInput.addEventListener('input', handleSearchInput);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
});

// Função para lidar com a entrada de pesquisa
function handleSearchInput() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm.length === 0) {
        closeSearchModal();
        return;
    }
    
    // Pesquisar em tempo real
    const results = searchProducts(searchTerm);
    displaySearchResults(results, searchTerm);
}

// Função para executar a pesquisa
function performSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm.length === 0) {
        closeSearchModal();
        return;
    }
    
    const results = searchProducts(searchTerm);
    displaySearchResults(results, searchTerm);
    
    // Abrir modal de resultados se houver resultados
    if (results.length > 0 && searchModal) {
        searchModal.classList.add('active');
    }
}

// Função para pesquisar produtos
function searchProducts(searchTerm) {
    return state.products.filter(product => {
        return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    });
}

// Função para exibir resultados da pesquisa
function displaySearchResults(results, searchTerm) {
    if (!searchResults) return;
    
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="no-results">
                <p>Nenhum produto encontrado para "${searchTerm}"</p>
            </div>
        `;
        return;
    }
    
    results.forEach(product => {
        const isFavorite = state.favorites.some(fav => fav.id === product.id);
        
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        resultItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="search-result-image">
            <div class="search-result-details">
                <h4 class="search-result-name">${product.name}</h4>
                <p class="search-result-category">${product.category}</p>
                <p class="search-result-price">R$ ${product.price.toFixed(2)}</p>
            </div>
            <div class="search-result-actions">
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${product.id}">
                    <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="add-to-cart" data-id="${product.id}">Adicionar</button>
            </div>
        `;
        
        searchResults.appendChild(resultItem);
    });
    
    // Adicionar event listeners aos botões nos resultados
    document.querySelectorAll('.search-result-actions .favorite-btn').forEach(button => {
        button.addEventListener('click', toggleFavorite);
    });
    
    document.querySelectorAll('.search-result-actions .add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Fechar modal de pesquisa
function closeSearchModal() {
    if (searchModal) {
        searchModal.classList.remove('active');
    }
    if (searchInput) {
        searchInput.value = '';
    }
}

// Função para renderizar lançamentos
function renderReleases() {
    if (!releasesGrid) return;
    
    releasesGrid.innerHTML = '';
    
    releasesProducts.forEach(productId => {
        const product = state.products.find(p => p.id === productId);
        if (product) {
            const isFavorite = state.favorites.some(fav => fav.id === product.id);
            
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
            
            releasesGrid.appendChild(productCard);
        }
    });
    
    // Adicionar event listeners aos botões
    document.querySelectorAll('#releases-grid .favorite-btn').forEach(button => {
        button.addEventListener('click', toggleFavorite);
    });
    
    document.querySelectorAll('#releases-grid .add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Função para renderizar principais coleções
function renderFeatured() {
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = '';
    
    featuredCollections.forEach(collection => {
        const featuredCard = document.createElement('div');
        featuredCard.className = 'featured-card';
        featuredCard.innerHTML = `
            <img src="${collection.image}" alt="${collection.name}" class="featured-image">
            <div class="featured-overlay">
                <h3 class="featured-name">${collection.name}</h3>
                <p class="featured-description">${collection.description}</p>
                <a href="colecoes/index.html?id=${collection.id}" class="featured-link">
                    Ver Coleção <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        
        featuredGrid.appendChild(featuredCard);
    });
}

// Função para renderizar todos os produtos
function renderProducts() {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    state.products.forEach(product => {
        const isFavorite = state.favorites.some(fav => fav.id === product.id);
        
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
        
        productsGrid.appendChild(productCard);
    });
    
    // Adicionar event listeners aos botões
    document.querySelectorAll('#products-grid .favorite-btn').forEach(button => {
        button.addEventListener('click', toggleFavorite);
    });
    
    document.querySelectorAll('#products-grid .add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Alternar favorito
function toggleFavorite(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const product = state.products.find(p => p.id === productId);
    
    const isAlreadyFavorite = state.favorites.some(fav => fav.id === productId);
    
    if (isAlreadyFavorite) {
        state.favorites = state.favorites.filter(fav => fav.id !== productId);
        event.currentTarget.classList.remove('active');
        event.currentTarget.innerHTML = '<i class="far fa-heart"></i>';
    } else {
        state.favorites.push(product);
        event.currentTarget.classList.add('active');
        event.currentTarget.innerHTML = '<i class="fas fa-heart"></i>';
    }
    
    updateBadges();
    saveToLocalStorage();
}

// Adicionar ao carrinho
function addToCart(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const product = state.products.find(p => p.id === productId);
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateBadges();
    saveToLocalStorage();
    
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

// Atualizar badges
function updateBadges() {
    if (favoritesCount) {
        favoritesCount.textContent = state.favorites.length;
    }
    if (cartCount) {
        cartCount.textContent = state.cart.reduce((total, item) => total + item.quantity, 0);
    }
}

// Abrir modal de favoritos
function openFavoritesModal() {
    if (!favoritesList) return;
    
    favoritesList.innerHTML = '';
    
    if (state.favorites.length === 0) {
        favoritesList.innerHTML = '<p>Nenhum produto favoritado ainda.</p>';
    } else {
        state.favorites.forEach(product => {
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

// Abrir modal do carrinho
function openCartModal() {
    renderCartItems();
    if (cartModal) cartModal.classList.add('active');
}

// Renderizar itens do carrinho
function renderCartItems() {
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (state.cart.length === 0) {
        cartItems.innerHTML = '<p>Seu carrinho está vazio.</p>';
        if (cartTotal) cartTotal.textContent = '0.00';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        let total = 0;
        
        state.cart.forEach(item => {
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

// Diminuir quantidade
function decreaseQuantity(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const item = state.cart.find(item => item.id === productId);
    
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        state.cart = state.cart.filter(item => item.id !== productId);
    }
    
    updateBadges();
    renderCartItems();
    saveToLocalStorage();
}

// Aumentar quantidade
function increaseQuantity(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const item = state.cart.find(item => item.id === productId);
    
    item.quantity += 1;
    
    updateBadges();
    renderCartItems();
    saveToLocalStorage();
}

// Remover do carrinho
function removeFromCart(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    state.cart = state.cart.filter(item => item.id !== productId);
    
    updateBadges();
    renderCartItems();
    saveToLocalStorage();
}

// Remover favorito do modal
function removeFavoriteFromModal(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    state.favorites = state.favorites.filter(fav => fav.id !== productId);
    
    // Atualizar botão de favorito na lista de produtos
    const favoriteButton = document.querySelector(`.favorite-btn[data-id="${productId}"]`);
    if (favoriteButton) {
        favoriteButton.classList.remove('active');
        favoriteButton.innerHTML = '<i class="far fa-heart"></i>';
    }
    
    updateBadges();
    openFavoritesModal(); // Recarregar modal
    saveToLocalStorage();
}

// Adicionar ao carrinho do modal de favoritos
function addToCartFromModal(event) {
    const productId = parseInt(event.currentTarget.getAttribute('data-id'));
    const product = state.products.find(p => p.id === productId);
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateBadges();
    saveToLocalStorage();
    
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

// Abrir modal de checkout
function openCheckoutModal() {
    if (cartModal) cartModal.classList.remove('active');
    if (checkoutModal) checkoutModal.classList.add('active');
}

// Voltar ao carrinho
function backToCart() {
    if (checkoutModal) checkoutModal.classList.remove('active');
    if (cartModal) cartModal.classList.add('active');
}

// Confirmar compra
function confirmPurchase() {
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
        state.cart = [];
        updateBadges();
        saveToLocalStorage();
        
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

// Fechar todos os modais
function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    closeSearchModal();
}

// Salvar no localStorage
function saveToLocalStorage() {
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    localStorage.setItem('cart', JSON.stringify(state.cart));
}