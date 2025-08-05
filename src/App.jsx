import "./App.css";
import Logo from "./Components/Logo";
import Stats from "./Components/Stats";
import PackingList from "./Components/PackingList";
import From from "./Components/From";
import { useEffect, useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [packedItems, setPackedItems] = useState(0);

  function addItem(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  function clearList() {
    setItems([]);
  }

  function removeItem(itemId) {
    const updatedItemList = items.filter((item) => item.id !== itemId);
    setItems(updatedItemList);
  }

  function togglePacked(itemId) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function sortItemsByPacked() {
    const packedItems = items.filter((item) => item.packed);
    const unpackedItems = items.filter((item) => !item.packed);
    return [...packedItems, ...unpackedItems];
  }

  function sortItemsByQuantity() {
    return [...items].sort((a, b) => a.quantity - b.quantity);
  }

  function sortItemsByUnpacked() {
    const unpackedItems = items.filter((item) => !item.packed);
    const packedItems = items.filter((item) => item.packed);
    return [...unpackedItems, ...packedItems];
  }

  useEffect(() => {
    const packedCount = items.filter((item) => item.packed).length;
    setPackedItems(packedCount);
  }, [items]);
  console.log(items);
  return (
    <>
      <Logo />
      <From addItem={addItem} itemId={items.length + 1} />
      <PackingList
        items={items}
        clearList={clearList}
        removeItem={removeItem}
        togglePacked={togglePacked}
        sortItemsByPacked={sortItemsByPacked}
        sortItemsByQuantity={sortItemsByQuantity}
        sortItemsByUnpacked={sortItemsByUnpacked}
      />
      <Stats totalLen={items.length} packedItems={packedItems} />
    </>
  );
}

export default App;
