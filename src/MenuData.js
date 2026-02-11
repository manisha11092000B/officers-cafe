const menuData = {

    "Tea & Coffee": {
      "Ginger Tea": { price: 10 },
      "Lemon Tea": { price: 15 },
      "Black Tea": { price: 15 },
      "Cardamom Tea": { price: 20 },
      "Cold Coffee": { price: 80 },
      "Strong Cold Coffee": { price: 90 },
      "Cold Coffee With Ice Cream": { price: 99 },
      "Hot Coffee": { price: 20 },
      "Strong Hot Coffee": { price: 25 },
      "Strong Choco Coffee": { price: 30 },
      "Black Coffee": { price: 20 }
    },
  
    Shakes: {
      "Chocolate Shake": { price: 99 },
      "Butterscotch Shake": { price: 120 },
      "Strawberry Shake": { price: 120 },
      "Oreo Shake": { price: 120 },
      "KitKat Shake": { price: 120 }
    },
  
    Maggie: {
      "Plain Maggie": { price: 40 },
      "Masala Maggie": { price: 50 },
      "Peri Peri Maggie": { price: 60 },
      "Vegetable Maggie": { price: 60 },
      "Schezwan Maggie": { price: 70 },
      "Butter Cheese Maggie": { price: 80 },
      "Cheese Corn Maggie": { price: 80 }
    },
  
    Bites: {
      "Salty French Fries": { price: 80 },
      "Spiral Potato": { price: 50 },
      "Peri Peri Spiral Potato": { price: 60 },
      "Cheesy Spiral Potato": { price: 80 },
      "Cheese Garlic Bread": { price: 99 },
      "Peri Peri Fries": { price: 99 },
      "Cheesy Fries": { price: 149 }
    },
  
    Pizzas: {
      "Mozzarella Pizza": { price: 160 },
      "Farm House Cheese Pizza": { price: 210 },
      "Mexican Green Wave Pizza": { price: 210 },
      "Deluxe Veggie Pizza": { price: 249 },
      "Peri Peri Paneer Pizza": { price: 199 },
      "Tandoori Paneer Pizza": { price: 249 }
    },
  
    Pasta: {
      "Red Sauce Pasta": { price: 150 },
      "White Sauce Pasta": { price: 180 },
      "Pink Sauce Pasta": { price: 180 }
    },
  
    Sandwiches: {
      "Veg Sandwich": { price: 50 },
      "Bombay Sandwich": { price: 60 },
      "Veg Cheese Sandwich": { price: 70 },
      "Corn Sandwich": { price: 70 },
      "Veg Double Cheese Sandwich": { price: 80 },
      "Veg Paneer Sandwich": { price: 80 },
      "Egg Veg Sandwich": { price: 80 },
      "Cheese Corn Sandwich": { price: 90 }
    },
  
    Burgers: {
      "Veg Burger": { price: 60 },
      "Veg Paneer Burger": { price: 80 },
      "Veg Cheese Burger": { price: 100 },
      "Chicken Burger": { price: 120 }
    },
  
    Breakfast: {
      "Poha": { half: 20, full: 30 },
      "Upma": { half: 25, full: 40 },
      "Medu Vada": { half: 25, full: 40 },
      "Idli": { half: 20, full: 30 },
      "Fry Idli": { price: 50 },
      "Ghee Idli": { half: 40, full: 60 },
      "Butter Idli": { half: 30, full: 50 },
      "Dahi Bhalla": { half: 30, full: 50 },
      "Vada Pav": { price: 30 },
      "Misal Pav": { price: 60 }
    },
  
    Uttapam: {
      "Plain Uttapam": { price: 60 },
      "Onion Uttapam": { price: 70 },
      "Tomato Uttapam": { price: 70 },
      "Onion Tomato Uttapam": { price: 80 },
      "Onion Tomato Cheese Uttapam": { price: 100 },
      "Paneer Uttapam": { price: 100 },
      "Paneer Cheese Uttapam": { price: 120 },
      "Mix Uttapam": { price: 130 }
    },
  
    Dosa: {
      "Plain Dosa": { price: 40 },
      "Masala Dosa": { price: 50 },
      "Cutting Dosa": { price: 60 },
      "Schezwan Dosa": { price: 70 },
      "Onion Dosa": { price: 70 },
      "Plain Rava Dosa": { price: 70 },
      "Tappi Masala Dosa": { price: 70 },
      "Rava Masala Dosa": { price: 80 },
      "Peri Peri Masala Dosa": { price: 80 },
      "Paneer Dosa": { price: 80 },
      "Schezwan Cheese Dosa": { price: 90 },
      "Butter Paneer Dosa": { price: 90 },
      "Cheese Paneer Dosa": { price: 100 },
      "Ghee Dosa": { price: 100 }
    },
  
    "Veg Soup": {
      "Veg Manchow Soup": { price: 80 },
      "Veg Hot & Sour Soup": { price: 80 },
      "Veg Sweet Corn Soup": { price: 100 }
    },
  
    Noodles: {
      "Veg Noodles": { half: 60, full: 90 },
      "Manchurian Noodles": { half: 70, full: 120 },
      "Paneer Noodles": { half: 80, full: 130 },
      "Schezwan Noodles": { half: 70, full: 100 },
      "Paneer Schezwan Noodles": { half: 80, full: 140 },
      "Manchurian Schezwan Noodles": { half: 70, full: 140 },
      "Manchurian Hakka Noodles": { half: 80, full: 140 },
      "Hakka Noodles": { half: 70, full: 100 },
      "Paneer Hakka Noodles": { half: 80, full: 160 }
    },
  
    Rice: {
      "Manchurian Rice": { half: 70, full: 120 },
      "Veg Fried Rice": { half: 60, full: 100 },
      "Paneer Fried Rice": { half: 80, full: 140 },
      "Schezwan Fried Rice": { half: 70, full: 120 },
      "Manchurian Schezwan Rice": { half: 70, full: 130 },
      "Paneer Schezwan Rice": { price: 140 },
      "Garlic Fried Rice": { price: 120 },
      "Cocktail Veg": { half: 80, full: 150 }
    },
  
    Manchurian: {
      "Manchurian Gravy": { half: 60, full: 100 },
      "Manchurian Dry": { half: 60, full: 100 },
      "Manchurian Schezwan": { price: 120 },
      "Chilli Paneer": { half: 80, full: 150 },
      "Chilli Potato": { half: 70, full: 130 },
      "Crispy Veg": { half: 80, full: 150 }
    },
  
    "Non-Veg": {
      "Chicken Lolipop": { half: 100, full: 200 },
      "Chicken Noodles": { half: 80, full: 150 },
      "Chicken Manchurian Noodles": { half: 100, full: 180 },
      "Chicken Schezwan Noodles": { half: 90, full: 160 },
      "Chicken Hakka Noodles": { half: 100, full: 180 },
      "Chilli Chicken": { price: 180 },
      "Chicken Rice": { half: 80, full: 140 },
      "Chicken Schezwan Rice": { half: 90, full: 160 },
      "Egg Rice": { half: 70, full: 120 },
      "Egg Chicken Fried Rice": { half: 100, full: 180 },
      "Omelette": { price: 40 },
      "Bread Omelette": { price: 50 }
    },
  
    Rolls: {
      "Veg Roll": { price: 40 },
      "Manchurian Roll": { price: 60 },
      "Egg Roll": { price: 60 },
      "Chicken Roll": { price: 80 }
    }
  
  };
  
  export default menuData;
  