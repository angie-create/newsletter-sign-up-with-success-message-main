document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('error-message');
    const signupForm = document.getElementById('signup-form');
    const successMessage = document.getElementById('success-message');
    const userEmailSpan = document.getElementById('user-email');
    const dismissBtn = document.getElementById('dismiss-btn');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Show error message
    function showError(message) {
        console.log('Showing error:', message); // Debug log
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        emailInput.classList.add('error');
        console.log('Error classes added:', errorMessage.classList, emailInput.classList); // Debug log
    }

    // Hide error message
    function hideError() {
        errorMessage.classList.remove('show');
        emailInput.classList.remove('error');
    }

    // Validate email
    function validateEmail(email) {
        if (!email.trim()) {
            showError('Valid email required');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            showError('Valid email required');
            return false;
        }
        
        hideError();
        return true;
    }

    // Show success page
    function showSuccess(email) {
        signupForm.style.display = 'none';
        successMessage.classList.add('show');
        userEmailSpan.textContent = email;
    }

    // Show signup form
    function showSignup() {
        successMessage.classList.remove('show');
        signupForm.style.display = 'block';
        emailInput.value = '';
        hideError();
    }

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value;
        
        if (validateEmail(email)) {
            showSuccess(email);
        }
    });

    // Handle dismiss button
    dismissBtn.addEventListener('click', function() {
        showSignup();
    });

    // Real-time validation on input
    emailInput.addEventListener('input', function() {
        if (errorMessage.classList.contains('show')) {
            const email = emailInput.value;
            if (email.trim() && emailRegex.test(email)) {
                hideError();
            }
        }
    });

    // Clear error when user starts typing
    emailInput.addEventListener('focus', function() {
        if (errorMessage.classList.contains('show')) {
            hideError();
        }
    });
});