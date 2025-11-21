import React from "react";
import { Search } from "lucide-react";

export default function ParadisePOS ({ searchTerm, setSearchTerm }) {
    const  items =[
        { name: 'Beef Burger', price: 120},
        { name: 'Spaghetti', price: 150},
        { name: 'Iced Tea', price: 45},
        { name: 'Chocolate Cake', price: 100},
        { name: 'Chocolate Cake', price: 100},
    ];

    return (
        <div className="bg-white rounded-lg p-4">
            <h2 className="text-xl font-bold mb-4">Point of Sale</h2>
            
            <div className="flex gap-8 mb-6 border-b-2 border-gray-200">
                <button className="pb-4 font-semibold text-black border-b-2 border-black">All</button>
                <button className="pb-4 text-gray-600 hover:text-black">Meals</button>
                <button className="pb-4 text-gray-600 hover:text-black">Drinks</button>
                <button className="pb-4 text-gray-600 hover:text-black">Desserts</button>
                <button className="pb-4 text-gray-600 hover:text-black">Add-ons</button>
            </div>

            <div className="flex gap-6">
                <div className="flex-1">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                        {items.map((item, idx) => (
                            <div key={idx} className="bg-gray-100 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-200">
                                <div className="bg-gray-300 h-24 rounded mb-3 flex items-center justify-center text-gray-600 text-sm">
                                    Image
                                </div>
                                <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
                                <p className="text-green-600 font-bold">₱ {item.price}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center border border-gray-300 rounded-lg p-2">
                        <Search size={18} className="text-gray-400 mr-2" />
                        <input 
                            type="text"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 outline-none text-gray-700"
                        />
                    </div>
                </div>

                <div className="w-80 bg-gray-50 rounded-lg p-6 flex-shrink-0">
                    <h2 className="text-xl font-bold mb-6">Order #1023</h2> 

                    <div className="space-y-3 mb-6 pb-6 border-b-2 border-gray-200">
                        <div className="flex justify-between">
                            <span className="font-semibold">1x Spaghetti</span>
                            <span className="font-semibold">₱ 150</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="font-semibold">2x Iced Tea</span>
                            <span className="font-semibold">₱ 90</span>
                        </div>
                    </div>

                    <div className="space-y-2 text-sm mb-6">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span className="font-semibold">₱ 240</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Discount (10%)</span>
                            <span className="font-semibold">-₱ 24</span>
                        </div>
                        <div className="flex justify-between">
                            <span>VAT (12%)</span>
                            <span className="font-semibold">₱ 26.40</span>
                        </div>
                    </div>

                    <div className="flex justify-between font-bold text-lg mb-6 pb-6 border-b-2 border-gray-200">
                        <span>Total</span>
                        <span>₱ 242.40</span>
                    </div>

                    <div className="flex gap-2">
                        <button className="flex-1 bg-white text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-100 border border-gray-300">
                            Cancel
                        </button>

                        <button className="flex-1 bg-white text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-100 border border-gray-300">
                            Hold
                        </button>

                        <button className="flex-1 bg-red-600 text-white font-bold py-2 rounded-lg hover:bg-red-700">
                            <div className="text-xs">Checkout</div>
                            <div className="text-sm">₱ 242.40</div>
                        </button>
                    </div>
                </div> 
            </div>
        </div>
    )
}