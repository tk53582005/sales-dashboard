// src/components/KpiCard.jsx

function KpiCard({
  title,
  value,
  valueColor = "text-gray-900",
  subText,
}) {
  return (
    <div className="p-4 bg-white shadow rounded transition hover:shadow-lg">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-xl font-bold ${valueColor}`}>
        {value}
      </p>

      {subText && (
        <p className="text-xs text-gray-400 mt-1">{subText}</p>
      )}
    </div>
  );
}

export default KpiCard;