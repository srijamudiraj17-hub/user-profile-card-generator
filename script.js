const API_URL = "http://127.0.0.1:5000/notes";

async function fetchNotes() {
    const response = await fetch(API_URL);
    const notes = await response.json();
    const notesList = document.getElementById("notesList");
    notesList.innerHTML = "";
    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";
        div.innerText = note.content;
        notesList.appendChild(div);
    });
}

async function saveNote() {
    const content = document.getElementById("noteInput").value;
    await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ content })
    });
    document.getElementById("noteInput").value = "";
    fetchNotes();
}

fetchNotes();