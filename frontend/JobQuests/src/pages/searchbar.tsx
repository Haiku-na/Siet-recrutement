import React from "react";
import "./Bonjour.css";

import { useState } from 'react';

function Searchbar() {
    const [query, setQuery] = useState('');

    const handleSearch = () => {
        console.log('Recherche lancée pour :', query);
    };

    return (
        <div className="Sbar flex items-center gap-2">
            <input
                type="text"
                placeholder="Intitulé de poste..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
            />
            <button
                onClick={handleSearch}
                className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600"
            > Rechercher
            </button>
        </div>
    );
}


export default Searchbar