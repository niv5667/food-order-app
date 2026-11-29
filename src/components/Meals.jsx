import { useEffect, useState } from "react";
import MealItem from "./MealItem";

export default function Meals() {
    const [error, setError] = useState(null)
    const [loadedMeals, setLoadedMeals] = useState([]);

    useEffect(() => {
        async function fetchMeals() {
            try {
                const response = await fetch("http://localhost:3000/meals")

                if (!response.ok) {
                    throw new Error("server failed")
                }
                const meals = await response.json()
                setLoadedMeals(meals)
            } catch (err) {
                setError(err.message)
            }
        }
        fetchMeals()
    }, [])

    if (error) {
        return (
            <div className="error">
                <h2>opps...</h2>
                <p>{error}</p>
            </div>
        )
    }
    return (
        <ul id="meals">
            {loadedMeals.map((meal) => (
                <MealItem
                    key={meal.id}
                    meal={meal}
                />
            ))}
        </ul>


    );
}
