import React from "react";
import Link from "next/link";

function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <div className="text-4xl font-bold flex items-center gap-2">
          <img src="/bouclier.webp" className="img1" alt="logo" />
          QuestJobs
        </div>
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:text-gray-300">Accueil</Link>
          </li>
          <li>
            <Link href="/connexion" className="hover:text-gray-300">Connexion</Link>
          </li>
          <li>
            <Link href="/annonces" className="hover:text-gray-300">Offres</Link>
          </li>
          <li>
            <Link href="/publier" className="hover:text-gray-300">Publier une offre d'emploi</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
