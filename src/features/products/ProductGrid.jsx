import Button from "../../components/Button"
import ProductCard from "./ProductCard"
import { useProducts } from "./useProducts"

const grid = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"

export default function ProductGrid() {
  const { data, isPending, isError, refetch } = useProducts()

  if (isPending)
    return (
      <div className={grid} aria-label="Loading products">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-72 animate-pulse rounded-lg bg-emerald-100" />
        ))}
      </div>
    )

  if (isError)
    return (
      <div role="alert" className="py-12 text-center">
        <p className="mb-4">Products could not load. Check your connection.</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    )

  return (
    <div className={grid}>
      {data.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
