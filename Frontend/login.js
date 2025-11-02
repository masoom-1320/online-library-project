// This is Frontend/login.js

// Wait for the page to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // Find the login form
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', async (e) => {
        // Stop the form from reloading the page
        e.preventDefault(); 

        // Get the values from the form inputs
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // --- Send data to the backend ---
        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    // Tell the server we're sending JSON data
                    'Content-Type': 'application/json' 
                },
                // 'body' is the data we're sending
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) { 
                alert('Success! ' + data.message);
                
                sessionStorage.setItem('loggedInUserEmail', email); 
                
                 window.location.href = 'books.html'; 
            } else {
                // Show the error message from the server (e.g., "Invalid credentials")
                alert('Error: ' + data.message);
            }

        } catch (error) {
            console.error('Network error:', error);
            alert('Could not connect to the server. Is it running?');
        }
    });
});