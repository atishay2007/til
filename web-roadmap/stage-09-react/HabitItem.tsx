import React from "react";

export interface Habit {
  id: number;
  name: string;
  streak: number;
  doneToday: boolean;
}

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

export function HabitItem({ habit, onToggle, onRemove }: HabitItemProps) {
  return (
    <li className="habit-row">
      <label>
        <input
          type="checkbox"
          checked={habit.doneToday}
          onChange={() => onToggle(habit.id)}
        />
        <span>{habit.name}</span>
      </label>
      <span className="streak">{habit.streak}d streak</span>
      <button type="button" onClick={() => onRemove(habit.id)}>
        Remove
      </button>
    </li>
  );
}
