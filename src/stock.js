function stockList() {
  return [
    {
      id: 1,
      name: "Paneer Roll",
      description: "Spiced paneer and onions wrapped in a paratha",
      price: 149,
      stock: 50,
    },
    {
      id: 2,
      name: "Masala Fries",
      description: "Crispy fries tossed in masala",
      price: 119,
      stock: 100,
    },
    {
      id: 3,
      name: "Cold Coffee",
      description: "Chilled coffee blended with milk",
      price: 129,
      stock: 75,
    },
  ];
}

module.exports = { stockList };
