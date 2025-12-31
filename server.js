const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>🍽️ DK Restaurant</h1>
    <h2>Veg Menu</h2>
    <ul>
      <li>Paneer Butter Masala</li>
      <li>Veg Biryani</li>
      <li>Masala Dosa</li>
    </ul>

    <h2>Non-Veg Menu</h2>
    <ul>
      <li>Chicken Biryani</li>
      <li>Mutton Curry</li>
      <li>Fish Fry</li>
    </ul>

    <button onclick="alert('Order placed successfully!')">
      Purchase
    </button>
  `);
});

app.listen(3000, () => {
  console.log('DK Restaurant running on port 3000');
});
