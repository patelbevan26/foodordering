
import { useCart } from "../context/CartContext";
import "./watchlist.css";

function Watchlist() {
  const { watchlist, removeFromWatchlist, addToCart } = useCart();

  return (
    <div className="watchlist-container">

      <div className="watchlist-header">
        <h1>❤️ My Watchlist</h1>
        <p>Your Favourite Food Items</p>
      </div>

      <h2>Saved Items ({watchlist.length})</h2>

      {watchlist.length > 0 ? (

        <div className="watchlist-grid">

          {watchlist.map((item) => (

            <div className="watchlist-card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <button
                className="remove-btn"
                type="button"
                aria-label={`Remove ${item.name} from watchlist`}
                onClick={() => removeFromWatchlist(item.id, item.name)}
              >
                ❤️
              </button>

              <div className="watchlist-details">

                <h3>{item.name}</h3>

                <div className="watchlist-bottom">

                  <strong>₹{item.price}</strong>

                  <button
                    className="cart-btn"
                    type="button"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="empty-watchlist">
          <h1>💔</h1>
          <h2>Your Watchlist is Empty!</h2>
          <p>Add your favourite food items here.</p>
        </div>

      )}

    </div>
  );
}

export default Watchlist;
