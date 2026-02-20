// Authentication

// Check if admin
const isAdmin = () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    return user && user.role === 'admin';
};

// Signup
const handleSignup = (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-msg');

    if (!name || !email || !password) {
        errorMsg.textContent = "All fields are required";
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(u => u.email === email)) {
        errorMsg.textContent = "Email already exists";
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        role: 'user',
        cart: []
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Signup Successful! Please Login.');
    window.location.href = 'login.html';
};

// Login
const handleLogin = (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-msg');

    if (email === 'admin@nykaa.com' && password === 'admin123') {
        const adminUser = {
            id: 'admin',
            name: 'Admin',
            email: 'admin@nykaa.com',
            role: 'admin'
        };
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        window.location.href = 'admin.html';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
       
        window.location.href = 'index.html';
    } else {
        errorMsg.textContent = "Invalid email or password";
    }
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});
