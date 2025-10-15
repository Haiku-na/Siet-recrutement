"use client";
import { useEffect, useState } from "react";
import api from "../api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

type Utilisateur = {
  id_user: string;
  nom_user: string;
  prenom_user: string;
  mail_user: string;
  tel_user: string;
  adresse_user: string;
  cp_user: string;
  pays_user: string;
  employeur_user: number;
  mdp_user: string;
  cv: string;
  id_entreprise: string;
};

export default function Navbar() {
  const [user, setUser] = useState<Utilisateur | null>(null);
  const router = useRouter();

 const getCurrentUser = () => {
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      console.warn("Aucun utilisateur connecté trouvé dans le localStorage.");
      setUser(null);
    }
  } catch (error) {
    console.error("Erreur récupération utilisateur depuis le localStorage", error);
  }
};


  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/connexion");
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      getCurrentUser();
    }
  }, []);

  return (
    <div>
      <nav className="navbar">
        <div className="text-4xl font-bold flex items-center gap-2">
          <img src="/bouclier.webp" className="img1" alt="logo" />
          QuestJobs
        </div>
        <ul className="flex gap-6">
          <li><Link href="/" className="hover:text-gray-300">Accueil</Link></li>
          {user?.employeur_user === 1 ? (
            <>
              <li><Link href="/annonces" className="hover:text-gray-300">Quêtes</Link></li>
              <li><Link href="/entreprise" className="hover:text-gray-300">Mes quêtes</Link></li>
              <li><Link href="/publier" className="hover:text-gray-300">Publier une quête</Link></li>
            </>
          ) : user ? (
            <>
              <li><Link href="/annonces" className="hover:text-gray-300">Offres</Link></li>
              <li><Link href="/candidature" className="hover:text-gray-300">Mes candidatures</Link></li>
            </>
          ) : null}
          {!user && (
            <li><Link href="/connexion" className="hover:text-gray-300">Connexion</Link></li>
          )}
          {user && (
            <li>
              <button onClick={handleLogout} className="hover:text-gray-300">
                Déconnexion
              </button>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
