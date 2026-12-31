
import { useSearchParams } from "react-router-dom";
import "./search.css";

const foodItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 199,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
  },
  {
    id: 2,
    name: "Cheese Burger",
    category: "Burger",
    price: 149,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
  },
  {
    id: 3,
    name: "Veg Sandwich",
    category: "Sandwich",
    price: 99,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
  },
  {
    id: 4,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 249,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
  },
  {
    id: 5,
    name: "Chicken Burger",
    category: "Burger",
    price: 199,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=500"
  },
  {
    id: 6,
    name: "French Fries",
    category: "Snacks",
    price: 89,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
  }
];

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") || "";

  const updateSearch = (value) => {
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const filteredItems = foodItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="search-container">

      <h1>Find Your Favourite Food 🍕</h1>

      <div className="search-box">
        <span>🔍</span>

        <input
          type="text"
          aria-label="Search food"
          placeholder="Search pizza, burger, sandwich..."
          value={search}
          onChange={(e) => updateSearch(e.target.value)}
        />

        {search && (
          <button type="button" onClick={() => updateSearch("")}>
            ✕
          </button>
        )}
      </div>

      <h2>
        {search ? "Search Results" : "Popular Food Items"}
      </h2>

      <div className="food-grid">

        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div className="food-card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="food-details">
                <h3>{item.name}</h3>

                <p>{item.category}</p>

                <div className="food-bottom">
                  <strong>₹{item.price}</strong>

                  <button
                    onClick={() =>
                      alert(item.name + " added to cart!")
                    }
                  >
                    Add +
                  </button>
                </div>
              </div>

            </div>
          ))
        ) : (
          <div className="no-result">
            <h3>😕 No Food Found!</h3>
            <p>Try searching another food item.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Search;
