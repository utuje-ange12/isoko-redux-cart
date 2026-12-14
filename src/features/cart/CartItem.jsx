import { useDispatch } from "react-redux"
import Button from "../../components/Button"
import { formatRWF } from "../../utils"
import { itemRemoved, quantityChanged } from "./cartSlice"

export default function CartItem({ item }) {
  const dispatch = useDispatch()
  const setQty = (qty) => dispatch(quantityChanged({ id: item.id, qty }))

  return (
    <li className="flex gap-3 py-3">
      <img src={item.thumbnail} alt="" className="h-16 w-16 object-contain" />
      <div className="flex-1">
        <p className="font-semibold">{item.title}</p>
        <p>{formatRWF(item.price)}</p>
        <div className="mt-1 flex items-center gap-3">
          <Button onClick={() => setQty(item.qty - 1)} aria-label={`Decrease ${item.title}`}>−</Button>
          <span aria-live="polite">{item.qty}</span>
          <Button onClick={() => setQty(item.qty + 1)} disabled={item.qty >= item.stock} aria-label={`Increase ${item.title}`}>+</Button>
        </div>
      </div>
      <Button className="self-start" onClick={() => dispatch(itemRemoved(item.id))} aria-label={`Remove ${item.title}`}>✕</Button>
    </li>
  )
}
