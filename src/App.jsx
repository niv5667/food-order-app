import Header from "./components/Header";
import Meals from "./components/Meals";
import CartContextProvider from "./components/CartContext";
import Modal from "./components/Modal";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import { useState } from "react";

function App() {
  const [progress, setProgress] = useState("")

  function handleOpenCart() {
    setProgress("cart")
  }

  function handleCloseCart() {
    setProgress("")
  }

  function handleGoToCheckout() {
    setProgress("checkout")
  }

  function handleSuccess() {
    setProgress("success")
  }
  return (
    <CartContextProvider>
      <Header onOpenCart={handleOpenCart} />
      <Meals />
      <Modal open={progress === "cart"} onClose={progress === "cart" ? handleCloseCart : null}>
        <Cart onClose={handleCloseCart} onCheckout={handleGoToCheckout} />
      </Modal>
      <Modal open={progress === "checkout"} onClose={progress === "checkout" ? handleCloseCart:null}>
        <Checkout onClose={handleCloseCart} onSuccess={handleSuccess} />
      </Modal>
      <Modal open={progress === "success"} onClose={handleCloseCart}>
        <h2>Success!</h2>
        <p>The order was received successfully</p>
        <p className="modal-actions">
          <button className="button" onClick={handleCloseCart}>Okay</button>
        </p>
      </Modal>
    </CartContextProvider>
  )
}

export default App;
