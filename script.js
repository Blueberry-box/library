const myLibrary = [];

function MakeBook(title, author, pageCount, isRead) {
    this.title = title;
    this.author = author;
    this.pageCount = pageCount;
    this.isRead = isRead;
    this.id = self.crypto.randomUUID();
}

function addBookToLibrary(title, author, pageCount, isRead) {
    myLibrary.push(new MakeBook(title, author, pageCount, isRead));
}

addBookToLibrary("title1", "author1", 200, true);
addBookToLibrary("lill2", "peenar9", 200, true);
addBookToLibrary("lill3", "peenar9", 200, true);
addBookToLibrary("lill4", "peenar9", 200, true);
addBookToLibrary("lill5", "peenar9", 200, true);
addBookToLibrary("lill6", "peenar9", 200, true);
addBookToLibrary("lill7", "peenar9", 200, true);
addBookToLibrary("lill8", "peenar9", 200, true);
addBookToLibrary("lill9", "peenar9", 200, true);
addBookToLibrary("lill10", "peenar9", 200, true);
console.log(myLibrary);



function displayBooks() {
    for (let i = 0; i < myLibrary.length; i++) {
        let book = myLibrary[i];


        let card = document.createElement("div");
        card.classList.add("entry");

        const title = card.appendChild(document.createElement("h3"));
        title.classList.add("title");

        const author = card.appendChild(document.createElement("h4"));
        author.classList.add("author");

        const pageCount = card.appendChild(document.createElement("p"));
        pageCount.classList.add("pageCount");

        const isRead = card.appendChild(document.createElement("p"));
        isRead.classList.add("isRead");

        const id = card.appendChild(document.createElement("p"));
        id.classList.add("id");

        author.textContent = `By ${book.author}`;
        title.textContent = book.title;
        pageCount.textContent = `Pages: ${book.pageCount}`;
        isRead.textContent = ` Has been read? ${book.isRead? "Yes" : "No"}`;
        id.textContent = `UUID: ${book.id}`;

        let main = document.querySelector("main");
        main.appendChild(card);
    }
}

displayBooks();

// let's say we go with CARD, add BUTTON for removing CARD.
// add a button to update CARD's READ status.