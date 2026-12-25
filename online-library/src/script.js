import createNewBookForm from "./form.js";

console.log("--- Script Connected ---");
const myLibrary = [];
const displayBooksElement = document.getElementById("display-books-container");
const addNewBookElement = document.getElementById("add-new-button-element");

// Book Constructor
function Book(id, title, author, description, pages) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.description = description;
  this.pages = pages;

  return { id, title, author, description, pages };
}

// Add a new book
function addBookToLibrary(title, author, description, pages) {
  const ID = crypto.randomUUID();
  const newBook = new Book(ID, title, author, description, pages);

  myLibrary.push(newBook);
  return newBook;
}

addNewBookElement.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("clicked");
  createNewBookForm((book_details) => {
    addBookToLibrary(
      book_details.title,
      book_details.author,
      book_details.description,
      book_details.pages,
    );
    displayBooks();
  });
});

// Display all the available books
function displayBooks() {
  displayBooksElement.replaceChildren();

  if (myLibrary.length === 0) {
    const placeholder_element = document.createElement("p");
    placeholder_element.classList.add("placeholder-element");
    placeholder_element.textContent = "Add books to display.";
    displayBooksElement.appendChild(placeholder_element);
    return;
  }

  myLibrary.forEach((book) => {
    const { title, description, author, pages } = book;

    const book_card_element = document.createElement("div");
    book_card_element.classList.add("book-card-element");

    const book_title_element = document.createElement("h2");
    book_title_element.classList.add("book-title-element");
    book_title_element.textContent = title;

    const book_description_element = document.createElement("p");
    book_description_element.classList.add("book-description-element");
    book_description_element.textContent = description;

    const book_author_element = document.createElement("p");
    book_author_element.classList.add("book-author-element");
    book_author_element.textContent = author;

    const book_pages_element = document.createElement("span");
    book_pages_element.classList.add("book-pages-element");
    book_pages_element.textContent = `Pages: ${pages}`;

    book_card_element.append(
      book_title_element,
      book_author_element,
      book_description_element,
      book_pages_element,
    );
    displayBooksElement.appendChild(book_card_element);
  });
}

console.table(myLibrary);

displayBooks();
