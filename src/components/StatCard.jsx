function StatCard({ label, value }) {
  return (
    <article className="bg-white border border-stone-300
                        rounded-xl p-5 shadow-sm">

      <p className="text-3xl font-bold text-green-900">
        {value}
      </p>

      <h3 className="text-sm text-stone-600 mt-2">
        {label}
      </h3>

    </article>
  );
}

export default StatCard;