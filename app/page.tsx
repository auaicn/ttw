"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Calendar from "@/components/Calendar";
import WorkoutInput from "@/components/WorkoutInput";
import WorkoutCard from "@/components/WorkoutCard";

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

  const handleMonthChange = (date: Date) => {
    setSelectedDate(date);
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

      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <Calendar
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              onMonthChange={handleMonthChange}
              workoutDates={workoutDates}
              workouts={workouts}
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
                    <WorkoutCard
                      key={workout.id}
                      exercise={workout.exercise}
                      time={formatTime(workout.date)}
                      sets={workout.sets}
                      onDelete={() => deleteWorkout(workout.id)}
                    />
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
