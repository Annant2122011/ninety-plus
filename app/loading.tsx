export default function Loading() {
  return (
    <div className="page-shell py-10 sm:py-16" aria-label="Loading page">
      <div className="skeleton h-3 w-24 rounded-full" />
      <div className="skeleton mt-5 h-12 max-w-xl rounded-xl sm:h-16" />
      <div className="skeleton mt-3 h-4 max-w-lg rounded-full" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="panel p-5">
            <div className="skeleton h-32 rounded-xl" />
            <div className="skeleton mt-5 h-4 w-2/3 rounded-full" />
            <div className="skeleton mt-3 h-3 w-full rounded-full" />
            <div className="skeleton mt-2 h-3 w-4/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
