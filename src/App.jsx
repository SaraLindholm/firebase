import { useEffect, useState } from "react";

import "./App.css";
import { Auth } from "./components/auth";
import { db } from "./firebase/firebase";
import { getDocs, collection, addDoc } from "firebase/firestore";

function App() {
  const [shoppingList, setShoppingList] = useState([]);

  //State for shopplinglist
  const [newShoppingItem, setNewShoppingItem] = useState("");
  const [newShoppingQuantity, setNewShoppingQuantity] = useState(1);
  const [newShoppingCommment, setNewShoppingComment] = useState("");
  const [newShoppingChecked, setNewShoppingChecked] = useState(false);

  const shoppingCollectionRef = collection(db, "shoppinglist");

  useEffect(() => {
    const getShoppingList = async () => {
      try {
        const data = await getDocs(shoppingCollectionRef);
        const filteredData = data.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
        setShoppingList(filteredData);
        console.log("shopplinglistan:", filteredData);
      } catch (err) {
        console.error(err);
      }
    };
    getShoppingList();
  }, []);

  const onSubmitShopping = async () => {
    try {
      await addDoc(shoppingCollectionRef, {
        item: newShoppingItem,
        quantity: newShoppingQuantity,
        comment: newShoppingCommment,
        checked: newShoppingChecked,
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div>
        <h1>Min Firebase App 🔥</h1>
        <h2>Nu kör vi!!</h2>
        <Auth />

        <div>
          <input
            placeholder="Produkt"
            onChange={(e) => setNewShoppingItem(e.target.value)}
          />
          <input
            type="number"
            placeholder="Hur många varor"
            onChange={(e) => setNewShoppingQuantity(Number(e.target.value))}
          />
          <input
            placeholder="Eventuell kommentar"
            onChange={(e) => setNewShoppingComment(e.target.value)}
          />
          <input
            type="checkbox"
            checked={newShoppingChecked}
            onChange={(e) => setNewShoppingChecked(e.target.checked)}
          />
          <label>Låt rutan vara checkad</label>
          <button onClick={onSubmitShopping}>Lägg till vara i listan</button>
        </div>

        <h1>Shoppinglistan:</h1>
        {shoppingList.map((shopping) => (
          <div key={shopping.id} style={{ backgroundColor: "#EBEBEB" }}>
            <h4
              style={{
                textDecoration: shopping.checked ? "line-through" : "none",
              }}
            >
              {shopping.quantity}st {shopping.item}
            </h4>
            {shopping.comment && <p>Kommentar: {shopping.comment}</p>}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
