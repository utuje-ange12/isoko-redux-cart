# Isoko

A small online market with a shopping cart managed by Redux Toolkit.
Product data comes from the DummyJSON groceries API as demo content.

## Team
- utuje-ange12
- Anaise2005

## Features
- Product grid with loading and error states
- Add, change quantity, remove and clear cart items, limited by stock
- Coupons: MURAKOZE10 (10% off) and ISOKO20 (20% off)
- Prices in RWF at a demo rate of 1 USD = 1,300 RWF
- Free delivery for subtotals of 50 USD (RWF 65,000) or more
- Cart drawer that closes with Escape or a click outside it
- Cart saved in localStorage

The Checkout button is a placeholder and does not place an order.

## Tech stack
React, Vite, Tailwind CSS v4, Redux Toolkit, React Redux, TanStack Query, Axios

## Run locally
    npm install
    npm run dev

## Why products are in React Query and the cart is in Redux
Products are server state. The server owns them and the app keeps a cached copy,
so React Query handles loading, errors, caching and refetching.

The cart is client state. It is created in the browser, shared by several
components and changed through actions that can be inspected in Redux DevTools.

## Data flow
1. A component dispatches an action, such as itemAdded.
2. The cart and UI reducers update the store.
3. Components using useSelector re-render when their selected value changes.

## Project structure
    src/app                 Redux store
    src/api                 Axios instance
    src/features/cart       Cart slice and components
    src/features/ui         Drawer state
    src/features/products   Product query and components
    src/components          Shared components and hooks
