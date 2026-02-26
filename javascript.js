const bookContainer = document.querySelector(".book-container")

const BOOKS = [
    new Book("Moby Dick", "Herman Melville", 585),
    new Book("The Lord of the Flies", "William Golding", 224),
    new Book("The Catch in the Rye", "J.D. Salinger", 277),
    new Book("The Great Gatsby", "F.Scott Fitzgerald", 180),
    new Book("To Kill a Mockingbird", "Harper Lee", 281),
    new Book("Pride and Prejudice", "Jane Austen", 328),
]
const myLibrary = BOOKS;
displayLibrary();

bookContainer.addEventListener("click", (e) => {
    const target = e.target;
    const card = target.closest(`.card`);
    if(!card) return;

    const cardID = card.getAttribute("data-id");
    const book = myLibrary.find(book => book.id === cardID);

    if(target.classList.contains("read_btn")) {
        book.toggleReadStatus();
        target.textContent = book.read ? "read" : "unread";
        target.classList.toggle("read");
    }

    else if(target.classList.contains("remove_btn")) {
        myLibrary.splice(myLibrary.indexOf(book), 1);
        displayLibrary();
    }
})

function Book(name, author, pages) {
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
    this.read = false;
}

Book.prototype.toggleReadStatus = function () {
    this.read = !this.read;
}

function addBookToLibrary(name, author, pages) {
    const book = new Book(name, author, pages);
    myLibrary.push(book);
}



function displayLibrary() {
    clearLibrary();
    for (let book of myLibrary) {
        let card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("data-id", book.id);

        card.innerHTML = `
            <div class="book-info">
                <h3 class="name">${book.name}</h3>
                <p class="author">${book.author}</p>
                <div class="pages">${book.pages}</div>
            </div>
            
            <div class="buttons">
                <button class="btn read_btn ${book.read ? "read" : "" }"> ${book.read ? "read" : "unread"}</button>
                <button class="btn remove_btn">Remove</button>
            </div>`;
        bookContainer.appendChild(card);
    }
}

function clearLibrary() {
    bookContainer.innerHTML = "";
}

const addButton = document.querySelector(".add-button");
const form = document.querySelector(".book-form");

addButton.addEventListener("click", () => {
    form.classList.toggle("visible");
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("#name").value; 
    const author = document.querySelector("#author").value; 
    const pages = document.querySelector("#pages").value; 
    form.reset();

    addBookToLibrary(name, author, pages);

    displayLibrary();
    form.classList.toggle("visible");
});
