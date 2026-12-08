const notes = [
  {
    id: 1,
    course: "BCSE302L",
    title: "B+ Tree & Indexing Summary",
    author: "Atishay",
    rating: 5,
  },
  {
    id: 2,
    course: "BCSE303L",
    title: "CPU Scheduling & Deadlocks",
    author: "Rohan",
    rating: 4,
  },
];

function listNotes(courseFilter) {
  if (!courseFilter) return [...notes];
  const code = courseFilter.trim().toUpperCase();
  return notes.filter((n) => n.course.toUpperCase() === code);
}

function addNote({ course, title, author, rating = 5 }) {
  if (!course || !title || !author) {
    throw new Error("course, title, and author are required");
  }
  const cleanRating = Math.min(5, Math.max(1, Number(rating) || 5));
  const entry = {
    id: notes.length + 1,
    course: course.trim().toUpperCase(),
    title: title.trim(),
    author: author.trim(),
    rating: cleanRating,
  };
  notes.unshift(entry);
  return entry;
}

module.exports = { listNotes, addNote };
