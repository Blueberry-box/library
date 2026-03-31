const myLibrary = [];

class MakeBook {
    id = self.crypto.randomUUID();
    dateAdded = new Date();

    constructor (title, author, pageCount, isRead) {
        this.title = title;
        this.author = author;
        this.pageCount = pageCount;
        this.isRead = isRead;
    }

    toggle() {
        this.isRead = !this.isRead;
    }
}

function addBookToLibrary(title, author, pageCount, isRead) {
    myLibrary.push(new MakeBook(title, author, pageCount, isRead));
}

addBookToLibrary("title1", "author1", 200, true);
addBookToLibrary("lill2", "peenar9", 200, false);
addBookToLibrary("lill3", "peenar9", 200, true);
// addBookToLibrary("lill4", "peenar9", 200, false);
// addBookToLibrary("lill5", "peenar9", 200, true);
// addBookToLibrary("lill6", "peenar9", 200, false);
// addBookToLibrary("lill7", "peenar9", 200, true);
// addBookToLibrary("lill8", "peenar9", 200, false);
// addBookToLibrary("lill9", "peenar9", 200, true);
// addBookToLibrary("lill10", "peenar9", 200, false);
console.log(myLibrary);



function displayBooks() {
    const main = document.querySelector("main");
    main.innerHTML = "";
    for (let i = 0; i < myLibrary.length; i++) {

        let book = myLibrary[i];
        console.log(book);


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


        const toggle = card.appendChild(document.createElement("button"));
        toggle.innerText = "toggle";
        toggle.classList.add("toggle");
        toggle.setAttribute("data-toggle", book.id);


        const dateAdded = card.appendChild(document.createElement("p"));
        dateAdded.classList.add("dateAdded");


        const id = card.appendChild(document.createElement("p"));
        id.classList.add("id");

        const removeCard = card.appendChild(document.createElement("button"));
        removeCard.innerText = "×";
        removeCard.classList.add("removeCard");
        removeCard.setAttribute("data-id", book.id);



        author.textContent = `By ${book.author}`;
        title.textContent = book.title;
        pageCount.textContent = `Pages: ${book.pageCount}`;
        isRead.textContent = `Has been read? ${book.isRead === true? "Yes" : "No"}`;
        dateAdded.textContent = `Date added: ${book.dateAdded.toLocaleString()}`;
        id.textContent = `UUID: ${book.id}`;

        let main = document.querySelector("main");
        main.appendChild(card);
    }

    let removeButtons = document.querySelectorAll(".removeCard");
    removeButtons.forEach((item) => {
        item.addEventListener("click", (e) => {
            let id = item.getAttribute("data-id");
            console.log(`id test ${id}`);
            for (let i = 0; i < myLibrary.length; i++) {
                if (id === myLibrary[i].id) {
                    myLibrary.splice(i, 1);
                }
            }
            displayBooks();
        })
    });

    // let isReadTexts = document.querySelectorAll(".isRead");
    // isReadTexts.forEach((item) => {
    //     item.addEventListener("click", (e) => {
    //         console.log(e.target);
    //     })
    // })

    let toggles = document.querySelectorAll(".toggle");
    toggles.forEach((item) => {
        item.addEventListener("click", (e) => {
            let id = item.getAttribute("data-toggle");

            for (let i = 0; i < myLibrary.length; i++) {
                if (id === myLibrary[i].id) {
                    myLibrary[i].toggle();
                }
            }
            displayBooks();

            // console.log(e.target);
            // item.toggle();
            // displayBooks();
        })
    })





}

displayBooks();

const submit = document.querySelector(".submit");

submit.addEventListener("click", (e) => {
    e.preventDefault();
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let pageCount = document.getElementById("pageCount").value;

    let radios = document.getElementsByName("isRead");
    let isRead = "";

    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            isRead = radios[i].value;
        }
    }

    addBookToLibrary(title, author, pageCount, isRead === "yes");
    displayBooks();

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("pageCount").value = "";
    radios.forEach(radio => radio.checked = false);
});




// let's say we go with CARD, add BUTTON for removing CARD.
// add a button to update CARD's READ status.