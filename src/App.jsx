import React, { useState } from "react";
import "./App.css";
import menuData from "./MenuData";

function App() {
  const [tableNumber, setTableNumber] = useState("");
  const [guestName, setGuestName] = useState("");
  const [category, setCategory] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [cart, setCart] = useState([]);

  // Category Change
  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setSelectedItem("");
    setSelectedSize("");
  };

  // Add Item To Cart
  const addToCart = () => {
    if (!category || !selectedItem) {
      alert("Please select category and item");
      return;
    }

    const itemData = menuData[category][selectedItem];
    let itemPrice = 0;

    if (itemData.price) {
      itemPrice = itemData.price;
    } else {
      if (!selectedSize) {
        alert("Please select size");
        return;
      }
      itemPrice = itemData[selectedSize];
    }

    const newItem = {
      category,
      item: selectedItem,
      size: selectedSize,
      price: itemPrice,
    };

    setCart([...cart, newItem]);

    // Reset selection
    setSelectedItem("");
    setSelectedSize("");
  };

  // Calculate Total
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  // Send WhatsApp Order
  const sendOrder = () => {
    if (!tableNumber || !guestName || cart.length === 0) {
      alert("Please fill all details and add items");
      return;
    }

    const itemsList = cart
      .map(
        (item) =>
          `${item.item} ${item.size ? `(${item.size})` : ""} - ₹${item.price}`
      )
      .join("\n");

    const message =
      `🍽 New Order\n\n` +
      `🏷 Table: ${tableNumber}\n` +
      `👤 Guest: ${guestName}\n\n` +
      `${itemsList}\n\n` +
      `💰 Total: ₹${totalPrice}`;

    const phoneNumber = "918558776140";
    const encodedMessage = encodeURIComponent(message);

    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`);
  };

  return (
    <div className="container">
      <h1 className="cafe-title">Officer's Café</h1>

      <div className="card">
        <h2>🍽 Restaurant Order System</h2>

        {/* Table Selection */}
        <label>Table Number</label>
        <select
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
        >
          <option value="">-- Select Table --</option>
          <option value="Table 1">Table 1</option>
          <option value="Table 2">Table 2</option>
          <option value="Table 3">Table 3</option>
          <option value="Table 4">Table 4</option>
          <option value="Table 5">Table 5</option>
          <option value="Table 6">Table 6</option>
        </select>

        {/* Guest Name */}
        <label>Guest Name</label>
        <input
          type="text"
          placeholder="Enter Guest Name"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
        />

        {/* Category */}
        <label>Select Category</label>
        <select value={category} onChange={handleCategoryChange}>
          <option value="">-- Select Category --</option>
          {Object.keys(menuData).map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        {/* Item Dropdown */}
        {category && (
          <>
            <label>Select Item</label>
            <select
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
            >
              <option value="">-- Select Item --</option>
              {Object.keys(menuData[category]).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </>
        )}

        {/* Half / Full Option */}
        {selectedItem &&
          menuData[category][selectedItem].half && (
            <>
              <label>Select Size</label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                <option value="">-- Select Size --</option>
                <option value="half">Half</option>
                <option value="full">Full</option>
              </select>
            </>
          )}

        <button onClick={addToCart}>Add Item</button>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="cart">
            <h3>Order Summary</h3>

            {cart.map((item, index) => (
              <div key={index}>
                {item.item}{" "}
                {item.size && `(${item.size})`} - ₹{item.price}
              </div>
            ))}

            <h2>Total: ₹{totalPrice}</h2>
          </div>
        )}

        <button onClick={sendOrder}>Submit Order</button>
      </div>
    </div>
  );
}

export default App;
