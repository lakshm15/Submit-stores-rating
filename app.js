// Database simulation using localStorage
const DB = {
    users: JSON.parse(localStorage.getItem('users') || '[]'),
    stores: JSON.parse(localStorage.getItem('stores') || '[]'),
    ratings: JSON.parse(localStorage.getItem('ratings') || '[]'),
    currentUser: JSON.parse(localStorage.getItem('currentUser') || 'null'),
    
    save() {
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('stores', JSON.stringify(this.stores));
        localStorage.setItem('ratings', JSON.stringify(this.ratings));
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    if (DB.currentUser) {
        showDashboard();
    }
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
}

// Auth functions
function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('signupForm').classList.add('hidden');
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
    document.querySelectorAll('.tab-btn')[1].classList.remove('active');
}

function showSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
    document.querySelectorAll('.tab-btn')[0].classList.remove('active');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = DB.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        DB.currentUser = user;
        DB.save();
        showDashboard();
    } else {
        alert('Invalid credentials');
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const address = document.getElementById('signupAddress').value;
    const role = document.getElementById('signupRole').value;
    
    // Validate password
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,15}$/;
    if (!passwordRegex.test(password)) {
        alert('Password must be 8-15 characters with at least 1 uppercase and 1 special character');
        return;
    }
    
    // Check if email exists
    if (DB.users.find(u => u.email === email)) {
        alert('Email already registered');
        return;
    }
    
    const newUser = { id: Date.now(), name, email, password, address, role };
    DB.users.push(newUser);
    DB.save();
    
    alert('Registration successful! Please login.');
    showLogin();
    document.getElementById('signupForm').reset();
}

function logout() {
    DB.currentUser = null;
    DB.save();
    document.getElementById('authSection').classList.remove('hidden');
    document.getElementById('dashboardSection').classList.add('hidden');
}

function showDashboard() {
    document.getElementById('authSection').classList.add('hidden');
    document.getElementById('dashboardSection').classList.remove('hidden');
    document.getElementById('userName').textContent = `Welcome, ${DB.currentUser.name} (${DB.currentUser.role})`;
    
    // Show appropriate panel
    document.getElementById('adminPanel').classList.add('hidden');
    document.getElementById('userPanel').classList.add('hidden');
    document.getElementById('ownerPanel').classList.add('hidden');
    
    if (DB.currentUser.role === 'admin') {
        document.getElementById('adminPanel').classList.remove('hidden');
        loadAdminPanel();
    } else if (DB.currentUser.role === 'user') {
        document.getElementById('userPanel').classList.remove('hidden');
        loadUserPanel();
    } else if (DB.currentUser.role === 'owner') {
        document.getElementById('ownerPanel').classList.remove('hidden');
        loadOwnerPanel();
    }
}

// Admin functions
function showAddStoreForm() {
    document.getElementById('addStoreForm').classList.toggle('hidden');
}

function addStore() {
    const name = document.getElementById('storeName').value;
    const email = document.getElementById('storeEmail').value;
    const address = document.getElementById('storeAddress').value;
    const password = document.getElementById('storePassword').value;
    
    if (!name || !email || !address || !password) {
        alert('All fields required');
        return;
    }
    
    const store = { id: Date.now(), name, email, address, ownerId: null };
    const owner = { id: Date.now() + 1, name, email, password, address, role: 'owner', storeId: store.id };
    
    DB.stores.push(store);
    DB.users.push(owner);
    DB.save();
    
    alert('Store added successfully');
    document.getElementById('addStoreForm').classList.add('hidden');
    document.getElementById('storeName').value = '';
    document.getElementById('storeEmail').value = '';
    document.getElementById('storeAddress').value = '';
    document.getElementById('storePassword').value = '';
    loadAdminPanel();
}

function loadAdminPanel() {
    const list = document.getElementById('adminStoreList');
    list.innerHTML = '<h3>All Stores</h3>';
    
    DB.stores.forEach(store => {
        const ratings = DB.ratings.filter(r => r.storeId === store.id);
        const avgRating = ratings.length ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1) : 'No ratings';
        
        list.innerHTML += `
            <div class="store-card">
                <h3>${store.name}</h3>
                <p>Email: ${store.email}</p>
                <p>Address: ${store.address}</p>
                <p>Average Rating: ${avgRating}</p>
                <p>Total Ratings: ${ratings.length}</p>
            </div>
        `;
    });
}

// User functions
function loadUserPanel() {
    const list = document.getElementById('userStoreList');
    list.innerHTML = '';
    
    DB.stores.forEach(store => {
        const ratings = DB.ratings.filter(r => r.storeId === store.id);
        const avgRating = ratings.length ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1) : 'No ratings';
        const userRating = ratings.find(r => r.userId === DB.currentUser.id);
        
        list.innerHTML += `
            <div class="store-card">
                <h3>${store.name}</h3>
                <p>Email: ${store.email}</p>
                <p>Address: ${store.address}</p>
                <p>Average Rating: ${avgRating} (${ratings.length} ratings)</p>
                <div class="rating">
                    ${[1,2,3,4,5].map(star => 
                        `<span class="star ${userRating && userRating.rating >= star ? 'active' : ''}" 
                         onclick="rateStore(${store.id}, ${star})">★</span>`
                    ).join('')}
                </div>
                ${userRating ? `<p>Your rating: ${userRating.rating} stars</p>` : ''}
            </div>
        `;
    });
}

function rateStore(storeId, rating) {
    // Check if user already rated
    const existingRating = DB.ratings.find(r => r.storeId === storeId && r.userId === DB.currentUser.id);
    
    if (existingRating) {
        existingRating.rating = rating;
    } else {
        DB.ratings.push({ id: Date.now(), storeId, userId: DB.currentUser.id, rating });
    }
    
    DB.save();
    loadUserPanel();
}

// Owner functions
function loadOwnerPanel() {
    const info = document.getElementById('ownerStoreInfo');
    const store = DB.stores.find(s => s.email === DB.currentUser.email);
    
    if (!store) {
        info.innerHTML = '<p>No store assigned</p>';
        return;
    }
    
    const ratings = DB.ratings.filter(r => r.storeId === store.id);
    const avgRating = ratings.length ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1) : 'No ratings';
    
    info.innerHTML = `
        <div class="store-card">
            <h3>${store.name}</h3>
            <p>Email: ${store.email}</p>
            <p>Address: ${store.address}</p>
            <p>Average Rating: ${avgRating}</p>
            <p>Total Ratings: ${ratings.length}</p>
            <h4>Rating Breakdown:</h4>
            ${[5,4,3,2,1].map(star => {
                const count = ratings.filter(r => r.rating === star).length;
                return `<p>${star} stars: ${count} ratings</p>`;
            }).join('')}
        </div>
    `;
}
