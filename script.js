let myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages =pages;
    this.read = read;
}

Book.prototype.toggleRead = function() {
    this.read = this.read === 'Read' ? 'Not Read' : 'Read';
}

function addBookToLibrary(book) {
    myLibrary.push(book);
}

function displayToPage(library) {
    const bookContainer = document.querySelector('#container')
    bookContainer.innerHTML = '';
    // const bookCard = document.querySelector('.book-card');
    // bookCard.classList.add('book-card');
    // bookCard.innerHTML = '';

    for (let book of library) {
        // Create new card for each book
        const card = document.createElement('div');
        card.classList.add('book-card');
        card.id = `card-${book.id}`;

        // Create a div to contain title and author
        const titleAuthor = document.createElement('div');
        titleAuthor.classList.add('title-author')

        // Add title to card
        const title = document.createElement('h2');
        title.textContent = book.title;
        titleAuthor.appendChild(title);
        title.classList.add('title');
        
        // Add author to card
        const author = document.createElement('p');
        author.textContent = book.author;
        titleAuthor.appendChild(author);
        author.classList.add('author');
        card.appendChild(titleAuthor);

        // Create a div to contain pages and read
        const pagesRead = document.createElement('div');
        pagesRead.classList.add('pages-read')

        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = "Toggle Read";
        toggleBtn.classList.add('remove-btn');
        toggleBtn.addEventListener('click', () => {
            book.toggleRead();
            displayToPage(myLibrary);
        });
        card.appendChild(toggleBtn);

        // Add pages to card
        const pages = document.createElement('p');
        pages.textContent = `${book.pages} pages`;
        pagesRead.appendChild(pages);
        pages.classList.add('pages');
        
        // Add author to card
        const hasRead = document.createElement('p');
        hasRead.textContent = book.read;
        pagesRead.appendChild(hasRead);
        hasRead.classList.add('has-read');
        card.appendChild(pagesRead);

        // Add remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove Book";
        removeBtn.classList.add('remove-btn');
        removeBtn.addEventListener('click', () => removeBook(book.id));
        card.appendChild(removeBtn);

        // Add ID to card
        const id = document.createElement('p');
        id.textContent = book.id;
        card.appendChild(id);
        id.classList.add('id');

        bookContainer.appendChild(card);
    }
}

function removeBook(bookId) {
    myLibrary = myLibrary.filter(book => book.id !== bookId);
    displayToPage(myLibrary);
}

let harryPotter = new Book('Harry Potter', 'J K Rowling', 310, 'Read');
let lordOfTheRings = new Book('Lord of the Rings', 'JRR Tolkien', 1178, 'Read');
let matilda = new Book('Matilda', 'Roald Dahl', 240, 'Not Read');
let charlie = new Book('Charlie and the Chocolate Factory', 'Roald Dahl', 155, 'Read');
let pride = new Book('Pride and Prejudice', 'Jane Austen', 400, 'Not Read');
let nineteen = new Book('1984', 'George Orwell', 368, 'Reading');

addBookToLibrary(harryPotter);
addBookToLibrary(lordOfTheRings);
addBookToLibrary(matilda);
addBookToLibrary(charlie);
addBookToLibrary(pride);
addBookToLibrary(nineteen);

displayToPage(myLibrary);


// Modal functions
const modal = document.getElementById('modal');
const openBtn = document.getElementById('new-book-btn');
const closeBtn = document.querySelector('.close');
const form = document.getElementById('book-form');

openBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Close on overlay click
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// Form submit
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = parseInt(document.getElementById('pages').value);
    const readStatus= document.querySelector('input[name="read-check"]:checked')?.value || "Not Read";

    const newBook = new Book(title, author, pages, readStatus);
    addBookToLibrary(newBook);
    displayToPage(myLibrary);

    modal.classList.add('hidden');
    form.reset();
})