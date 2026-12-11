const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (!isValid(username)) {
            users.push({
                username: username,
                password: password
            });

            return res.status(200).json({
                message: "User successfully registered. Now you can login"
            });
        } else {
            return res.status(404).json({
                message: "Username already exists"
            });
        }
    }

    return res.status(404).json({
        message: "Username and password are required"
    });
});

public_users.get('/books', (req, res) => {
    res.json(books);
});


// Get the book list available in the shop
// Get the book list available in the shop
public_users.get('/', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:5000/books');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books" });
    }
});
// Get book details based on ISBN using Axios
public_users.get('/isbn/:isbn', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:5000/books');
        const isbn = req.params.isbn;
        const book = response.data[isbn];

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: "Error fetching book details" });
    }
});
  
// Get book details based on author using Axios
public_users.get("/author/:author", async (req, res) => {
    try {
        const response = await axios.get("http://localhost:5000/books");
        const author = req.params.author;
        const filtered_books = Object.values(response.data).filter(
            book => book.author === author
        );
        res.json(filtered_books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books by author" });
    }
});

// Get book details based on title using Axios
public_users.get("/title/:title", async (req, res) => {
    try {
        const response = await axios.get("http://localhost:5000/books");
        const title = req.params.title;

        const filtered_books = Object.values(response.data).filter(
            book => book.title === title
        );

        res.json(filtered_books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books by title" });
    }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    const isbn = req.params.isbn;
    res.send(books[isbn].reviews);
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.general = public_users;
