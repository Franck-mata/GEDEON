// Données des propriétés (simulées)
const properties = [
    {
        id: 1,
        title: "Maison moderne 4 pièces",
        price: 1200,
        location: "Paris 15ème",
        bedrooms: 3,
        bathrooms: 2,
        area: 120,
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Appartement lumineux",
        price: 850,
        location: "Lyon, Rhône",
        bedrooms: 2,
        bathrooms: 1,
        area: 65,
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Villa avec piscine",
        price: 2500,
        location: "Nice, Côte d'Azur",
        bedrooms: 5,
        bathrooms: 3,
        area: 200,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Studio étudiant",
        price: 550,
        location: "Toulouse",
        bedrooms: 1,
        bathrooms: 1,
        area: 25,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Maison de campagne",
        price: 900,
        location: "Normandie",
        bedrooms: 4,
        bathrooms: 2,
        area: 150,
        image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Appartement centre-ville",
        price: 1100,
        location: "Bordeaux",
        bedrooms: 3,
        bathrooms: 1,
        area: 75,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

// État de l'application
let currentUser = null;
let userProperties = [];

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Charger les propriétés
    loadProperties();
    
    // Initialiser les écouteurs d'événements
    initializeEventListeners();
    
    // Vérifier si l'utilisateur est connecté
    checkUserStatus();
}

function loadProperties() {
    const propertiesGrid = document.getElementById('propertiesGrid');
    
    // Effacer le contenu existant
    propertiesGrid.innerHTML = '';
    
    // Afficher les propriétés
    properties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        propertiesGrid.appendChild(propertyCard);
    });
    
    // Afficher les propriétés de l'utilisateur s'il est connecté
    if (currentUser && userProperties.length > 0) {
        const userPropertiesSection = document.createElement('div');
        userPropertiesSection.innerHTML = `<h3 class="section-title" style="margin-top: 3rem;">Vos propriétés</h3>`;
        propertiesGrid.appendChild(userPropertiesSection);
        
        userProperties.forEach(property => {
            const propertyCard = createPropertyCard(property, true);
            propertiesGrid.appendChild(propertyCard);
        });
    }
}

function createPropertyCard(property, isUserProperty = false) {
    const card = document.createElement('div');
    card.className = 'property-card';
    
    card.innerHTML = `
        <img src="${property.image}" alt="${property.title}" class="property-img">
        <div class="property-info">
            <div class="property-price">${property.price} €/mois</div>
            <h3 class="property-title">${property.title}</h3>
            <div class="property-location">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
            </div>
            <div class="property-features">
                <span><i class="fas fa-bed"></i> ${property.bedrooms} chambre${property.bedrooms > 1 ? 's' : ''}</span>
                <span><i class="fas fa-bath"></i> ${property.bathrooms} salle${property.bathrooms > 1 ? 's' : ''} de bain</span>
                <span><i class="fas fa-ruler-combined"></i> ${property.area} m²</span>
            </div>
            <button class="btn-property ${isUserProperty ? 'btn-outline' : ''}" data-id="${property.id}">
                ${isUserProperty ? 'Modifier' : 'Voir les détails'}
            </button>
        </div>
    `;
    
    return card;
}

function initializeEventListeners() {
    // Modales de connexion/inscription
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'flex';
    });
    
    registerBtn.addEventListener('click', () => {
        registerModal.style.display = 'flex';
    });
    
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });
    
    // Formulaires de connexion/inscription
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    
    // Connexion via réseaux sociaux
    document.getElementById('facebookLogin').addEventListener('click', () => loginWithFacebook());
    document.getElementById('googleLogin').addEventListener('click', () => loginWithGoogle());
    document.getElementById('facebookRegister').addEventListener('click', () => registerWithFacebook());
    document.getElementById('googleRegister').addEventListener('click', () => registerWithGoogle());
    
    // Formulaire d'ajout de propriété
    const propertyForm = document.getElementById('propertyForm');
    propertyForm.addEventListener('submit', handlePropertySubmit);
    
    // Upload de fichiers
    const fileUpload = document.querySelector('.file-upload');
    const fileInput = document.getElementById('propertyPhotos');
    
    fileUpload.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileUpload.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUpload.style.borderColor = '#3498db';
    });
    
    fileUpload.addEventListener('dragleave', () => {
        fileUpload.style.borderColor = '#ddd';
    });
    
    fileUpload.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUpload.style.borderColor = '#ddd';
        handleFileUpload(e.dataTransfer.files);
    });
    
    fileInput.addEventListener('change', (e) => {
        handleFileUpload(e.target.files);
    });
    
    // Méthodes de paiement
    const orangePayment = document.getElementById('orangePayment');
    const cardPayment = document.getElementById('cardPayment');
    const paypalPayment = document.getElementById('paypalPayment');
    
    orangePayment.addEventListener('click', () => selectPaymentMethod('orange'));
    cardPayment.addEventListener('click', () => selectPaymentMethod('card'));
    paypalPayment.addEventListener('click', () => selectPaymentMethod('paypal'));
    
    // Recherche
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulation de connexion
    if (email && password) {
        currentUser = {
            name: email.split('@')[0],
            email: email
        };
        
        updateUIAfterLogin();
        document.getElementById('loginModal').style.display = 'none';
        showNotification('Connexion réussie!', 'success');
    } else {
        showNotification('Veuillez remplir tous les champs', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return;
    }
    
    // Simulation d'inscription
    if (name && email && password) {
        currentUser = {
            name: name,
            email: email
        };
        
        updateUIAfterLogin();
        document.getElementById('registerModal').style.display = 'none';
        showNotification('Inscription réussie!', 'success');
    } else {
        showNotification('Veuillez remplir tous les champs', 'error');
    }
}

function loginWithFacebook() {
    // Simulation de connexion Facebook
    currentUser = {
        name: 'Utilisateur Facebook',
        email: 'facebook@example.com'
    };
    
    updateUIAfterLogin();
    document.getElementById('loginModal').style.display = 'none';
    showNotification('Connexion avec Facebook réussie!', 'success');
}

function loginWithGoogle() {
    // Simulation de connexion Google
    currentUser = {
        name: 'Utilisateur Google',
        email: 'google@example.com'
    };
    
    updateUIAfterLogin();
    document.getElementById('loginModal').style.display = 'none';
    showNotification('Connexion avec Google réussie!', 'success');
}