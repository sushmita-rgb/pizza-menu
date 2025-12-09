import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const dessertData = [
  {
    name: "Chocolate Lava Cake",
    ingredients: "Warm chocolate cake with molten chocolate center",
    price: 8,
    photoName: "desserts/lava-cake.jpg",
    soldOut: false,
  },
  {
    name: "Classic Tiramisu",
    ingredients: "Coffee-soaked ladyfingers, mascarpone cream, cocoa",
    price: 10,
    photoName: "desserts/tiramisu.webp",
    soldOut: false,
  },
  {
    name: "Strawberry Cheesecake",
    ingredients: "Cream cheese, biscuit base, fresh strawberry topping",
    price: 12,
    photoName: "desserts/cheesecake.webp",
    soldOut: false,
  },
  {
    name: "Chocolate Brownie Sundae",
    ingredients: "Chocolate brownie served with vanilla ice cream",
    price: 9,
    photoName: "desserts/brownie-sundae.webp",
    soldOut: false,
  },
  {
    name: "Old Fashioned Sundae",
    ingredients: "Vanilla ice cream, chocolate syrup, nuts and cherry",
    price: 7,
    photoName: "desserts/sundae.webp",
    soldOut: true,
  },
  {
    name: "Caramel Banana Pancake",
    ingredients: "Fluffy pancakes topped with caramel sauce and banana",
    price: 11,
    photoName: "desserts/pancake.webp",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Fast React Desserts Co.</h1>
    </header>
  );
}

function Menu() {
  const desserts = dessertData;
  const numDesserts = desserts.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>

      {numDesserts > 0 ? (
        <>
          <p>
            Delicious handmade desserts. 6 sweet dishes to choose from. Fresh,
            creamy and baked daily.
          </p>

          <ul className="desserts">
            {desserts.map((dessert) => (
              <Dessert dessertObj={dessert} key={dessert.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>We're still working on our menu. Please come back later :)</p>
      )}
    </main>
  );
}

function Dessert({ dessertObj }) {
  return (
    <li className={`dessert ${dessertObj.soldOut ? "sold-out" : ""}`}>
      <img src={dessertObj.photoName} alt={dessertObj.name} />
      <div>
        <h3>{dessertObj.name}</h3>
        <p>{dessertObj.ingredients}</p>
        <span>{dessertObj.soldOut ? "SOLD OUT" : `$${dessertObj.price}`}</span>
      </div>
    </li>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closeHour={closeHour} openHour={openHour} />
      ) : (
        <p>
          We're happy to welcome you between {openHour}:00 and {closeHour}:00.
        </p>
      )}
    </footer>
  );
}

function Order({ closeHour, openHour }) {
  return (
    <div className="order">
      <p>
        We're open from {openHour}:00 to {closeHour}:00. Come visit us or order
        online.
      </p>
      <button className="btn">Order</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
