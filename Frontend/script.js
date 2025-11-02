// my main script.js file

console.log("Homepage script is running!");

// --- Carousel Code ---

let slideIndex = 0; // start at the first slide
showSlide(slideIndex); // show the first slide when page loads

// function to change slide
function changeSlide(n) {
    showSlide(slideIndex += n);
}

// main function to show a specific slide
function showSlide(n) {
    let slides = document.getElementsByClassName("carousel-slide");
    
    // if we go past the last slide, wrap to the first
    if (n >= slides.length) {
        slideIndex = 0;
    }
    
    // if we go before the first slide, wrap to the last
    if (n < 0) {
        slideIndex = slides.length - 1;
    }

    // loop to hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        slides[i].classList.remove("active");
    }

    // show the current slide
    if (slides[slideIndex]) { // check if slide exists
        slides[slideIndex].style.display = "block";
        slides[slideIndex].classList.add("active");
    }
}

// ... (your existing console.log and carousel code is above this) ...

// --- NEW: Load Featured Books on Homepage ---

// A small list of featured books (we can just copy from books.js)
const featuredBooks = [
    {
        id : "gatsby",
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        img: './Images/The_Great_Gatsby.jpg'
    },
    {
        id : "mockingbird",
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        img: './Images/To_kill_a_Mockingbird.jpg'
    },
    {
        id : "1984",
        title: "1984",
        author: "George Orwell",
        img: './Images/1984.jpg'
    }
];


    document.addEventListener('DOMContentLoaded', function() {
        loadFeaturedBooks();
        });

// Function to load the featured books
function loadFeaturedBooks() {
    // We select the new gallery ID from index.html
    const gallery = document.getElementById('home-book-gallery');
    
    // a check to make sure the gallery exists on this page
    if (!gallery) {
        return; 
    }
    
    gallery.innerHTML = ""; // Clear any placeholders

    // Loop and create cards
    featuredBooks.forEach(function(book) {
        const bookCard = `
            <div class="book-card">
                <img src="${book.img}" alt="Cover of ${book.title}">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <a href="read.html?book=${book.id}" class="read-btn">Read Now</a>
            </div>
        `;
        gallery.innerHTML += bookCard;
    });
}