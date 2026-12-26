function getMenu() {
  // Sample prices in Indian rupees.
  return [
    {
      name: "Paneer Roll",
      description: "Spiced paneer and onions wrapped in a paratha",
      price: 149,
    },
    {
      name: "Masala Fries",
      description: "Crispy fries tossed in masala",
      price: 119,
    },
    {
      name: "Cold Coffee",
      description: "Chilled coffee blended with milk",
      price: 129,
    },
  ];
}

module.exports = { getMenu };
