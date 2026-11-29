import { use, useState } from "react";
import { CartContext } from "./CartContext"
import Input from "./Input"
import { currencyFormatter } from "../util/formatting"

export default function Checkout({ onClose, onSuccess }) {
    const [error, setError] = useState(null)
    const [isSending, setIsSending] = useState(false)

    const { items, clearCart } = use(CartContext)
    const cartTotal = items.reduce((total, current) => total + (current.price * current.quantity), 0)

    async function handleSubmit(event) {
        event.preventDefault()
        const fd = new FormData(event.target)
        const customerData = Object.fromEntries(fd.entries())
        const orderData = {
            order: {
                items,
                customer: customerData,
            },
        }
        setError(null)
        setIsSending(true)
        try {
            const response = await fetch("http://localhost:3000/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            })
            if (!response.ok) {
                throw new Error("server failed")
            }
            onSuccess()
            clearCart()
        } catch (err) {
            setError(err.message)
        } finally {
            setIsSending(false)
        }

    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Checkout</h2>
            <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>
            <Input label="Full Name" id="name" type="text" />
            <Input label="E-Mail Address" id="email" type="email" />
            <Input label="Street" id="street" type="text" />
            <div className="control-row">
                <Input label="Postal Code" id="postal-code" type="text" />
                <Input label="City" id="city" type="text" />
            </div>
            {error && <p className="error"> {error} </p>}
            
            <p className="modal-actions">
                <button type="button" className="text-button" onClick={onClose}>Close</button>
                <button className="button" disabled={isSending}>{isSending ? "Sending..." : "Submit Order"}</button>
            </p>
        </form>



    )
}