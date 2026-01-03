interface SetBadgeProps {
  reps: number;
}

export default function SetBadge({ reps }: SetBadgeProps) {
  return (
    <span className="inline-block px-2 py-1 text-sm bg-blue-100 text-blue-800 rounded">
      {reps}회
    </span>
  );
}
