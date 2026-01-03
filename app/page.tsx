"use client";

import { useState, useEffect } from "react";

interface WorkoutSet {
  reps: number;
}

interface WorkoutEntry {
  id: string;
  date: string;
  exercise: string;
  sets: WorkoutSet[];
}

export default function Home() {
  const [input, setInput] = useState("");
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("workouts");
    if (saved) {
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  const parseInput = (text: string) => {
    const parts = text.split(/\s+/);
    const repsPattern = /^(\d+)회$/;

    const sets: WorkoutSet[] = [];
    let exercise = "";

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const match = part.match(repsPattern);

      if (match) {
        sets.push({ reps: parseInt(match[1]) });
      } else if (!exercise) {
        exercise = parts.slice(0, i + 1).join(" ");
      }
    }

    return { exercise, sets };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    const { exercise, sets } = parseInput(input);

    if (!exercise || sets.length === 0) {
      alert("올바른 형식으로 입력해주세요. 예: 힌두 푸시업 12회 10회");
      return;
    }

    const newWorkout: WorkoutEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      exercise,
      sets,
    };

    const updated = [newWorkout, ...workouts];
    setWorkouts(updated);
    localStorage.setItem("workouts", JSON.stringify(updated));
    setInput("");
  };

  const deleteWorkout = (id: string) => {
    const updated = workouts.filter(w => w.id !== id);
    setWorkouts(updated);
    localStorage.setItem("workouts", JSON.stringify(updated));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("ko-KR", {
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const groupByDate = (workouts: WorkoutEntry[]) => {
    const groups: { [key: string]: WorkoutEntry[] } = {};

    workouts.forEach(workout => {
      const date = new Date(workout.date).toLocaleDateString("ko-KR");
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(workout);
    });

    return groups;
  };

  const groupedWorkouts = groupByDate(workouts);

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">운동 기록</h1>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="예: 힌두 푸시업 12회 10회 8회"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            추가
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          운동 이름과 회수를 입력하세요. 예: 힌두 푸시업 12회 10회
        </p>
      </form>

      <div className="space-y-6">
        {Object.entries(groupedWorkouts).map(([date, dayWorkouts]) => (
          <div key={date} className="bg-white rounded-lg shadow-sm p-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-2">
              {date}
            </h2>
            <div className="space-y-3">
              {dayWorkouts.map((workout) => (
                <div
                  key={workout.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-gray-900">
                        {workout.exercise}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(workout.date).split(" ").slice(-2).join(" ")}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-1">
                      {workout.sets.map((set, idx) => (
                        <span
                          key={idx}
                          className="inline-block px-2 py-1 text-sm bg-blue-100 text-blue-800 rounded"
                        >
                          {set.reps}회
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteWorkout(workout.id)}
                    className="ml-4 text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    삭제
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {workouts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            아직 운동 기록이 없습니다. 위에서 운동을 기록해보세요!
          </div>
        )}
      </div>
    </div>
  );
}
