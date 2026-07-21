const books = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        finished: false
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        finished: true
    },
    {
        id: 3,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        finished: false
    },
    {
        id: 4,
        title: "The Alchemist",
        author: "Paulo Coelho",
        finished: true
    },
    {
        id: 5,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        finished: false
    },
    {
        id: 6,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        finished: true
    }
];

const bookList = document.getElementById("bookList");
const summary = document.getElementById("summary");
const emptyMessage = document.getElementById("emptyMessage");

const form = document.getElementById("bookForm");
const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");

function renderBooks() {

    bookList.innerHTML = "";

    for (const book of books) {

        const li = document.createElement("li");

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = `✍ ${book.author}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = book.finished;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑 Delete";

        if (book.finished) {
            li.classList.add("finished");
        }

        checkbox.addEventListener("change", () => {

            book.finished = checkbox.checked;

            li.classList.toggle("finished", book.finished);

            updateSummary();

        });

        deleteBtn.addEventListener("click", () => {

            if (confirm(`Delete "${book.title}"?`)) {

                const index = books.findIndex(item => item.id === book.id);

                books.splice(index, 1);

                renderBooks();

            }

        });

        li.append(title);
        li.append(author);
        li.append(checkbox);
        li.append(deleteBtn);

        bookList.append(li);

    }

    updateSummary();
    checkEmpty();

}

function updateSummary() {

    const total = books.length;

    const finished = books.filter(book => book.finished).length;

    const toRead = total - finished;

    summary.textContent =
        `📚 Total: ${total} | ✅ Finished: ${finished} | 📖 To Read: ${toRead}`;

}

function checkEmpty() {

    emptyMessage.style.display =
        books.length === 0 ? "block" : "none";

}

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) return;

    books.push({

        id: Date.now(),

        title,

        author,

        finished: false

    });

    form.reset();

    renderBooks();

});

renderBooks();