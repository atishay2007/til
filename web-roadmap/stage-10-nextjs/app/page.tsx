import React from "react";

const QUICK_LINKS = [
  { title: "Attendance Calculator", href: "/notes", note: "Track 75% buffer per course" },
  { title: "Course Notes", href: "/notes", note: "Shared WinSem 2026 summaries" },
];

export default function HomePage() {
  return (
    <section>
      <h1>VIT Survival Hub</h1>
      <p>Next.js App Router starter for campus utilities and shared notes.</p>
      <ul>
        {QUICK_LINKS.map((item) => (
          <li key={item.title}>
            <a href={item.href}>{item.title}</a>: {item.note}
          </li>
        ))}
      </ul>
    </section>
  );
}
