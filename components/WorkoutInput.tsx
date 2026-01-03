"use client";

import { useState } from "react";

interface WorkoutInputProps {
  selectedDate: Date;
  onSubmit: (exercise: string, sets: number[]) => void;
  onClose: () => void;
}

const PRESET_WORKOUTS = [
  "힌두 푸시업",
  "일반 푸시업",
  "풀업",
  "딥스",
  "스쿼트",
  "런지",
  "플랭크",
  "버피",
];

export default function WorkoutInput({ selectedDate, onSubmit, onClose }: WorkoutInputProps) {
  const [exercise, setExercise] = useState("");
  const [repsInput, setRepsInput] = useState("");
  const [customExercise, setCustomExercise] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalExercise = showCustomInput ? customExercise : exercise;

    if (!finalExercise.trim() || !repsInput.trim()) {
      alert("운동 종류와 횟수를 모두 입력해주세요.");
      return;
    }

    const reps = repsInput
      .trim()
      .split(/\s+/)
      .map((r) => parseInt(r))
      .filter((r) => !isNaN(r) && r > 0);

    if (reps.length === 0) {
      alert("올바른 횟수를 입력해주세요. 예: 12 10 8");
      return;
    }

    onSubmit(finalExercise, reps);
    setExercise("");
    setRepsInput("");
    setCustomExercise("");
    setShowCustomInput(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">
            {selectedDate.toLocaleDateString("ko-KR", { month: "long", day: "numeric" })} 운동 추가
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!showCustomInput ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  운동 종류
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PRESET_WORKOUTS.map((workout) => (
                    <button
                      key={workout}
                      type="button"
                      onClick={() => setExercise(workout)}
                      className={`
                        px-4 py-2 rounded-lg border transition-colors
                        ${exercise === workout
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-700 border-gray-300 hover:border-blue-600"
                        }
                      `}
                    >
                      {workout}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="mt-2 text-sm text-blue-600 hover:text-blue-800"
                >
                  + 직접 입력
                </button>
              </div>
            </>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                운동 이름
              </label>
              <input
                type="text"
                value={customExercise}
                onChange={(e) => setCustomExercise(e.target.value)}
                placeholder="운동 이름 입력"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowCustomInput(false)}
                className="mt-2 text-sm text-blue-600 hover:text-blue-800"
              >
                ← 목록으로 돌아가기
              </button>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              횟수 (공백으로 구분)
            </label>
            <input
              type="text"
              value={repsInput}
              onChange={(e) => setRepsInput(e.target.value)}
              placeholder="12 10 8"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="mt-1 text-sm text-gray-500">
              예: 12 10 8 (각 세트의 횟수를 공백으로 구분)
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              추가
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
