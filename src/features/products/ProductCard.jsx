import { useDispatch } from "react-redux"
import Button from "../../components/Button"
import { formatRWF } from "../../utils"
import { itemAdded } from "../cart/cartSlice"

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const outOfStock = product.stock === 0

  return (
    <article className="flex flex-col rounded-lg bg-white p-3">
      <img src={product.thumbnail} alt={product.title} loading="lazy" className="h-40 w-full object-contain" />
      <h2 className="mt-2 font-semibold">{product.title}</h2>
      <p className="mb-3">{formatRWF(product.price)}</p>
      <Button className="mt-auto" disabled={outOfStock} onClick={() => dispatch(itemAdded(product))}>
        {outOfStock ? "Out of stock" : "Add to cart"}
      </Button>
    </article>
  )
}
