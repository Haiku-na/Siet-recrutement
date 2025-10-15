"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import Link from "next/link";

type Annonce = {
  id_annonce: string;
  id_entreprise: string;
  id_recruteur: string;
  titre_poste: string;
  ville_annonce: string;
  cp_annonce: string;
};

type Utilisateur = {
  id_user: string;
  employeur_user: number;
};

export default function MesAnnonces() {
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);

  const getCurrentUser = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  };

  const getAnnonces = async (currentUser: Utilisateur) => {
    try {
      const res = await api.get<Annonce[]>("annonce/");
      if (currentUser.employeur_user === 1) {
        const filtered = res.data.filter(a => a.id_recruteur === currentUser.id_user);
        setAnnonces(filtered);
      }
    } catch (error) {
      console.error("Erreur chargement annonces", error);
      toast.error("Erreur chargement annonces");
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      getAnnonces(parsedUser);
    }
  }, []);

  if (!user) return <p className="text-center mt-10">Veuillez vous connecter pour accéder à vos annonces.</p>;

  return (
    <div className="min-h-screen py-8 bg-cover text-[#5c3a21]">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl mb-6 text-white text-center p-3">💼 Mes Annonces</h1>
        {annonces.length === 0 && <p className="text-center text-white">Vous n'avez encore publié aucune annonce.</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {annonces.map(a => (
            <div key={a.id_annonce} className="bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 flex flex-col">
              <h2 className="text-xl font-bold">{a.titre_poste}</h2>
              <p className="mt-2 text-sm">📍 {a.ville_annonce} ({a.cp_annonce})</p>
              <Link href={`/entreprise/${a.id_entreprise}`}>
                <button className="mt-auto px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                  Voir l'entreprise
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
