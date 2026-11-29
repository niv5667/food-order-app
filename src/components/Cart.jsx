import { use } from "react";
import { CartContext } from "./CartContext"
import CartItem from "./CartItem";
import {currencyFormatter} from"../util/formatting"



export default function Cart({ onClose, onCheckout }) {
    const { items, addItemsToCart, removeItem } = use(CartContext)
    const cartTotal = items.reduce((total, current) => total + (current.price * current.quantity), 0)
    return (
        <div className="cart">
            <h2>Your Cart</h2>
            <ul>
                {items.map((item) => (
                    <CartItem
                        key={item.id}
                        item={item}
                        onIncrease={()=> addItemsToCart(item)}
                        onDecrease={()=> removeItem(item.id)}
                    />
                ))
                }

            </ul>
            <p className="cart-total">{currencyFormatter.format(cartTotal)}</p>
            <p className="modal-actions">
                <button className="text-button" onClick={onClose}>Close</button>
                <button className="button" onClick={onCheckout}>Go to Checkout</button>
            </p>
        </div>

    )



}
