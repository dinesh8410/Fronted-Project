const app = document.getElementById('app');
const btnE1 = document.getElementById('addNoteButton');

getNote().forEach((note) => {
    const noteE1 = createNoteElement(note.id, note.content)
    app.insertBefore(noteE1,btnE1)
})

function createNoteElement(id,content) {
    const textAreaE1 = document.createElement('textarea');
    textAreaE1.classList.add('note');
    textAreaE1.placeholder = "Type your note here...";
    textAreaE1.cols = "30";
    textAreaE1.rows = "10";
    textAreaE1.spellcheck = false;
    textAreaE1.value = content;
    
    textAreaE1.addEventListener('dblclick', () => {
        const warning = confirm('Are you sure you want to delete this note?');
        if (warning) {
            deleteNote(id,textAreaE1)
        }
    })

    textAreaE1.addEventListener('input', () => {
        updateNote(id,textAreaE1.value)
    })

    return textAreaE1;
}

function deleteNote(id ,textAreaE1) {
    const notes = getNote().filter((notes) => notes.id != id)
    saveNote(notes)
    app.removeChild(textAreaE1)
}

function updateNote(id,content) {
    const notes = getNote()
    const target = notes.filter((notes) => notes.id == id)[0];
    target.content = content;
    saveNote(notes);
}

function addNewNote() {
    const notes = getNote();
    const noteobj = {
        id: Math.floor(Math.random() * 10000),
        content: '',
    };
    const noteE1 = createNoteElement(noteobj.id, noteobj.content);
    app.insertBefore(noteE1, btnE1);

    notes.push(noteobj);
    saveNote(notes);
}

function saveNote(notes) {
    localStorage.setItem('note-app', JSON.stringify(notes))
}

function getNote() {
    return JSON.parse(localStorage.getItem('note-app') || '[]');
}


btnE1.addEventListener('click',addNewNote);