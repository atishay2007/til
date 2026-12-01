import React from "react";

interface NoteEntry {
  slug: string;
  course: string;
  title: string;
}

const SAMPLE_NOTES: NoteEntry[] = [
  { slug: "os-scheduling", course: "Operating Systems", title: "CPU Scheduling Cheatsheet" },
  { slug: "dbms-normalization", course: "DBMS", title: "1NF to BCNF Quick Guide" },
];

export default function NotesPage() {
  return (
    <section>
      <h1>Shared Notes</h1>
      <ul>
        {SAMPLE_NOTES.map((note) => (
          <li key={note.slug}>
            <strong>{note.course}</strong>: {note.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
