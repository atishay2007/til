import React, { useEffect, useState } from "react";
import { Habit, HabitItem } from "./HabitItem";

const STORAGE_KEY = "react_habits_v1";

const DEFAULT_HABITS: Habit[] = [
  { id: 1, name: "LeetCode daily", streak: 5, doneToday: false },
  { id: 2, name: "Web roadmap stage", streak: 8, doneToday: false },
];

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_HABITS;
    } catch {
      return DEFAULT_HABITS;
    }
  });
  const [newName, setNewName] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    setHabits((prev) => [
      ...prev,
      { id: Date.now(), name: trimmed, streak: 0, doneToday: false },
    ]);
    setNewName("");
  }

  function toggleHabit(id: number) {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              doneToday: !h.doneToday,
              streak: h.doneToday ? Math.max(0, h.streak - 1) : h.streak + 1,
            }
          : h
      )
    );
  }

  function removeHabit(id: number) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  const completed = habits.filter((h) => h.doneToday).length;

  return (
    <main>
      <h1>Habit Tracker</h1>
      <p>
        {completed}/{habits.length} completed today
      </p>
      <form onSubmit={handleAdd}>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New habit..."
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            onToggle={toggleHabit}
            onRemove={removeHabit}
          />
        ))}
      </ul>
    </main>
  );
}
