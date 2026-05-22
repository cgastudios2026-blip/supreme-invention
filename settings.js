// Settings Management
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    setupSettingsEventListeners();
});

function loadSettings() {
    // Load from localStorage (in real app, fetch from PHP)
    const transparency = localStorage.getItem('gameverse_transparency') || 100;
    const theme = localStorage.getItem('gameverse_theme') || 'dark';
    
    document.getElementById('transparencySlider').value = transparency;
    document.getElementById('transparencyValue').textContent = transparency + '%';
    document.getElementById('themeSelect').value = theme;
    
    applyTransparency(transparency);
}

function setupSettingsEventListeners() {
    // Transparency slider
    const transparencySlider = document.getElementById('transparencySlider');
    if (transparencySlider) {
        transparencySlider.addEventListener('input', (e) => {
            const value = e.target.value;
            document.getElementById('transparencyValue').textContent = value + '%';
            applyTransparency(value);
        });
    }
    
    // Sound toggle
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', toggleSwitch);
    }
    
    // Music toggle
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleSwitch);
    }
    
    // Notifications toggle
    const notificationsToggle = document.getElementById('notificationsToggle');
    if (notificationsToggle) {
        notificationsToggle.addEventListener('click', toggleSwitch);
    }
    
    // Email notifications toggle
    const emailToggle = document.getElementById('emailNotificationsToggle');
    if (emailToggle) {
        emailToggle.addEventListener('click', toggleSwitch);
    }
    
    // Volume slider
    const volumeSlider = document.getElementById('volumeSlider');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            document.getElementById('volumeValue').textContent = e.target.value + '%';
        });
    }
    
    // Theme select
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
            applyTheme(e.target.value);
        });
    }
    
    // Load profile info
    loadProfileInfo();
}

function toggleSwitch(e) {
    e.currentTarget.classList.toggle('active');
}

function applyTransparency(value) {
    const opacity = value / 100;
    document.body.style.opacity = opacity;
    localStorage.setItem('gameverse_transparency', value);
    
    // Apply appropriate class
    document.body.classList.remove('low-opacity', 'medium-opacity', 'high-opacity');
    if (value < 50) {
        document.body.classList.add('high-opacity');
    } else if (value < 80) {
        document.body.classList.add('medium-opacity');
    } else {
        document.body.classList.add('low-opacity');
    }
}

function applyTheme(theme) {
    localStorage.setItem('gameverse_theme', theme);
    // Implement theme switching (light/dark/auto)
    if (theme === 'light') {
        document.documentElement.style.setProperty('--dark-bg', '#ffffff');
        document.documentElement.style.setProperty('--card-bg', '#f5f5f5');
        document.documentElement.style.setProperty('--text-primary', '#000000');
    } else {
        document.documentElement.style.setProperty('--dark-bg', '#0f172a');
        document.documentElement.style.setProperty('--card-bg', '#1e293b');
        document.documentElement.style.setProperty('--text-primary', '#f1f5f9');
    }
}

function loadProfileInfo() {
    const username = localStorage.getItem('gameverse_user') || 'User';
    const email = localStorage.getItem('gameverse_email') || 'user@example.com';
    const memberSince = localStorage.getItem('gameverse_joined') || new Date().toLocaleDateString();
    
    const usernameField = document.getElementById('profileUsername');
    const emailField = document.getElementById('profileEmail');
    const memberField = document.getElementById('memberSince');
    
    if (usernameField) usernameField.value = username;
    if (emailField) emailField.value = email;
    if (memberField) memberField.textContent = 'Member since ' + memberSince;
}

function saveSettings() {
    const transparency = document.getElementById('transparencySlider').value;
    const theme = document.getElementById('themeSelect').value;
    const sound = document.getElementById('soundToggle').classList.contains('active');
    const notifications = document.getElementById('notificationsToggle').classList.contains('active');
    
    localStorage.setItem('gameverse_transparency', transparency);
    localStorage.setItem('gameverse_theme', theme);
    localStorage.setItem('gameverse_sound', sound);
    localStorage.setItem('gameverse_notifications', notifications);
    
    showMessage('settingsMessage', 'Settings saved successfully!', 'success');
}
