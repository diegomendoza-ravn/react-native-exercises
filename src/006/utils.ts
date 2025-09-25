type Note = {
  id: number;
  content: string;
};

let notes: Note[] = [];

let nextId = 1;

export async function getNotes() {
  return new Promise<Note[]>(resolve => {
    setTimeout(() => {
      resolve([...notes]);
    }, 500);
  });
}

export async function createNote(data: Pick<Note, 'content'>) {
  return new Promise(resolve => {
    setTimeout(() => {
      const note = { id: nextId, ...data };
      notes.push(note);
      nextId = nextId + 1;
      resolve(note);
    }, 500);
  });
}

export async function deleteNote(id: Note['id']) {
  return new Promise(resolve => {
    setTimeout(() => {
      notes = notes.filter(note => note.id !== id);
      resolve(id);
    }, 500);
  });
}
