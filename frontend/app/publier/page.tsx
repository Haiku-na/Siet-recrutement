"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";


type Entreprise = {
  id_entreprise: string;
  nom_entreprise: string;
  descrip_entreprise: string;
  secteur_entreprise: string;
  url_site_entreprise: string;
  logo_url_entreprise: string;
};

type Annonce = {
  id_entreprise: string;
  id_recruteur? : string;
  cp_annonce: string;
  ville_annonce: string;
  type_contrat: string;
  salaire: string;
  avantage: string;
  titre_poste: string;
  descrip_annonce: string;
};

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

export default function Publier() {
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [annonce, setAnnonce] = useState<Annonce>({
    id_entreprise: "",
    cp_annonce: "",
    ville_annonce: "",
    type_contrat: "CDI",
    salaire: "",
    avantage: "",
    titre_poste: "",
    descrip_annonce: "",
  });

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

  const getEntreprises = async () => {
    try {
      const res = await api.get<Entreprise[]>("entreprise/");
      setEntreprises(res.data);
    } catch (error) {
      console.log("Erreur chargement entreprises", error);
      toast.error("Erreur chargement entreprises");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAnnonce({ ...annonce, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
     if (!user) {
    toast.error("Utilisateur non connecté !");
    return; 
  }
    try {
      const annonceData = { ...annonce, id_recruteur: user.id_user };

      await api.post("annonce/", annonceData);
      setAnnonce({
        id_entreprise: "",
        cp_annonce: "",
        ville_annonce: "",
        type_contrat: "CDI",
        salaire: "",
        avantage: "",
        titre_poste: "",
        descrip_annonce: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la publication");
    }
  };
  
  useEffect(() => {
    getCurrentUser();
    getEntreprises();
  }, []);

  if (!user) return (
    <p className="text-2xl font-bold text-center text-white ">Chargement...</p>
  );
  if (user.employeur_user !== 1) return (
    <p className="text-2xl font-bold text-center text-white mb-4">Seuls les recruteurs peuvent publier une annonce.</p>
  );
  return (
    <div className="flex justify-center items-center min-h-screen">
      <form onSubmit={handleSubmit} className="bg-[#f4e8d8] shadow-lg rounded-xl p-8 border-4 border-amber-900/30 w-full max-w-2xl flex flex-col gap-4 mt-3">
        <h2 className="text-2xl font-bold text-center text-amber-900 mb-4">Publier une quête</h2>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Titre du poste</label>
          <input type="text" name="titre_poste" value={annonce.titre_poste} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Entreprise</label>
          <select name="id_entreprise" value={annonce.id_entreprise} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:ring-2 focus:ring-amber-700">
            <option value="">-- Choisir une entreprise --</option>
            {entreprises.map((ent) => (
              <option key={ent.id_entreprise} value={ent.id_entreprise}>{ent.nom_entreprise}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-amber-900">Code Postal</label>
            <input type="text" name="cp_annonce" value={annonce.cp_annonce} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-amber-900">Ville</label>
            <input type="text" name="ville_annonce" value={annonce.ville_annonce} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Description</label>
          <textarea name="descrip_annonce" value={annonce.descrip_annonce} onChange={handleChange} rows={4} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Type de contrat</label>
          <select name="type_contrat" value={annonce.type_contrat} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700">
            <option value="CDD">CDD</option>
            <option value="CDI">CDI</option>
            <option value="CFA">Contrat d’apprentissage / Alternance</option>
            <option value="Stage">Stage</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-amber-900">Salaire</label>
            <input type="text" name="salaire" value={annonce.salaire} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-amber-900">Avantages</label>
            <input type="text" name="avantage" value={annonce.avantage} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
          </div>
        </div>

        <button type="submit" className="mt-4 bg-amber-800 hover:bg-amber-700 text-white font-semibold rounded-lg p-3 transition duration-300">Créer l’annonce</button>
      </form>
    </div>
  );
}
