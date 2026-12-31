import React, { useState } from "react";

function ManageFoods({ foods, setFoods }) {
  const [foodName, setFoodName] = useState("");
  const [foodPrice, setFoodPrice] = useState("");
  const [foodImage, setFoodImage] = useState("");
  const [foodCategory, setFoodCategory] = useState("Pizza");
  const [editingId, setEditingId] = useState(null);

  const resetForm = () => {
    setEditingId(null);
    setFoodName("");
    setFoodPrice("");
    setFoodImage("");
    setFoodCategory("Pizza");
  };

  const handleFoodSubmit = (event) => {
    event.preventDefault();

    if (!foodName.trim() || Number(foodPrice) <= 0) {
      alert("Please enter valid food details");
      return;
    }

    if (editingId !== null) {
      setFoods((previousFoods) =>
        previousFoods.map((food) =>
          food.id === editingId
            ? {
                ...food,
                name: foodName.trim(),
                category: foodCategory,
                price: Number(foodPrice),
                image: foodImage,
              }
            : food
        )
      );
    } else {
      setFoods((previousFoods) => [
        ...previousFoods,
        {
          id: Date.now(),
          name: foodName.trim(),
          category: foodCategory,
          price: Number(foodPrice),
          image: foodImage,
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (food) => {
    setFoodName(food.name);
    setFoodPrice(food.price);
    setFoodImage(food.image || "");
    setFoodCategory(food.category || "Other");
    setEditingId(food.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this food item?")) {
      setFoods((previousFoods) =>
        previousFoods.filter((food) => food.id !== id)
      );
    }
  };

  return (
    <section className="admin-panel manage-foods">
      <h2>{editingId !== null ? "Edit Food" : "Add New Food"}</h2>

      <form className="food-form" onSubmit={handleFoodSubmit}>
        <input
          type="text"
          placeholder="Food Name"
          value={foodName}
          onChange={(event) => setFoodName(event.target.value)}
          required
        />

        <select
          value={foodCategory}
          onChange={(event) => setFoodCategory(event.target.value)}
        >
          <option>Pizza</option>
          <option>Burger</option>
          <option>Pasta</option>
          <option>Biryani</option>
          <option>Other</option>
        </select>

        <input
          type="number"
          placeholder="Food Price"
          min="1"
          value={foodPrice}
          onChange={(event) => setFoodPrice(event.target.value)}
          required
        />

        <input
          type="url"
          placeholder="Food Image URL (optional)"
          value={foodImage}
          onChange={(event) => setFoodImage(event.target.value)}
        />

        <button type="submit">
          {editingId !== null ? "Update Food" : "Add Food"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <h2>Food List</h2>
      <div className="food-list">
        {foods.map((food) => (
          <div className="food-item" key={food.id}>
            {food.image && <img src={food.image} alt={food.name} />}
            <div>
              <h3>{food.name}</h3>
              <p>{food.category || "Other"}</p>
              <p>₹{food.price}</p>
            </div>
            <button type="button" onClick={() => handleEdit(food)}>
              Edit
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={() => handleDelete(food.id)}
            >
              Delete
            </button>
          </div>
        ))}
        {foods.length === 0 && <p>No food items available.</p>}
      </div>
    </section>
  );
}

export default ManageFoods;
