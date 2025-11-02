CREATE DATABASE online_library;
USE online_library;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
USE online_library;
CREATE TABLE books (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    img_url VARCHAR(1024),
    text_file VARCHAR(255)
);
INSERT INTO books (id, title, author, img_url, text_file)
VALUES 
('gatsby', 'The Great Gatsby', 'F. Scott Fitzgerald', './Images/The_Great_Gatsby.jpg', 'book-text/gatsby.txt'),
('s_patient', 'The Silent Patient', 'Alex Michaelides', './Images/The_silent_patient.jpg', NULL),
('mockingbird', 'To Kill a Mockingbird', 'Harper Lee', './Images/To_kill_a_Mockingbird.jpg', 'book-text/mockingbird-sample.txt'),
('invisible', 'The Invisible Man', 'H. G. Wells', './Images/The_invisible_man.jpg', 'book-text/invisible.txt'),
('1984', '1984', 'George Orwell', './Images/1984.jpg', 'book-text/1984.txt'),
('secret', 'The Secret History', 'Donna Tartt', './Images/The_secret_history.jpg', NULL),
('last_laugh', 'Last Laugh', 'K. R. Alexander', './Images/Last_Laugh.jpg', NULL),
('harry_p', 'Harry Potter and the Sorcerer\'s Stone', 'J.K. Rowling', './Images/Harry_Potter.jpg', NULL),
('Frankenstein', 'Frankenstein', 'Mary Shelley', './Images/Frankenstein.jpg', 'book-text/frankenstein.txt'),
('Pri_pre', 'Pride and Prejudice', 'Jane Austen', './Images/Pride_&_Prejudice.jpg', 'book-text/pride-prejudice.txt'),
('rings', 'The Lord Of the Rings', 'John Ronald Reuel Tolkien', './Images/The_lord_Of_the_Rings.jpg', NULL),
('othello', 'Othello', 'William Shakespeare', './Images/Othello.jpg', 'book-text/othello.txt');