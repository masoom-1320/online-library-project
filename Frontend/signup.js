// This is Frontend/signup.js

// Wait for the page to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // Find the signup form
    const signupForm = document.getElementById('signup-form');

    signupForm.addEventListener('submit', async (e) => {
        // Stop the form from reloading the page
        e.preventDefault(); 

        // Get the values from the form inputs
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        // --- Simple validation ---
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return; // Stop the function
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return; // Stop the function
        }

        // --- Send data to the backend ---
        try {
            // 'fetch' is the modern way to send network requests
            const response = await fetch('http://localhost:3000/signup', {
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

            // Get the JSON response from the server
            const data = await response.json();

            if (response.ok) { // response.ok is true if status is 200-299
                alert('Success! ' + data.message);
                // Redirect to the login page after successful signup
                window.location.href = 'login.html'; 
            } else {
                // Show the error message from the server (e.g., "Email already in use")
                alert('Error: ' + data.message);
            }

        } catch (error) {
            console.error('Network error:', error);
            alert('Could not connect to the server. Is it running?');
        }
    });
});