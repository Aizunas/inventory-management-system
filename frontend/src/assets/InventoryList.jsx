 import React from "react";

 function InventoryList() {
    const items = [
        {id: 1, name: "Pen", quantity: 23},
        {id: 2, name: "Paper", quantity: 50},
        {id: 3, name: "Rubber", quantity: 15},


    ];

    return (
        <div>
            <h2>Inventory Items</h2>
            <ul>
                {items.map(item => (
                    <li key={item.id}>
                        {item.name} - Quantity: {item.quantity}
                    </li>
                ))}
            </ul>
        </div>
    );
 }

 export default InventoryList;