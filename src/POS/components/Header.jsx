import React from 'react';
import { User } from 'lucide-react';

export default function Header ({ title = "Food Paradise: Cashier", showBranch = false }) {
    return (
        <div className="bg-green-700 text-white px-8 p-3 flex items-center justify-between w-full">
            <h1 className="text-2xl font-bold">{title}</h1>
            {showBranch ? (
                <div className="text-center">
                    <p className="text-sm font-semibold">Branch: Downtown</p>
                </div>
            ) : (
                <div className="text-center">
                    <p className="text-sm font-semibold">Friday, October 31, 2025</p>
                    <p className="text-sm"> 10 : 15 AM</p>
                </div>
            )}

            <div className="flex items-center gap-3">
                <span className="font-semibold">
                    {showBranch ? "12:30 PM" : ""} {showBranch ? "Cashier: Maria" : "Cashier Username"}
                </span>

                <div className="bg-white text-green-600 rounded-full p-2">
                    <User size ={24} />
                </div>
            </div>
        </div>
    )
}