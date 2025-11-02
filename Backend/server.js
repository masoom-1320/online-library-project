// This is our main backend server file: server.js

// 1. Import necessary packages
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');    // Allows frontend to talk to backend
const bcrypt = require('bcrypt'); // For hashing passwords

// 2. Create an Express app
const app = express();
const port = 3000; // The port our server will run on

// 3. Set up Middleware
app.use(cors()); // Allows frontend to talk to backend
app.use(express.json()); // Allows server to read JSON from requests

// 4. Set up the MySQL database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Mysql13052004@', // Your password
    database: 'online_library'
});

// 5. Try to connect to the database
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL database: ' + err.stack);
        return;
    }
    console.log('Connected to MySQL database as id ' + db.threadId);
});

// 6. Create a simple test route
app.get('/', (req, res) => {
    res.send('Hello! The backend server is running.');
});

// --- 7. Create Signup Route ---
app.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user already exists
        const checkUserQuery = 'SELECT email FROM users WHERE email = ?';
        db.query(checkUserQuery, [email], async (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Database error' });
            }
            
            if (results.length > 0) {
                // User already exists
                return res.status(400).json({ message: 'Email already in use' });
            }

            // User doesn't exist, so hash the password
            const saltRounds = 10; // Standard number of salt rounds
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            // Store the new user in the database
            const insertUserQuery = 'INSERT INTO users (email, password) VALUES (?, ?)';
            db.query(insertUserQuery, [email, hashedPassword], (err, result) => {
                if (err) {
                    console.log(err);
                    return res.status(500).json({ message: 'Database error' });
                }
                
                // Success!
                console.log('User created:', email);
                res.status(201).json({ message: 'User created successfully' });
            });
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- 8. Create Login Route ---
app.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;

        // Find the user in the database
        const findUserQuery = 'SELECT * FROM users WHERE email = ?';
        db.query(findUserQuery, [email], async (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Database error' });
            }

            // Check if user was found
            if (results.length === 0) {
                // We use a general error message for security
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            // User was found, now check the password
            const user = results[0]; // Get the first user (should be unique)
            
            // 'bcrypt.compare' checks the plain password against the hashed one
            const isMatch = await bcrypt.compare(password, user.password);

            if (isMatch) {
                // Passwords match!
                console.log('Login successful:', user.email);
                res.status(200).json({ message: 'Login successful' });
            } else {
                // Passwords do not match
                console.log('Failed login attempt:', user.email);
                res.status(400).json({ message: 'Invalid credentials' });
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- 9. Create Route to Get All Books ---
app.get('/books', (req, res) => {
    try {
        const getAllBooksQuery = 'SELECT * FROM books';
        
        db.query(getAllBooksQuery, (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Database error' });
            }
            
            // Success! Send the list of books as JSON
            res.status(200).json(results);
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- 10. Create Route to Get ONE Book ---
// :id is a "URL parameter" - it will be whatever ID we pass in
app.get('/book/:id', (req, res) => {
    try {
        const bookId = req.params.id; // Get the id from the URL (e.g., "gatsby")
        const getOneBookQuery = 'SELECT * FROM books WHERE id = ?';
        
        db.query(getOneBookQuery, [bookId], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Database error' });
            }
            
            if (results.length === 0) {
                return res.status(404).json({ message: 'Book not found' });
            }

            // Success! Send the single book's data
            res.status(200).json(results[0]);
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error' });
    }
});
// --- 11. NEW: Create Search Route ---
app.get('/search', (req, res) => {
    try {
        // Get the search term from the URL query parameter 'q'
        const queryTerm = req.query.q;

        // We use 'CONCAT' to add the '%' wildcards for the LIKE query
        // This means "find anything that *contains* the queryTerm"
        const searchQuery = "SELECT * FROM books WHERE title LIKE CONCAT('%', ?, '%') OR author LIKE CONCAT('%', ?, '%')";
        
        db.query(searchQuery, [queryTerm, queryTerm], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Database error' });
            }
            
            // Success! Send the list of found books
            res.status(200).json(results);
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error' });
    }
});
// --- End of New Search Route ---
// --- 11. Start the server ---
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});