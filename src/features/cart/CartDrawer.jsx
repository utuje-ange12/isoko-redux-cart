import { useCallback, useEffect, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import { useKeyPress } from "../../components/useKeyPress"
import { cartClosed } from "../ui/uiSlice"
import CartItem from "./CartItem"
import CartSummary from "./CartSummary"
import { selectCartItems } from "./cartSlice"

export default function CartDrawer() {
  const items = useSelector(selectCartItems)
  const dispatch = useDispatch()
  const panel = useRef(null)
  const close = useCallback(() => dispatch(cartClosed()), [dispatch])

  useKeyPress("Escape", close)

  useEffect(() => {
    const previous = document.activeElement
    panel.current.focus()
    return () => previous?.focus()
  }, [])

  return (
    <div className="fixed inset-0 z-10">
      <div className="absolute inset-0 bg-black/40" onClick={close} />
      <aside
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-label="Your cart"
        className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-white p-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Your cart</h2>
          <Button onClick={close} aria-label="Close cart">✕</Button>
        </div>
        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="mb-4">Your cart is empty. Add something from the market.</p>
            <Button onClick={close}>Continue shopping</Button>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-emerald-100">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
            <CartSummary />
          </>
        )}
      </aside>
    </div>
  )
}
