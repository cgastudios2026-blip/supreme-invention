// Authentication JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const forgotForm = document.getElementById('forgotForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (forgotForm) {
        forgotForm.addEventListener('submit', handleForgot);
    }
});

async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showMessage('registerMessage', 'Passwords do not match', 'danger');
        return;
    }
    
    const formData = new FormData();
    formData.append('action', 'register');
    formData.append('username', username);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('confirm_password', confirmPassword);
    
    try {
        const response = await fetch('php/auth.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        if (data.success) {
            showMessage('registerMessage', data.message, 'success');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            showMessage('registerMessage', data.message, 'danger');
        }
    } catch (error) {
        showMessage('registerMessage', 'An error occurred', 'danger');
    }
}

async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const formData = new FormData();
    formData.append('action', 'login');
    formData.append('username', username);
    formData.append('password', password);
    
    try {
        const response = await fetch('php/auth.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        if (data.success) {
            localStorage.setItem('gameverse_user', username);
            showMessage('loginMessage', 'Login successful!', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showMessage('loginMessage', data.message, 'danger');
        }
    } catch (error) {
        showMessage('loginMessage', 'An error occurred', 'danger');
    }
}

async function handleForgot(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    
    const formData = new FormData();
    formData.append('action', 'forgot');
    formData.append('email', email);
    
    try {
        const response = await fetch('php/auth.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        if (data.success) {
            showMessage('forgotMessage', data.message, 'success');
        } else {
            showMessage('forgotMessage', data.message, 'danger');
        }
    } catch (error) {
        showMessage('forgotMessage', 'An error occurred', 'danger');
    }
}
