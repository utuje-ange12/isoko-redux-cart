import { useEffect } from "react"

export function useKeyPress(key, handler) {
  useEffect(() => {
    const onKeyDown = (e) => e.key === key && handler()
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [key, handler])
}
