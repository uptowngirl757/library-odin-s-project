const myLib = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error(`You missed a keyword: New`);
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();

    this.read = read;
}
Book.prototype.toggleRead = function () {
    this.read = !this.read;
};
function addBookToLib(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLib.push(book);
    return book;
}

function removeBook(id) {
    const index = myLib.findIndex((book) => book.id === id);
    if (index !== -1) myLib.splice(index, 1);
}
const dialog = document.getElementById("bookDialog");
const form = document.getElementById("bookForm");
document
    .getElementById("newBookBtn")
    .addEventListener("click", () => dialog.showModal());
function displayBooks() {
    const libDiv = document.getElementById("lib");
    libDiv.innerHTML = "";

    for (const book of myLib) {
        const bookDiv = document.createElement("div");
        bookDiv.classList.add("book");
        bookDiv.dataset.id = book.id;

        bookDiv.innerHTML = `
          <div class="book-title">${book.title}</div>
          <div class="book-author">${book.author}</div>
          <div class="book-pages">${book.pages} pages</div>
          <div class="book-read">${book.read ? "Read" : "Not Read"}</div>
          <button class="remove-btn">Remove</button>
          <button class="toggle-btn">Toggle Read</button>
        `;

        bookDiv.querySelector(".remove-btn").addEventListener("click", () => {
            removeBook(book.id);
            displayBooks();
        });
        bookDiv.querySelector(".toggle-btn").addEventListener("click", () => {
            book.toggleRead();
            displayBooks();
        });
        libDiv.appendChild(bookDiv);
    }
}
document.getElementById("newBookBtn").addEventListener("click", () => {
    dialog.showModal();
});
document.getElementById("cancelBtn").addEventListener("click", () => {
    dialog.close();
});
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").value === "true";

    addBookToLib(title, author, pages, read);
    displayBooks();
    dialog.close();
    form.reset();
});
addBookToLib("The Broken People's Playlist", "Chimeka Garricks", 250, true);
addBookToLib("Half of a Yellow Sun", "Chimamanda Adichie", 790, false);

displayBooks();
