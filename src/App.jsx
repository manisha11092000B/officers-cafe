// 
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

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setSelectedItem("");
    setSelectedSize("");
  };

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
      quantity: 1,
    };

    setCart([...cart, newItem]);
    setSelectedItem("");
    setSelectedSize("");
  };

  const increaseQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += 1;
    setCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cart];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setCart(updatedCart);
    }
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const sendOrder = () => {
    if (!tableNumber || !guestName || cart.length === 0) {
      alert("Please fill all details and add items");
      return;
    }

    const itemsList = cart
      .map(
        (item) =>
          `${item.item} ${item.size ? `(${item.size})` : ""} x${
            item.quantity
          } - ₹${item.price * item.quantity}`
      )
      .join("\n");

    const message =
      `🍽 *New Order*\n\n` +
      `🏷 Table: ${tableNumber}\n` +
      `👤 Guest: ${guestName}\n\n` +
      `${itemsList}\n\n` +
      `💰 *Total: ₹${totalPrice}*`;

    const phoneNumber = "919970677368";
    const encodedMessage = encodeURIComponent(message);

    window.location.href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  };

  return (
    <div className="container">
      <h1 className="cafe-title">Officer's Café</h1>

      <div className="card">
        <h2>Restaurant Order System</h2>

        {/* Table */}
        <label>Table Number</label>
        <select
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
        >
          <option value="">-- Select Table --</option>
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num}>Table {num}</option>
          ))}
        </select>

        {/* Guest */}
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

        {/* Item with Price */}
        {category && (
          <>
            <label>Select Item</label>
            <select
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
            >
              <option value="">-- Select Item --</option>

              {Object.keys(menuData[category]).map((item) => {
                const itemData = menuData[category][item];

                if (itemData.price) {
                  return (
                    <option key={item} value={item}>
                      {item} - ₹{itemData.price}
                    </option>
                  );
                }

                return (
                  <option key={item} value={item}>
                    {item} (Half ₹{itemData.half} | Full ₹{itemData.full})
                  </option>
                );
              })}
            </select>
          </>
        )}

        {/* Size */}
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

        <button className="btn-add" onClick={addToCart}>
          Add Item
        </button>

        {/* Cart */}
        {cart.length > 0 && (
          <div className="cart">
            <h3>Order Summary</h3>

            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div>
                  {item.item} {item.size && `(${item.size})`}
                </div>

                <div className="qty-controls">
                  <button onClick={() => decreaseQty(index)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(index)}>+</button>
                </div>

                <div>
                  ₹{item.price * item.quantity}
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(index)}
                >
                  ❌
                </button>
              </div>
            ))}

            <h2>Total: ₹{totalPrice}</h2>
          </div>
        )}

        <button className="btn-submit" onClick={sendOrder}>
          Submit Order
        </button>
      </div>
    </div>
  );
}

export default App;
