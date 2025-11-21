import React, { useState } from 'react';

export function Login ({username, setUsername, password, setPassword }) {
    return (
    <div className="w-full max-w-md bg-green-600 rounded-lg p-8">
        <div className="bg-white rounded-lg p-8 text-center">
            <h1 className="text-2xl font-bold text-black mb-2"> Cashier Login </h1>
            <p className="text-gray-700  text-sm mb-6"> Hello there! Please input your username <br /> 
            and password to login
            </p>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-left font-semibold text-gray-800 mb-2">
                        Username
                    </label>
                    <input 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-gray-300 border-none rounded px-4 py-4 focus:outline-none"
                    />
                    </div>
                    
                    <div>
                        <label className="block text-left font-semibold text-gray-800 mb-2">
                            Passkey
                        </label>
                        <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-gray-300 border-none rounded px-4 py-2 focus:outline-none"
                        />
                    </div>

                    <button className="mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-8 rounded-full">
                        Login 
                    </button>
                </div>
            </div>
        </div>
    )
}