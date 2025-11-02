// --- Page Protection ---
const loggedInUser = sessionStorage.getItem('loggedInUserEmail');
if (!loggedInUser) {
    alert('You must be logged in to view the library.');
    window.location.href = 'login.html';
}
// --- End of Page Protection ---


// --- Run when page is loaded ---
document.addEventListener('DOMContentLoaded', function() {
    // 1. Load all books when the page first opens
    loadAllBooks();

    // 2. Add a listener to the new search form
    const searchForm = document.getElementById('search-form');
    searchForm.addEventListener('submit', handleSearch);
});


/**
 * Fetches all books from the server.
 * This runs when the page first loads.
 */
async function loadAllBooks() {
    try {
        const response = await fetch('http://localhost:3000/books');
        if (!response.ok) {
            throw new Error('Failed to fetch books from server');
        }
        const myBooks = await response.json();
        
        // Use our new function to display the books
        displayBooks(myBooks);

    } catch (error) {
        console.error('Error loading books:', error);
        const gallery = document.getElementById('book-gallery');
        gallery.innerHTML = "Error loading books. Please try again later.";
    }
}

/**
 * Handles the search form submission.
 */
async function handleSearch(e) {
    // Stop the form from reloading the page
    e.preventDefault(); 
    
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim(); // Get search text

    // If the search is empty, just load all books again
    if (!searchTerm) {
        loadAllBooks();
        return;
    }

    try {
        // 3. Call our new /search route
        const response = await fetch(`http://localhost:3000/search?q=${searchTerm}`);
        if (!response.ok) {
            throw new Error('Search failed');
        }
        const foundBooks = await response.json();

        // 4. Display the books that were found
        displayBooks(foundBooks);

    } catch (error) {
        console.error('Error searching:', error);
        const gallery = document.getElementById('book-gallery');
        gallery.innerHTML = "Error during search. Please try again.";
    }
}


/**
 * A helper function to display a list of books in the gallery.
 * Both loadAllBooks and handleSearch use this.
 */
function displayBooks(bookArray) {
    const gallery = document.getElementById('book-gallery');

    // Clear any old results
    gallery.innerHTML = ""; 

    if (bookArray.length === 0) {
        gallery.innerHTML = "<h3>No books match your search.</h3>";
        return;
    }

    // Loop through the books and create cards
    bookArray.forEach(function(book) {
        const bookCard = `
            <div class="book-card">
                <img src="${book.img_url}" alt="Cover of ${book.title}">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <a href="read.html?book=${book.id}" class="read-btn">Read Now</a>
            </div>
        `;
        gallery.innerHTML += bookCard;
    });
}