import { useState, useEffect } from "react";

function ItemInput({ items, onAddItem, editingIndex, onUpdateItem }) {
  const [item, setItem] = useState("");

  // Jab editingIndex badle, input mein wo purana text aa jaye
  useEffect(() => {
    if (editingIndex !== null) {
      setItem(items[editingIndex]);
    }
  }, [editingIndex, items]);

  // Ye function decide karega ki add karna hai ya update
  const handleAction = () => {
    if (item.trim() === "") return; // Khali input handle karne ke liye

    if (editingIndex !== null) {
      onUpdateItem(item);
    } else {
      onAddItem(item);
    }

    setItem(""); // Kaam hone ke baad input clear
  };

  return (
    <div className="w-full flex flex-col sm:flex-row gap-3 items-center">
      <div className="relative w-full group">
        <input
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAction(); // Enter dabane par action
          }}
          id="item-input"
          placeholder=" "
          className="peer w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 text-base outline-none transition-all focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:bg-white"
        />

        <label
          htmlFor="item-input"
          className="font-caveat absolute left-3 px-1 transition-all text-2xl duration-200 pointer-events-none bg-white/0 top-1/2 -translate-y-1/2 text-base text-gray-500 peer-focus:-translate-y-[2.3rem] peer-focus:text-2xl peer-focus:text-blue-600 peer-focus:bg-white peer-not-placeholder-shown:-translate-y-[2.3rem] peer-not-placeholder-shown:text-2xl peer-not-placeholder-shown:bg-white rounded-xl"
        >
          {editingIndex !== null ? "Editing wish..." : "Enter your wish item"}
        </label>
      </div>

      <button
        onClick={handleAction} // Button click par action
        className={`w-full sm:w-auto shrink-0 rounded-xl px-8 py-3 text-base font-semibold text-white transition-all active:scale-95 shadow-md 
          ${editingIndex !== null ? "bg-green-600 hover:bg-green-700" : "bg-[#0047AB] hover:bg-blue-800"}`}
      >
        {/* Yahan text change ho raha hai */}
        {editingIndex !== null ? "Update Wishlist" : "Add to Wishlist"}
      </button>
    </div>
  );
}

export default ItemInput;