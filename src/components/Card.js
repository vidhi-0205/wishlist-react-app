import ItemInput from "./ItemInput";
import ItemList from "./ItemList";

function Card({items,editingIndex,onAddItem , onDeleteItem ,onEditItem , onUpdateItem}) {
    return (
        <div className="
            min-h-[400px]
            /* Fix 1: Better width for responsiveness */
            w-[95%] max-w-2xl 
            mx-auto mt-10
            p-8
            rounded-3xl
            bg-white/30
            backdrop-blur-xl
            border border-white/40
            shadow-2xl
            /* Fix 2: Remove 'text-center' from here so it doesn't break the Input Label */
        ">
            {/* Fix 3: Apply centering only to the Heading */}
            <h1 className="font-caveat text-5xl md:text-7xl text-blue-950 text-center mb-10 font-bold">
                My Christmas List

            </h1>
            
            <ItemInput onAddItem={onAddItem} onUpdateItem={onUpdateItem}
            items={items}
            editingIndex={editingIndex}
            />

            {items.length>0 &&(
                <ItemList 
                items={items}
                onDeleteItem={onDeleteItem}
                onEditItem={onEditItem}
                />
            )}
        
        </div>
    )
}
export default Card;