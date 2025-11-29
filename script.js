// Menu mobile
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Simulation d'ajout au panier
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('.product-name').textContent;
        const productPrice = this.closest('.product-card').querySelector('.product-price').textContent;
        
        // Animation de feedback
        const originalText = this.textContent;
        this.textContent = '✓ Ajouté !';
        this.style.backgroundColor = 'var(--success)';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.backgroundColor = 'var(--green)';
        }, 2000);
        
        // Message de confirmation
        console.log(`${productName} (${productPrice}) a été ajouté au panier!`);
    });
});

// Simulation du bouton "Voir plus"
document.querySelector('.show-more-btn').addEventListener('click', function() {
    const button = this;
    const originalText = button.textContent;
    
    // Animation de chargement
    button.textContent = 'Chargement...';
    button.disabled = true;
    
    setTimeout(() => {
        // Simulation de l'ajout de nouveaux produits
        const productsGrid = document.querySelector('.products-grid');
        
        // Créer un nouveau produit basé sur le premier produit
        const newProduct = document.querySelector('.product-card').cloneNode(true);
        
        // Modifier les informations du produit
        const productName = newProduct.querySelector('.product-name');
        const productPrice = newProduct.querySelector('.product-price');
        const productDetails = newProduct.querySelectorAll('.detail-value');
        
        // Données pour les nouveaux produits
        const newProducts = [
            {
                name: "Test de Glycémie",
                price: "0.85 €",
                dlu: "12/2027",
                content: "Boîte de 10 tests"
            },
            {
                name: "Masques FFP2",
                price: "12.90 €",
                dlu: "06/2028",
                content: "Lot de 20 masques"
            }
        ];
        
        // Ajouter les nouveaux produits
        newProducts.forEach((productData, index) => {
            const productCopy = newProduct.cloneNode(true);
            
            productCopy.querySelector('.product-name').textContent = productData.name;
            productCopy.querySelector('.product-price').textContent = productData.price;
            productCopy.querySelectorAll('.detail-value')[0].textContent = productData.dlu;
            productCopy.querySelectorAll('.detail-value')[1].textContent = productData.content;
            
            // Changer l'image (placeholder)
            productCopy.querySelector('.product-img').alt = productData.name;
            
            productsGrid.appendChild(productCopy);
            
            // Réattacher l'événement au nouveau bouton
            productCopy.querySelector('.add-to-cart').addEventListener('click', function() {
                const name = this.closest('.product-card').querySelector('.product-name').textContent;
                const price = this.closest('.product-card').querySelector('.product-price').textContent;
                
                this.textContent = '✓ Ajouté !';
                this.style.backgroundColor = 'var(--success)';
                
                setTimeout(() => {
                    this.textContent = 'Ajouter au panier';
                    this.style.backgroundColor = 'var(--green)';
                }, 2000);
                
                console.log(`${name} (${price}) a été ajouté au panier!`);
            });
        });
        
        // Restaurer le bouton
        button.textContent = originalText;
        button.disabled = false;
        
        // Message de confirmation
        alert('Nouveaux produits chargés avec succès!');
        
    }, 1500);
});

// Gestion du formulaire newsletter
document.querySelector('.newsletter-form button').addEventListener('click', function() {
    const emailInput = document.querySelector('.newsletter-form input');
    const email = emailInput.value;
    
    if (email && validateEmail(email)) {
        alert(`Merci pour votre inscription avec l'adresse: ${email}`);
        emailInput.value = ''; // Vider le champ
    } else {
        alert('Veuillez saisir une adresse email valide');
        emailInput.focus();
    }
});

// Gestion des boutons de catégories
document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', function() {
        const categoryName = this.closest('.category-card').querySelector('h3').textContent;
        alert(`Navigation vers la catégorie: ${categoryName}`);
        // Ici vous pourriez rediriger vers la page de catégorie
    });
});

// Validation d'email simple
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Gestion de la recherche
document.querySelector('.search-bar button').addEventListener('click', function() {
    const searchInput = document.querySelector('.search-bar input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        alert(`Recherche pour: "${searchTerm}"`);
        // Ici vous pourriez implémenter la logique de recherche réelle
    } else {
        alert('Veuillez saisir un terme de recherche');
        searchInput.focus();
    }
});

// Permettre la recherche avec la touche Entrée
document.querySelector('.search-bar input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.search-bar button').click();
    }
});

// Animation au défilement
window.addEventListener('scroll', function() {
    const products = document.querySelectorAll('.product-card');
    const categories = document.querySelectorAll('.category-card');
    const windowHeight = window.innerHeight;
    
    [...products, ...categories].forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        
        if (elementPosition < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialiser l'opacité des éléments pour l'animation
document.addEventListener('DOMContentLoaded', function() {
    const products = document.querySelectorAll('.product-card');
    const categories = document.querySelectorAll('.category-card');
    
    [...products, ...categories].forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Déclencher l'animation initiale
    setTimeout(() => {
        [...products, ...categories].forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 300);
});