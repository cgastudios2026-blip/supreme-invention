// Main JavaScript
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    setupUserMenu();
    setupSettingsNavigation();
});

// Check if user is logged in
function checkAuthStatus() {
    const loginBtn = document.querySelector('.user-menu .btn-primary');
    const userMenu = document.getElementById('userMenuToggle');
    
    // In a real app, check session with PHP
    // For now, check localStorage
    if (localStorage.getItem('gameverse_user')) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'inline-block';
    }
}

// User menu toggle
function setupUserMenu() {
    const toggle = document.getElementById('userMenuToggle');
    const dropdown = document.getElementById('userDropdown');
    
    if (toggle) {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });
    }
    
    document.addEventListener('click', () => {
        if (dropdown && dropdown.classList.contains('active')) {
            dropdown.classList.remove('active');
        }
    });
}

// Settings Navigation
function setupSettingsNavigation() {
    const navLinks = document.querySelectorAll('.settings-nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.settings-section').forEach(section => {
                section.style.display = 'none';
            });
            
            // Show selected section
            const section = link.getAttribute('data-section');
            const sectionElement = document.getElementById(`${section}-section`);
            if (sectionElement) {
                sectionElement.style.display = 'block';
            }
        });
    });
}

// Show message
function showMessage(elementId, message, type = 'info') {
    const element = document.getElementById(elementId);
    if (element) {
        const alertClass = `alert alert-${type}`;
        const icon = type === 'success' ? 'bx-check-circle' : 
                    type === 'danger' ? 'bx-x-circle' : 'bx-info-circle';
        
        element.innerHTML = `
            <div class="${alertClass}">
                <i class='bx ${icon}'></i>
                <span>${message}</span>
            </div>
        `;
        
        setTimeout(() => {
            element.innerHTML = '';
        }, 5000);
    }
}

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// API Call Helper
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };
    
    if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`php/${endpoint}`, options);
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, message: 'Network error' };
    }
}

// Logout
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const response = await apiCall('auth.php?action=logout', 'POST');
            if (response.success) {
                localStorage.removeItem('gameverse_user');
                window.location.href = 'login.html';
            }
        });
    }
});
