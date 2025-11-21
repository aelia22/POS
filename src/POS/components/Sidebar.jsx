import React from 'react';
import { Grid3x3, LineChart, Settings, LogOut } from 'lucide-react';

export default function Sidebar ({ activePage = 'POS'}) {
        
    const navItems = [
        {icon: Grid3x3, label: 'POS'},
        {icon: LineChart, label: 'Records'},
        {icon: Settings, label: 'Settings'},
        {icon: LogOut, label: 'LogOut'},
    ];

    return (
        <div className="w-48 bg-white text-green-600 h-screen p-3 space-y-2">
            {navItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activePage === item.label;

                return (
                    <div key={idx}
                    className={`rounded-lg p-4 flex items-center gap-3 cursor-pointer ${
                        isActive
                        ? 'bg-green-100 text-green-600'
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                    >
                        <Icon size={24} />
                        <span className="font-semibold">{item.label}</span> 
                    </div>
                );
            })}

        </div>
    )
}