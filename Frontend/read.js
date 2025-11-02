// --- NEW: Page Protection ---
// This check runs immediately.
const loggedInUser = sessionStorage.getItem('loggedInUserEmail');

if (!loggedInUser) {
    // If no user is logged in, redirect to the login page
    alert('You must be logged in to read a book.');
    window.location.href = 'login.html';
}
// --- End of Page Protection ---


// Run this code when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadBookContent();
});

async function loadBookContent() {
    // 1. Get the book ID from the URL (e.g., "gatsby")
    const params = new URLSearchParams(window.location.search);
    const bookId = params.get('book');

    // 2. Find the HTML elements
    const bookTitleElement = document.getElementById('book-title');
    const bookTextElement = document.getElementById('book-text-content');

    if (!bookId) {
        // No book ID in the URL
        bookTitleElement.textContent = "Book Not Found";
        bookTextElement.innerHTML = "<p>No book was selected. Please go back to the library and try again.</p>";
        return;
    }

    try {
        // 3. Fetch the book's info from our database (via the server)
        const response = await fetch(`http://localhost:3000/book/${bookId}`);
        
        if (!response.ok) {
            throw new Error('Book not found in database');
        }

        const book = await response.json(); // This is our book data from MySQL

        // 4. We have the book info! Now check if we have a text file
        bookTitleElement.textContent = book.title; // Set the title

        if (book.text_file) {
            // This book has a text file (e.g., gatsby.txt)
            // 5. Fetch the actual book text from the .txt file
            const textResponse = await fetch(book.text_file);
            if (!textResponse.ok) {
                throw new Error('Book text file not found');
            }
            const text = await textResponse.text();

            // 6. Format and display the text
            formatAndDisplayBookText(text, bookTextElement);

        } else {
            // This book has no text file (e.g., Harry Potter, Lord of the Rings)
            // This is 'NULL' in the database, so book.text_file is null
            bookTextElement.innerHTML = `<p>Sorry, the full text for <strong>${book.title}</strong> is not available for reading due to copyright restrictions. This is a college project, so only public domain books are included in full. The available books are "1984" , "Frankenstein" , "The Great Gatsby" , "The Invisble Man" , "Othello" , "Pride and Prejudice". Thank You !</p>`;
        }

    } catch (error) {
        console.error('Error loading book:', error);
        bookTitleElement.textContent = "Book Not Found";
        bookTextElement.innerHTML = "<p>Sorry, we couldn't find the book you were looking for. Please go back to the library and try again.</p>";
    }
}


/**
 * Takes a giant string of plain text and formats it into HTML paragraphs.
 */
function formatAndDisplayBookText(text, element) {
    // Clear the "Loading..." message
    element.innerHTML = '';

    // Split the entire book text by newlines (paragraphs)
    const paragraphs = text.split('\n');

    // Create a <p> tag for each paragraph and add it to the page
    paragraphs.forEach(p_text => {
        // We check if the line is just whitespace
        if (p_text.trim() !== '') {
            const p_element = document.createElement('p');
            p_element.textContent = p_text;
            element.appendChild(p_element);
        }
    });
}