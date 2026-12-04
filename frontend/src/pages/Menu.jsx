
const foodItems = [
    { id: 1, name: "Veg Sandwich", price: 40, category: "Snacks", emoji: "🥪" },
    { id: 2, name: "Chicken Burger", price: 80, category: "Fast Food", emoji: "🍔" },
    { id: 3, name: "French Fries", price: 50, category: "Snacks", emoji: "🍟" },
    { id: 4, name: "Veg Pizza", price: 100, category: "Fast Food", emoji: "🍕" },
    { id: 5, name: "Fresh Juice", price: 35, category: "Drinks", emoji: "🥤" },
    { id: 6, name: "Coffee", price: 20, category: "Drinks", emoji: "☕" }
]

function Menu({ cart, addToCart }) {

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    )

    return (
        <div className="menu-container">

            <h1>Explore Our Menu</h1>
            <p>Fresh food, quick service, zero waiting!</p>

            <div className="cart-status">
                🛒 {totalItems} {totalItems === 1 ? "item" : "items"} added to cart
            </div>

            <div className="food-grid">

                {foodItems.map((food) => (
                    <div className="food-card" key={food.id}>

                        <div className="food-emoji">{food.emoji}</div>

                        <h2>{food.name}</h2>
                        <p>{food.category}</p>
                        <h3>₹{food.price}</h3>

                        <button onClick={() => addToCart(food)}>
                            Add to Cart
                        </button>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default Menu
