import logo from "../assets/logo.jpg"
import { use } from "react";
import { CartContext } from "./CartContext"


export default function Header({onOpenCart}) {
    const { items } = use(CartContext)
    const totalCartItems = items.reduce((total, current) => total + current.quantity, 0)
    
    return (
        <header id="main-header">
            <div id="title" >
                <img src={logo} alt="A restaurant" />
                <h1>REACTFOOD</h1>
            </div>
            <button className="text-button" onClick={onOpenCart}>Cart({totalCartItems}) </button>
           
        </header>
    )

}