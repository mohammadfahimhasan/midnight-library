export default function PageHeading({ eyebrow, title, description, children }) {
  return (
    <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">{eyebrow}</p>
        )}
        <h1 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-slate-400">{description}</p>}
      </div>
      {children}
    </div>
  )
}
