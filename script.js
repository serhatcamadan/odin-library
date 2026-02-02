const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function removeBookFromLibrary(bookId) {
    const index = myLibrary.findIndex((book) => book.id === bookId);
    if (index !== -1) {
        myLibrary.splice(index, 1);
    }
}

function renderBooks() {
    const listEl = document.getElementById("books-list");
    listEl.innerHTML = "";

    if (myLibrary.length === 0) {
        listEl.innerHTML = '<p class="empty-state">No books yet. Click New Book to add one!</p>';
        return;
    }

    for (const book of myLibrary) {
        const card = document.createElement("div");
        card.className = "book-card";
        card.dataset.bookId = book.id;

        card.innerHTML = `
            <div class="book-info">
                <div class="title">${escapeHtml(book.title)}</div>
                <div class="author">${escapeHtml(book.author)}</div>
                <div class="pages">${escapeHtml(String(book.pages))} pages</div>
                <span class="book-status ${book.read ? "read" : "unread"}">${book.read ? "Read" : "Unread"}</span>
            </div>
            <div class="book-actions">
                <button type="button" class="btn btn-toggle btn-toggle-read" data-book-id="${escapeHtml(book.id)}">${book.read ? "Mark unread" : "Mark read"}</button>
                <button type="button" class="btn btn-danger btn-remove" data-book-id="${escapeHtml(book.id)}">Remove</button>
            </div>
        `;

        listEl.appendChild(card);
    }
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// New Book dialog and form
const newBookBtn = document.getElementById("new-book-btn");
const newBookDialog = document.getElementById("new-book-dialog");
const addBookForm = document.getElementById("add-book-form");
const cancelBookBtn = document.getElementById("cancel-book-btn");

newBookBtn.addEventListener("click", () => {
    newBookDialog.showModal();
});

cancelBookBtn.addEventListener("click", () => {
    newBookDialog.close();
});

addBookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("book-title").value.trim();
    const author = document.getElementById("book-author").value.trim();
    const pages = Number(document.getElementById("book-pages").value);
    const read = document.getElementById("book-read").checked;

    addBookToLibrary(title, author, pages, read);
    renderBooks();
    newBookDialog.close();
    addBookForm.reset();
});

// Close dialog when clicking the backdrop (outside the dialog)
newBookDialog.addEventListener("click", (event) => {
    if (event.target === newBookDialog) {
        newBookDialog.close();
    }
});

// Book actions: toggle read & remove (event delegation on the list)
document.getElementById("books-list").addEventListener("click", (event) => {
    const toggleBtn = event.target.closest(".btn-toggle-read");
    const removeBtn = event.target.closest(".btn-remove");

    const bookId = (toggleBtn || removeBtn)?.dataset.bookId;
    if (!bookId) return;

    if (toggleBtn) {
        const book = myLibrary.find((b) => b.id === bookId);
        if (book) {
            book.toggleRead();
            renderBooks();
        }
    } else if (removeBtn) {
        removeBookFromLibrary(bookId);
        renderBooks();
    }
});

// Sample books so we can see the display
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("Crime and Punishment", "Fyodor Dostoyevsky", 671, false);

renderBooks();
