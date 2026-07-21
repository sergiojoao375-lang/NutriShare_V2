'use client';

export function RadiusFilter({
  value,
  onChange,
}: {
  value: number;
  onChange: (km: number) => void;
}) {
  const options = [2, 5, 10, 20];

  return (
    <div className="flex gap-1 rounded-full bg-white dark:bg-folha shadow-md p-1">
      {options.map((km) => (
        <button
          key={km}
          onClick={() => onChange(km)}
          className={`px-3 py-1 text-sm rounded-full transition-colors ${
            value === km
              ? 'bg-papaia text-white'
              : 'text-casca/60 dark:text-aveia/60 hover:bg-folha/10 dark:hover:bg-aveia/10'
          }`}
        >
          {km}km
        </button>
      ))}
    </div>
  );
}
