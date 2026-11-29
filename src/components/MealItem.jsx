import { use } from "react";
import { CartContext } from "./CartContext";
import {currencyFormatter} from"../util/formatting"



export default function MealItem({meal}) {
    const {addItemsToCart} = use(CartContext)


    return (
        <li className="meal-item">
            <article>
                <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
                <div >
                    <h3>{meal.name}</h3>
                    <p className="meal-item-price">{currencyFormatter.format(meal.price)}</p>
                    <p className="meal-item-description">{meal.description}</p>
                </div>
                <p className="meal-item-actions">
                    <button className="button" onClick={()=>addItemsToCart(meal)}>Add to Cart</button>
                </p>
            </article>
        </li>



    )
}