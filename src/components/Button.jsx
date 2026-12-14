export default function Button({ className = "", ...props }) {
  return (
    <button
      type="button"
      className={`rounded-md bg-emerald-800 px-4 py-2 font-medium text-white hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    />
  )
}
