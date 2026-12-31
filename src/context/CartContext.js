
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
const CART_STORAGE_KEY = "foodies-cart";
const WATCHLIST_STORAGE_KEY = "foodies-watchlist";
const ORDERS_STORAGE_KEY = "foodies-orders";
const FOODS_STORAGE_KEY = "foods";
const FOODS_SEEDED_KEY = "foodies-foods-seeded";

const DEFAULT_FOODS = [
  {
    id: 1,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 199,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    rating: "4.8",
  },
  {
    id: 2,
    name: "Veg Burger",
    category: "Burger",
    price: 129,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    rating: "4.7",
  },
  {
    id: 3,
    name: "Italian Pasta",
    category: "Pasta",
    price: 179,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    rating: "4.8",
  },
  {
    id: 4,
    name: "Chicken Burger",
    category: "Burger",
    price: 189,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    rating: "4.9",
  },
  {
    id: 5,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 249,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    rating: "4.9",
  },
  {
    id: 6,
    name: "White Sauce Pasta",
    category: "Pasta",
    price: 199,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
    rating: "4.7",
  },
  {
    id: 7,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 249,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
    rating: "4.9",
  },
];

const loadFoods = () => {
  const savedFoods = localStorage.getItem(FOODS_STORAGE_KEY);
  const hasSeededFoods = localStorage.getItem(FOODS_SEEDED_KEY) === "true";

  if (!savedFoods) {
    return hasSeededFoods ? [] : DEFAULT_FOODS;
  }

  try {
    const parsedFoods = JSON.parse(savedFoods);
    if (!Array.isArray(parsedFoods)) {
      throw new TypeError("Saved foods data must be an array.");
    }

    if (parsedFoods.length === 0 && !hasSeededFoods) {
      return DEFAULT_FOODS;
    }

    return parsedFoods.map((food) => ({
      ...food,
      category: food.category || "Other",
    }));
  } catch (error) {
    console.error("Unable to load saved foods.", error);
    return DEFAULT_FOODS;
  }
};

const loadCart = () => {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);

  if (!savedCart) {
    return [];
  }

  try {
    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      throw new TypeError("Saved cart data must be an array.");
    }

    return parsedCart;
  } catch (error) {
    console.error("Unable to load saved cart.", error);
    return [];
  }
};

const loadWatchlist = () => {
  const savedWatchlist = localStorage.getItem(WATCHLIST_STORAGE_KEY);

  if (!savedWatchlist) {
    return [];
  }

  try {
    const parsedWatchlist = JSON.parse(savedWatchlist);
    if (!Array.isArray(parsedWatchlist)) {
      throw new TypeError("Saved watchlist data must be an array.");
    }

    return parsedWatchlist;
  } catch (error) {
    console.error("Unable to load saved watchlist.", error);
    return [];
  }
};

const loadOrders = () => {
  const savedOrders =
    localStorage.getItem(ORDERS_STORAGE_KEY) || localStorage.getItem("orders");

  if (!savedOrders) {
    return [];
  }

  try {
    const parsedOrders = JSON.parse(savedOrders);
    if (!Array.isArray(parsedOrders)) {
      throw new TypeError("Saved orders data must be an array.");
    }

    return parsedOrders.map((order) => {
      const total = Number(order.total ?? order.amount ?? 0);

      return {
        ...order,
        items: Array.isArray(order.items) ? order.items : [],
        subtotal: Number(order.subtotal ?? total),
        deliveryFee: Number(order.deliveryFee ?? 0),
        total,
        date: order.date || new Date().toISOString(),
        status: order.status || "Pending",
      };
    });
  } catch (error) {
    console.error("Unable to load saved orders.", error);
    return [];
  }
};

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(loadCart);
  const [watchlist, setWatchlist] = useState(loadWatchlist);
  const [orders, setOrders] = useState(loadOrders);
  const [foods, setFoods] = useState(loadFoods);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save cart.", error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
    } catch (error) {
      console.error("Unable to save watchlist.", error);
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error("Unable to save orders.", error);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(FOODS_STORAGE_KEY, JSON.stringify(foods));
      localStorage.setItem(FOODS_SEEDED_KEY, "true");
    } catch (error) {
      console.error("Unable to save foods.", error);
    }
  }, [foods]);

  // Add Food
  const addToCart = (food, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prevCart, { ...food, quantity }];
    });
  };

  // Increase Quantity
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove Food
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  const addToWatchlist = (food) => {
    setWatchlist((previousWatchlist) =>
      previousWatchlist.some(
        (item) => item.id === food.id && item.name === food.name
      )
        ? previousWatchlist
        : [...previousWatchlist, food]
    );
  };

  const removeFromWatchlist = (id, name) => {
    setWatchlist((previousWatchlist) =>
      previousWatchlist.filter(
        (item) => item.id !== id || item.name !== name
      )
    );
  };

  const isInWatchlist = (food) =>
    watchlist.some(
      (item) => item.id === food.id && item.name === food.name
    );

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // Total Items
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const placeOrder = (paymentMethod, deliveryFee = 0) => {
    let currentUser = null;
    try {
      currentUser = JSON.parse(
        localStorage.getItem("foodies-current-user") || "null"
      );
    } catch (error) {
      console.error("Unable to load current customer for the order.", error);
    }
    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      customer: currentUser?.name || "Customer",
      userId: currentUser?.id || null,
      items: cart.map((item) => ({ ...item })),
      subtotal: totalPrice,
      deliveryFee,
      total: totalPrice + deliveryFee,
      paymentMethod,
      status: "Confirmed",
    };

    setOrders((previousOrders) => [order, ...previousOrders]);
    setCart([]);
    return order;
  };

  const cancelOrder = (orderId) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId && order.status === "Confirmed"
          ? { ...order, status: "Cancelled" }
          : order
      )
    );
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const deleteOrder = (orderId) => {
    setOrders((previousOrders) =>
      previousOrders.filter((order) => order.id !== orderId)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        foods,
        setFoods,
        placeOrder,
        cancelOrder,
        updateOrderStatus,
        deleteOrder,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
