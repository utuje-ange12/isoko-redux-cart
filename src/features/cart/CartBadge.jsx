import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import { cartOpened } from "../ui/uiSlice"
import { selectCartCount } from "./cartSlice"

export default function CartBadge() {
  const count = useSelector(selectCartCount)
  const dispatch = useDispatch()
  return (
    <Button onClick={() => dispatch(cartOpened())} aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}>
      Cart ({count})
    </Button>
  )
}
