// This is Frontend/global.js
// It will run on EVERY page

document.addEventListener('DOMContentLoaded', () => {
    
    // Check if the user is logged in by looking at sessionStorage
    const userEmail = sessionStorage.getItem('loggedInUserEmail');

    // Find all 'login-link' elements
    const loginLinks = document.querySelectorAll('.login-link');
    
    if (userEmail) {
        // --- USER IS LOGGED IN ---
        
        // Change all "Login" links to "Logout"
        loginLinks.forEach(link => {
            link.textContent = 'Logout'; // Change text
            link.href = '#'; // Change link to '#' so it doesn't go to login.html
            
            // Add a click event to make it log out
            link.addEventListener('click', (e) => {
                e.preventDefault(); // Stop the link
                
                // Clear the user from session storage
                sessionStorage.removeItem('loggedInUserEmail');
                
                // Send them back to the homepage
                alert('You have been logged out.');
                window.location.href = 'index.html';
            });
        });

    } else {
        // --- USER IS NOT LOGGED IN ---
        
        // Make sure all login links point to login.html
        loginLinks.forEach(link => {
            link.textContent = 'Login';
            link.href = 'login.html';
        });
    }
});

// ... (all your existing code is above this) ...

// --- Handle Contact Form Submission ---
// This runs on every page
const mainContactForm = document.getElementById('main-contact-form');

if (mainContactForm) {
    mainContactForm.addEventListener('submit', function(e) {
        // Stop the form from submitting and reloading the page
        e.preventDefault(); 
        
        // Just show a simple message
        alert('Thank you for your message! (This is a demo)');
        
        // Optional: Clear the form
        mainContactForm.reset();
    });
}