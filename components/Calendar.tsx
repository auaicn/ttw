"use client";

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  workoutDates: Set<string>;
}

export default function Calendar({ selectedDate, onDateSelect, workoutDates }: CalendarProps) {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDay = firstDay.getDay();

  const prevMonth = () => {
    onDateSelect(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    onDateSelect(new Date(year, month + 1, 1));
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

    days.push(
      <button
        key={day}
        onClick={() => onDateSelect(date)}
        className={`
          aspect-square rounded-lg flex items-center justify-center relative transition-colors
          ${isSelected ? "bg-blue-600 text-white font-bold" : "hover:bg-gray-100"}
          ${isToday && !isSelected ? "border-2 border-blue-600" : ""}
        `}
      >
        <span className="text-sm">{day}</span>
        {hasWorkout && !isSelected && (
          <div className="absolute bottom-1 w-1 h-1 bg-blue-600 rounded-full" />
        )}
        {hasWorkout && isSelected && (
          <div className="absolute bottom-1 w-1 h-1 bg-white rounded-full" />
        )}
      </button>
    );
  }

  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h2 className="text-lg font-semibold">
          {year}년 {monthNames[month]}
        </h2>
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {["일", "월", "화", "수", "목", "금", "토"].map((day) => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </div>
  );
}
