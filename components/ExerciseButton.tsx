interface ExerciseButtonProps {
  name: string;
  isSelected: boolean;
  onClick: () => void;
}

export default function ExerciseButton({ name, isSelected, onClick }: ExerciseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg border transition-colors
        ${
          isSelected
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-gray-700 border-gray-300 hover:border-blue-600"
        }
      `}
    >
      {name}
    </button>
  );
}
