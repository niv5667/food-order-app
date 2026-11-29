import { createContext, useReducer } from "react"

export const CartContext = createContext({
    items: [],
    addItemsToCart: () => { },
    removeItem: () => { },
    clearCart: () => { }
})

function cartReducer(state, action) {
    if (action.type === "ADD_ITEM") {
        const existingCartItemIndex = state.items.findIndex(
            (cartItem) => cartItem.id === action.payload.id
        );

        const updatedItems = [...state.items];

        if (existingCartItemIndex > -1) {
            const existingItem = state.items[existingCartItemIndex];
            const updatedItem = {
                ...existingItem,
                quantity: existingItem.quantity + 1,
            };
            updatedItems[existingCartItemIndex] = updatedItem;
        } else {
            updatedItems.push({ ...action.payload, quantity: 1 });
        }

        return { ...state, items: updatedItems };
    }
    if (action.type === "REMOVE_ITEM") {
        const existingCartItemIndex = state.items.findIndex(
            (cartItem) => cartItem.id === action.payload
        );

        const updatedItems = [...state.items];
        const existingItem = state.items[existingCartItemIndex]
        if (existingItem.quantity === 1) {
            updatedItems.splice(existingCartItemIndex, 1);
        } else {
            const updatedItem = {
                ...existingItem,
                quantity: existingItem.quantity - 1,
            };
            updatedItems[existingCartItemIndex] = updatedItem;
        }

        return { ...state, items: updatedItems };
    }
    if (action.type === "CLEAR_CART") {
        return { ...state, items: [] }
    }
    return state;


}

export default function CartContextProvider({ children }) {
    const [cartState, cartDispatch] = useReducer(
        cartReducer,
        {
            items: [],
        })

    function handleAddItemToCart(item) {
        cartDispatch({
            type: "ADD_ITEM",
            payload: item
        })
    }
    function handleRemoveItem(id) {
        cartDispatch({
            type: "REMOVE_ITEM",
            payload: id
        })
    }
    function handleClearCart() {
        cartDispatch({
            type: "CLEAR_CART"
        })
    }
    const ctxValue = {
        items: cartState.items,
        addItemsToCart: handleAddItemToCart,
        removeItem: handleRemoveItem,
        clearCart: handleClearCart
    }


    return <CartContext value={ctxValue}>{children}</CartContext>


}