# 📚 Task 3: Book Management REST API (Node.js + Express)

## 🚀 Project Overview
This project is part of the *Web Development Internship*.  
The goal is to build a simple *REST API* to manage a list of books using *Node.js* and *Express.js*.  
The data is stored *in-memory (array)*, not in a database.

## 🛠 Features
- *GET /books* → Fetch all books
- *POST /books* → Add a new book
- *PUT /books/:id* → Update a book by ID
- *DELETE /books/:id* → Delete a book by ID

Each book object looks like this:
```json
{
  "id": 1,
  "title": "Book Title",
  "author": "Author Name"
}
