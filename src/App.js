import Card from './components/Card';
import backgroundImage from './images/wishlist-background.jpg';
import SnowFall from './components/SnowFall';
import './index.css';
import { useState , useEffect } from 'react';

function normalizeText(text) {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

function App() {
  const myStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh', // H capital kiya
    width: '100vw',
    position: 'relative'
  };

  const [items, setItems] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  function handleAddItems(newItem) {
    const trimmedItem = newItem.trim();
    if (trimmedItem === "") return;

    const isDuplicate = items.some(
      (item) => item.toLowerCase() === trimmedItem.toLowerCase()
    );

    if (isDuplicate) {
        alert("Item already exists!");
        return;
    }

    setItems((prevItems) => [...prevItems, trimmedItem]);
  }

  function handleDeleteItem(indexToDelete) {
    const updatedItems = items.filter((_, index) => index !== indexToDelete);
    setItems(updatedItems);
    if (editingIndex === indexToDelete) setEditingIndex(null);
  }

  function handleEditItem(index) {
    setEditingIndex(index);
  }

  // FIX: Parameter ka naam 'updatedText' rakha
  function handleUpdateItem(updatedText) {
    const normalizedUpdated = normalizeText(updatedText);
    if (normalizedUpdated === "") return;

    const isDuplicate = items.some(
      (item, index) =>
        normalizeText(item) === normalizedUpdated && index !== editingIndex
    );

    if (isDuplicate) {
        alert("This item already exists in your list!");
        return;
    }

    // FIX: Naya array banaya 'newItems' ke naam se
    const newItems = [...items];
    newItems[editingIndex] = updatedText.trim(); // Parameter string ko trim kiya

    setItems(newItems);
    setEditingIndex(null); // Edit mode band kiya
  }

  //load from local storage
  useEffect(()=>{
    const storedItems=localStorage.getItem("wishlistItems");
    if(storedItems){
      setItems(JSON.parse(storedItems));
    }
  },[]);

  //save to local storage
  useEffect(()=>{
    localStorage.setItem("wishlistItems",JSON.stringify(items));
  },[items]);

  return (
    <div style={myStyle} className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 z-20 pointer-events-none">
        <SnowFall />
      </div>

      <div className="absolute inset-0 bg-white/20 backdrop-blur-md z-10"></div>

      <div className="relative z-30 min-h-screen flex items-center justify-center">
        <Card 
          items={items}
          editingIndex={editingIndex} // FIX: Ye prop pass karna zaruri tha
          onAddItem={handleAddItems}
          onDeleteItem={handleDeleteItem}
          onEditItem={handleEditItem}
          onUpdateItem={handleUpdateItem}
        />
      </div>
    </div>
  );
}

export default App;