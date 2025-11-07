const axios = require('axios');
const baseUrl = 'http://localhost:3000';

// Task 10: Get all books using async/await (async callback)
async function getAllBooksAsync() {
  try {
    const response = await axios.get(`${baseUrl}/books`);
    console.log('All books:', response.data);
  } catch (error) {
    console.error('Error getting books:', error.message);
  }
}

// Task 11: Search by ISBN using promises
function searchByIsbn(isbn) {
  axios.get(`${baseUrl}/books/isbn/${isbn}`)
    .then(response => {
      console.log('Book by ISBN:', response.data);
    })
    .catch(error => {
      console.error('Error finding book by ISBN:', error.message);
    });
}

// Task 12: Search by author using promises
function searchByAuthor(author) {
  axios.get(`${baseUrl}/books/author/${author}`)
    .then(response => {
      console.log('Books by Author:', response.data);
    })
    .catch(error => {
      console.error('Error finding books by author:', error.message);
    });
}

// Task 13: Search by title using promises
function searchByTitle(title) {
  axios.get(`${baseUrl}/books/title/${title}`)
    .then(response => {
      console.log('Books by Title:', response.data);
    })
    .catch(error => {
      console.error('Error finding books by title:', error.message);
    });
}

// You can call these functions to test:
// getAllBooksAsync();
// searchByIsbn('12345');
// searchByAuthor('John Doe');
// searchByTitle('Express');
