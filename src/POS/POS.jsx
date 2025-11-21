import React, { useState } from "react";

import Header from './components/Header';
import Sidebar from "./components/Sidebar";
import Records from "./components/Records";
import Settings from "./components/Settings";
import ParadisePOS from "./components/ParadisePOS";


export default function App() {
    

  const [activePage, setActivePage] = useState("POS")

  const [searchTerm, setSearchTerm] = useState ('');
  
  return (
    <div className="min-h-screen bg-white">

        <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 z-40"> 
          <Sidebar activePage={activePage} setActivePage={setActivePage} />
        </div>

        <div className="fixed top-0 left-0 w-full z-50">
            <Header />
        </div> 

        <div className="pl-64 pt-16">
            {activePage === "POS" && (
            <ParadisePOS  
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            />
            )}

            {activePage === "Records" && <Records />}

            {activePage === "Settings" && <Settings />}
        </div>
      </div>
  );
}
