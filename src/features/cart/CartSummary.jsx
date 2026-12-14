import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import { formatRWF } from "../../utils"
import {
  cartCleared, couponRemoved, couponSubmitted,
  selectDeliveryFee, selectDiscount, selectSubtotal, selectTotal,
} from "./cartSlice"

export default function CartSummary() {
  const dispatch = useDispatch()
  const subtotal = useSelector(selectSubtotal)
  const discount = useSelector(selectDiscount)
  const delivery = useSelector(selectDeliveryFee)
  const total = useSelector(selectTotal)
  const { coupon, couponError } = useSelector((s) => s.cart)
  const [code, setCode] = useState("")

  const submit = (e) => {
    e.preventDefault()
    if (!code.trim()) return
    dispatch(couponSubmitted(code))
    setCode("")
  }

  const rows = [
    ["Subtotal", formatRWF(subtotal)],
    ["Discount", `− ${formatRWF(discount)}`],
    ["Delivery", delivery === 0 ? "Free" : formatRWF(delivery)],
    ["Total", formatRWF(total)],
  ]

  return (
    <div className="mt-auto border-t pt-4">
      <form onSubmit={submit} className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          aria-label="Coupon code"
          placeholder="Coupon code"
          className="min-w-0 flex-1 rounded-md border border-emerald-300 px-3"
        />
        <Button type="submit">Apply</Button>
      </form>
      {couponError && <p role="alert" className="mt-1 text-red-700">{couponError}</p>}
      {coupon && (
        <p className="mt-2">
          {coupon} applied{" "}
          <button type="button" className="underline" onClick={() => dispatch(couponRemoved())}>Remove coupon</button>
        </p>
      )}
      <dl className="my-4 space-y-1">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between last:text-lg last:font-bold">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-2">
        <Button onClick={() => dispatch(cartCleared())}>Clear cart</Button>
        <Button className="flex-1" onClick={() => window.alert("Checkout is not connected yet.")}>Checkout</Button>
      </div>
    </div>
  )
}
