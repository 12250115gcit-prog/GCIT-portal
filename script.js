// Login Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if (username && password) {
                // In real application, this would connect to a backend
                alert('Login successful! Redirecting to dashboard...');
                window.location.href = 'home.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }

    // Leave Form Handling
    const leaveForm = document.getElementById('leaveForm');
    if (leaveForm) {
        leaveForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Leave application submitted successfully!');
            leaveForm.reset();
        });
    }

    // Simple Theme Toggle (Extra Feature)
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '🌙 Dark Mode';
    themeToggle.className = 'btn btn-outline-secondary btn-sm';
    themeToggle.style.position = 'fixed';
    themeToggle.style.bottom = '20px';
    themeToggle.style.right = '20px';
    themeToggle.style.zIndex = '1000';
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '☀️ Light Mode';
            document.body.style.backgroundColor = '#1a1a1a';
            document.body.style.color = 'white';
        } else {
            themeToggle.innerHTML = '🌙 Dark Mode';
            document.body.style.backgroundColor = '';
            document.body.style.color = '';
        }
    });
    
    document.body.appendChild(themeToggle);
});