const library = [];
const libraryContainer = document.getElementById("library");

function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

function renderLibrary() {
  libraryContainer.innerHTML = "";
  library.forEach((book, index) => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.innerHTML = `
          <h3>"${book.title}"</h3>
          <p>${book.author}</p>
          <p>${book.pages} pages</p>
          <button class="btn-read ${book.isRead ? "read" : "not-read"}">
            ${book.isRead ? "Read" : "Not read"}
          </button>
          <button class="btn-remove">Remove</button>
        `;
    card.querySelector(".btn-read").addEventListener("click", () => {
      book.isRead = !book.isRead;
      renderLibrary();
    });
    card.querySelector(".btn-remove").addEventListener("click", () => {
      library.splice(index, 1);
      renderLibrary();
    });
    libraryContainer.appendChild(card);
  });
}

// Modal handling
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const submitBook = document.getElementById("submitBook");

openModal.onclick = () => (modal.style.display = "flex");
closeModal.onclick = () => (modal.style.display = "none");

// Add Book
submitBook.onclick = () => {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;

  if (title && author && pages) {
    const newBook = new Book(title, author, pages, isRead);
    library.push(newBook);
    renderLibrary();
    modal.style.display = "none";
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("pages").value = "";
    document.getElementById("isRead").checked = false;
  }
};

// Example books
library.push(new Book("Book 1", "test", 22, true));
library.push(new Book("My Book", "name2", 44, false));
renderLibrary();
