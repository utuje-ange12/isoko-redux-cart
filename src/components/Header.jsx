import CartBadge from "../features/cart/CartBadge"

export default function Header() {
  return (
    <header className="sticky top-0 border-b-4 border-amber-400 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Isoko</h1>
        <CartBadge />
      </div>
    </header>
  )
}
