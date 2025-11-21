import React from "react";

export default function POSCashier() {
    const items = [
        { name: 'Spaghetti', price: 75.00 },
        { name: 'Iced tea', price: 45.00 },
        { name: 'Beef burger', price: 65.00 },
        { name: 'Chicken', price: 110.00 },
        { name: 'Halo-Halo', price: 75.00 },
        { name: 'Fries', price: 50.00 },
        { name: 'Burger steak', price: 75.00 },
        { name: 'Cola (liter)', price: 50.00 },
        { name: 'Coffee', price: 55.00 },
  ];

  const receipt = [
    { item: 'Spaghetti', qty: 1, price: 75 },
    { item: 'Iced Tea', qty: 1, price: 45 },
    { item: 'Beef Burger', qty: 1, price: 65 },
    { item: 'Fries', qty: 1, price: 50 },
  ];

  return (

  <div className="flex-1 flex gap-3">
    <div className="flex-1 bg-white rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Point of Sale</h2>

        <div className="flex gap-4 mb-6 border-b">
            <button className="pb-2 font-semibold text-black border-b-2 border-green-600">All</button>
            <button className="pb-2 text-gray-600 hover:text-black">Meals</button>
            <button className="pb-2 text-gray-600 hover:text-black">Drinks</button>
            <button className="pb-2 text-gray-600 hover:text-black">Dessert</button>
            <button className="pb-2 text-gray-600 hover:text-black">Add-ons</button>
        </div>

        <div className="grid grid-cols-3 gap-4">
            {items.map((items, idx) => (
                <div key={idx} className="bg-gray-100 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-200">
                    <div className="bg-gray-300 h-24 rounded mb-3 flex items-center justify-center text-gray-600 text-sm">
                        Image
                    </div>
                    <p className="font-semibold text-gray-800 mb-1">{items.name}</p>
                    <p className="text-green-600 font-bold">₱ {items.price.toFixed(2)}</p>
                </div>
            ))}
        </div>
    </div>

    <div className="space-y-3 mb-4 pb-4 border-b">
        {receipt.map((items, idx) => (
            <div key={idx} className="flex justify-between text-sm">
                <span>{items.qty}x {items.item}</span>
                <span className="font-semibold">₱ {items.price}</span>
            </div>
        ))}
    </div>

    <div className="space-y-2 text-sm mb-6">
        <div className="flex justify-between">
            <span className="font-semibold">₱ 235</span>
        </div>

        <div className="flex justify-between">
            <span>No Discount Applied</span>
        </div>
        <div className="flex justify-between font-bold text-base pt-2 border-t">
            <span>Total</span>
            <span>₱ 235</span>
        </div>
        <div className="flex justify-between text-sm">
            <span>Given Amount</span>
            <span className="font-semibold">₱ 250</span>
        </div>
        <div className="flex justify-between text-sm">
            <span>Change</span>
            <span className="font-semibold">₱ 15</span>
        </div>
    </div>

    <div className="space-y-2">
        <button className="w-full bg-green-600 text-white font bold py-2 rounded-lg">
            Checkout
        </button>
        <button className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-2 rounded-lg">
            Cancel
        </button>
        </div>
    </div>
  )
}