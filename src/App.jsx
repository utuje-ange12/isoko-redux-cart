import { useSelector } from "react-redux"
import Header from "./components/Header"
import ProductGrid from "./features/products/ProductGrid"
import CartDrawer from "./features/cart/CartDrawer"

export default function App() {
  const cartOpen = useSelector((s) => s.ui.cartOpen)
  return (
    <div className="min-h-screen bg-emerald-50 text-emerald-950">
      <Header />
      <main className="mx-auto max-w-6xl p-4">
        <ProductGrid />
      </main>
      {cartOpen && <CartDrawer />}
    </div>
  )
}
