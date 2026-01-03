"use client";

interface WorkoutEntry {
  id: string;
  date: string;
  exercise: string;
  sets: { reps: number }[];
}

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  onMonthChange: (date: Date) => void;
  workoutDates: Set<string>;
  workouts: WorkoutEntry[];
}

export default function Calendar({ selectedDate, onDateSelect, onMonthChange, workoutDates, workouts }: CalendarProps) {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDay = firstDay.getDay();

  const prevMonth = () => {
    onMonthChange(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    onMonthChange(new Date(year, month + 1, 1));
  };

  const days = [];
  for (let i = 0; i < startDay; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateString = date.toLocaleDateString("ko-KR");
    const isSelected = date.toDateString() === selectedDate.toDateString();
    const hasWorkout = workoutDates.has(dateString);
    const isToday = date.toDateString() === new Date().toDateString();

    const dayWorkouts = workouts.filter((w) => {
      const workoutDate = new Date(w.date).toLocaleDateString("ko-KR");
      return workoutDate === dateString;
    });

    const uniqueExercises = Array.from(new Set(dayWorkouts.map((w) => w.exercise)));

    days.push(
      <button
        key={day}
        onClick={() => onDateSelect(date)}
        className={`
          rounded-lg p-2 transition-colors text-left min-h-[80px] flex flex-col
          ${isSelected ? "bg-blue-600 text-white" : "hover:bg-gray-100"}
          ${isToday && !isSelected ? "border-2 border-blue-600" : "border border-gray-200"}
        `}
      >
        <span className={`text-sm font-semibold mb-1 ${isSelected ? "text-white" : ""}`}>
          {day}
        </span>
        <div className="flex-1 overflow-hidden">
          {uniqueExercises.slice(0, 3).map((exercise, idx) => (
            <div
              key={idx}
              className={`text-xs truncate ${isSelected ? "text-blue-100" : "text-gray-600"}`}
            >
              {exercise}
            </div>
          ))}
          {uniqueExercises.length > 3 && (
            <div className={`text-xs ${isSelected ? "text-blue-100" : "text-gray-500"}`}>
              +{uniqueExercises.length - 3}
            </div>
          )}
        </div>
      </button>
    );
  }

  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="p-3 hover:bg-gray-100 rounded-lg transition-colors text-xl"
        >
          ←
        </button>
        <h2 className="text-xl font-bold">
          {year}년 {monthNames[month]}
        </h2>
        <button
          onClick={nextMonth}
          className="p-3 hover:bg-gray-100 rounded-lg transition-colors text-xl"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-3">
        {["일", "월", "화", "수", "목", "금", "토"].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days}
      </div>
    </div>
  );
}
