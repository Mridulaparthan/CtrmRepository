document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Function to validate the form
    form.addEventListener('submit', function(event) {
        // Prevent the form from submitting normally
        event.preventDefault(); 
        
        // Clear previous errors
        emailError.textContent = '';
        passwordError.textContent = '';
        emailInput.classList.remove('input-error');
        passwordInput.classList.remove('input-error');

        let isValid = true;

        // 1. Email/Username Validation (checking for empty)
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Please enter your email or username.';
            emailInput.classList.add('input-error');
            isValid = false;
        }

        // 2. Password Validation (checking for empty)
        if (passwordInput.value.trim() === '') {
            passwordError.textContent = 'Please enter your password.';
            passwordInput.classList.add('input-error');
            isValid = false;
        }

        // If all fields are valid, you can proceed with the actual login logic
        if (isValid) {
            alert('Validation successful! Proceeding to login...');
            // In a real application, you would make an AJAX request here
            // e.g., form.submit(); or fetch('/login', {method: 'POST', body: data});
        }
    });
    
    // Optional: Add a simple class for visual error feedback
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = ".input-error { border: 1px solid red !important; }";
    document.head.appendChild(styleSheet);
    
});
