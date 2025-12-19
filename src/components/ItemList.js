function ItemList({ items, onDeleteItem ,editingIndex, onEditItem }){
    return(
        <ul className="mt-6 space-y-3">
            {items.map((item,index) =>(
                <li
                key={index}
                className="
                flex
                items-center
                justify-between
                font-caveat
                md:text-4xl
                text-2xl
                px-4
                py-3
                text-blue-950
                "
                >
                    <span>🎁{item}</span>
                    <div className="flex gap-3">
                    <button onClick={()=>onEditItem(index)}
                    className="rounded-2xl hover:bg-gray-500 hover:shadow-2xl backdrop-blur-sm active:scale-95 p-1 md:text-2xl text-xl"
                    >🖋️</button>

                    <button
                    onClick={()=>onDeleteItem(index)}
                    className="rounded-2xl hover:bg-gray-500 hover:shadow-2xl backdrop-blur-sm active:scale-95 p-1 md:text-2xl text-xl"
                    >❌</button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
export default ItemList;