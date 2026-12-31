import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./menu.css";

function Menu() {
    const [category, setCategory] = useState("All");
    const {
        foods,
        addToCart,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
    } = useCart();
    const categories = [
        "All",
        ...new Set(foods.map((food) => food.category).filter(Boolean)),
    ];

    const filteredFoods =
        category === "All"
            ? foods
            : foods.filter((food) => food.category === category);

    return (
        <section className="menu-page">

            <div className="menu-banner">
                <h1>Our Food Menu</h1>
                <p>Home / Menu</p>
            </div>

            <div className="container menu-container">

                <div className="section-title">
                    <span>Our Delicious Food</span>
                    <h2>Explore Our Menu</h2>
                    <p>Choose your favourite food from our menu.</p>
                </div>

                <div className="menu-filter">
                    {categories.map((item) => (
                        <button
                            key={item}
                            className={category === item ? "filter-btn active" : "filter-btn"}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="menu-grid">

                    {filteredFoods.length === 0 && (
                        <p>No food items are available right now.</p>
                    )}

                    {filteredFoods.map((food) => (
                        <div className="menu-card" key={food.id}>

                            <div className="menu-image">
                                <img src={food.image} alt={food.name} />
                                <button
                                    type="button"
                                    className={`menu-watchlist-btn${isInWatchlist(food) ? " saved" : ""}`}
                                    aria-label={`${isInWatchlist(food) ? "Remove" : "Add"} ${food.name} ${isInWatchlist(food) ? "from" : "to"} watchlist`}
                                    aria-pressed={isInWatchlist(food)}
                                    onClick={() =>
                                        isInWatchlist(food)
                                            ? removeFromWatchlist(food.id, food.name)
                                            : addToWatchlist(food)
                                    }
                                >
                                    {isInWatchlist(food) ? "♥" : "♡"}
                                </button>
                            </div>

                            <div className="menu-info">
                                <span className="food-category">
                                    {food.category}
                                </span>

                                <h3>{food.name}</h3>

                                <div className="menu-bottom">
                                    <h4>₹{food.price}</h4>

                                    <div className="menu-actions">
                                        <Link to={`/food/${food.id}`} className="order-btn">
                                            View Details
                                        </Link>
                                        <button
                                            type="button"
                                            className="menu-add-btn"
                                            onClick={() => addToCart(food)}
                                        >
                                            Add To Cart 🛒
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Menu;