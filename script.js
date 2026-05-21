document.addEventListener('DOMContentLoaded', () => {
    const loginBox = document.getElementById('login-box');
    const signupBox = document.getElementById('signup-box');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

 
    const toSignup = document.getElementById('show-signup');
    const toLogin = document.getElementById('show-login');

    const passRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

    function showToast(message, type = "error") {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        if(type === "success") toast.style.background = "#10b981"; // Зелений для успіху
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    const triggerError = (element) => {
        element.classList.add('shake');
        setTimeout(() => element.classList.remove('shake'), 500);
    };

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const passInput = document.getElementById('login-pass');
        
        if (!passRegex.test(passInput.value)) {
            showToast("⚠️ Invalid password format!");
            triggerError(loginBox); 
            return;
        }

        showToast("✅ Login successful!", "success");
        loginForm.reset();
    });

    
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const passInput = document.getElementById('signup-pass');

        if (!passRegex.test(passInput.value)) {
            showToast("⚠️ Password too weak!");
            triggerError(signupBox);
            return;
        }

        showToast("🚀 Account created!", "success");
        signupForm.reset();
        setTimeout(() => switchBoxes(signupBox, loginBox), 1000);
    });

    function switchBoxes(hide, show) {
        hide.classList.add('hidden-state');
        setTimeout(() => {
            hide.style.display = 'none';
            show.style.display = 'block';
            setTimeout(() => {
                show.classList.remove('hidden-state');
                show.classList.add('fade-in');
            }, 20);
        }, 300);
    }

    toSignup.addEventListener('click', (e) => { e.preventDefault(); switchBoxes(loginBox, signupBox); });
    toLogin.addEventListener('click', (e) => { e.preventDefault(); switchBoxes(signupBox, loginBox); });

    document.querySelectorAll('.toggle-icon').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            input.type = input.type === 'password' ? 'text' : 'password';
            this.textContent = input.type === 'password' ? '👁️' : '🔒';
        });
    });
});