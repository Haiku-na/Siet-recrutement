import React from "react";
import "./Bonjour.css"
import { Link } from 'react-router-dom';
import Searchbar from "./searchbar";

function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <div className="text-4xl font-bold">
          <img src="/bouclier.webp" className="img1" alt="logo" />
          QuestJobs
        </div>
        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-gray-300">Accueil</Link>
          </li>
          <li>
            <Link to="/connexion" className="hover:text-gray-300">Connexion</Link>
          </li>
          <li>
            <Link to="/offres" className="hover:text-gray-300">Offres</Link>
          </li>
          <li>
            <Link to="/publier" className="hover:text-gray-300">Publier une offre d'emploi</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
