

const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");

let books = [];
let cart = [];

function displayBooks(bookItems) {
    bookList.innerHTML = "";

    bookItems.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Price: ₹${book.price}</p>
            <button>Add to Cart</button>
        `;

        bookList.appendChild(card);
    });
}

async function loadBooks() {
    try {
        const response = await fetch("http://localhost:5000/api/books");

        if (!response.ok) {
            throw new Error("Unable to load books");
        }

        books = await response.json();
        displayBooks(books);

    } catch (error) {
        bookList.innerHTML =
            "<p>Books load avvaledu. Backend server check cheyyi.</p>";
        console.error(error);
    }
}

searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchText) ||
        book.author.toLowerCase().includes(searchText)
    );

    displayBooks(filteredBooks);
});

function updateCart() {
    cartCount.textContent = `Cart: ${cart.length} items`;
}

bookList.addEventListener("click", function (event) {
    if (event.target.tagName === "BUTTON") {
        const card = event.target.closest(".book-card");
        const title = card.querySelector("h3").textContent;
        const selectedBook = books.find(book => book.title === title);

        if (selectedBook) {
            cart.push(selectedBook);
            updateCart();
            alert(title + " added to cart!");
        }
    }
});

loadBooks();
