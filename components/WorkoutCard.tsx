import SetBadge from "./SetBadge";

interface WorkoutSet {
  reps: number;
}

interface WorkoutCardProps {
  exercise: string;
  time: string;
  sets: WorkoutSet[];
  onDelete: () => void;
}

export default function WorkoutCard({ exercise, time, sets, onDelete }: WorkoutCardProps) {
  const totalReps = sets.reduce((sum, set) => sum + set.reps, 0);

  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-medium text-gray-900">{exercise}</span>
            <span className="text-xs text-gray-500">{time}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {sets.map((set, idx) => (
              <SetBadge key={idx} reps={set.reps} />
            ))}
            <span className="text-sm text-gray-500 self-center">
              총 {totalReps}회
            </span>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="ml-2 text-red-600 hover:text-red-800 text-sm font-medium"
        >
          삭제
        </button>
      </div>
    </div>
  );
}
