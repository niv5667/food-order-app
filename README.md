# Food Order App

A food ordering app built with React 19 (Vite) and an Express backend. I wrote it as a learning project.

## Features

- Loads the menu from the backend
- Cart managed with Context and `useReducer` (add items, remove items, change quantities)
- Cart and checkout open in modals (`<dialog>` rendered through `createPortal`)
- Checkout form that sends the order to the backend (POST)
- The submit button shows a loading state and is disabled while the order is sending
- Error handling when the menu fails to load or the order fails to send
- A success message after the order is placed

## Running locally

You need two terminals.

**Backend** (port 3000):

```bash
cd backend
npm install
npm start
```

**Frontend** (port 5173):

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Structure

```
backend/          Express server: GET /meals, POST /orders
src/
  App.jsx         Controls which modal is open (progress state)
  components/
    CartContext.jsx   Cart state (useReducer + Context)
    Meals.jsx         Fetches and lists the meals
    MealItem.jsx      A single meal card
    Cart.jsx          The cart modal
    CartItem.jsx      One row in the cart
    Checkout.jsx      Order form + send / error / loading
    Modal.jsx         Reusable dialog component
    Input.jsx         Reusable labeled input
    Header.jsx        Logo + cart button
  util/formatting.js  Shared currency formatter
```
