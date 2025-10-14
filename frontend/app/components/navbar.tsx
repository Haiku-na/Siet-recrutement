"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import Link from "next/link";
import React from "react";

type Utilisateur = {
  id_user: string;
  nom_user: string,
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
}






export default function Navbar() {
  const [user, setUser] = useState<Utilisateur | null>(null);
  const getCurrentUser = async () => {
    try {
      const res = await api.get<Utilisateur>("utilisateur/b8db9ca3-031b-4c20-a7c4-90b80b8dea7a/");
      setUser(res.data);
    } catch (error) {
      console.error("Erreur récupération utilisateur", error);
      toast.error("Impossible de récupérer l'utilisateur");
    }
  };
  useEffect(() => {

    getCurrentUser();
  }, []);

  if (!user) return (
    <p className="text-2xl font-bold text-center text-white ">Chargement...</p>
  );
  if (user.employeur_user == 1) return (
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
            <Link href="/annonces" className="hover:text-gray-300">Quêtes</Link>
          </li>
          <li>
            <Link href="/" className="hover:text-gray-300">Mes quêtes</Link>
          </li>
          <li>
            <Link href="/publier" className="hover:text-gray-300">Publier une quête</Link>
          </li>
          <li>
            <Link href="/connexion" className="hover:text-gray-300">Connexion</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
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
            <Link href="/annonces" className="hover:text-gray-300">Offres</Link>
          </li>
          <li>
            <Link href="/candidature" className="hover:text-gray-300">Mes candidatures</Link>
          </li>
          <li>
            <Link href="/connexion" className="hover:text-gray-300">Connexion</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

