"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Calendar from "@/components/Calendar";
import WorkoutInput from "@/components/WorkoutInput";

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
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);
  const [showInput, setShowInput] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("workouts");
    if (saved) {
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setShowInput(true);
  };

  const handleWorkoutSubmit = (exercise: string, reps: number[]) => {
    const newWorkout: WorkoutEntry = {
      id: Date.now().toString(),
      date: selectedDate.toISOString(),
      exercise,
      sets: reps.map((r) => ({ reps: r })),
    };

    const updated = [newWorkout, ...workouts];
    setWorkouts(updated);
    localStorage.setItem("workouts", JSON.stringify(updated));
    setShowInput(false);
  };

  const deleteWorkout = (id: string) => {
    const updated = workouts.filter((w) => w.id !== id);
    setWorkouts(updated);
    localStorage.setItem("workouts", JSON.stringify(updated));
  };

  const getWorkoutsForDate = (date: Date) => {
    const dateString = date.toLocaleDateString("ko-KR");
    return workouts.filter((w) => {
      const workoutDate = new Date(w.date).toLocaleDateString("ko-KR");
      return workoutDate === dateString;
    });
  };

  const workoutDates = new Set(
    workouts.map((w) => new Date(w.date).toLocaleDateString("ko-KR"))
  );

  const selectedDayWorkouts = getWorkoutsForDate(selectedDate);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <Calendar
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              workoutDates={workoutDates}
            />
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">
                  {selectedDate.toLocaleDateString("ko-KR", {
                    month: "long",
                    day: "numeric",
                  })}
                </h2>
                <button
                  onClick={() => setShowInput(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  + 운동 추가
                </button>
              </div>

              {selectedDayWorkouts.length > 0 ? (
                <div className="space-y-3">
                  {selectedDayWorkouts.map((workout) => (
                    <div
                      key={workout.id}
                      className="p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-medium text-gray-900">
                              {workout.exercise}
                            </span>
                            <span className="text-xs text-gray-500">
                              {formatTime(workout.date)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {workout.sets.map((set, idx) => (
                              <span
                                key={idx}
                                className="inline-block px-2 py-1 text-sm bg-blue-100 text-blue-800 rounded"
                              >
                                {set.reps}회
                              </span>
                            ))}
                            <span className="text-sm text-gray-500 self-center">
                              총 {workout.sets.reduce((sum, set) => sum + set.reps, 0)}회
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteWorkout(workout.id)}
                          className="ml-2 text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  이 날짜에는 운동 기록이 없습니다.
                  <br />
                  <button
                    onClick={() => setShowInput(true)}
                    className="mt-2 text-blue-600 hover:text-blue-800 font-medium"
                  >
                    운동 추가하기
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {showInput && (
        <WorkoutInput
          selectedDate={selectedDate}
          onSubmit={handleWorkoutSubmit}
          onClose={() => setShowInput(false)}
        />
      )}
    </div>
  );
}
