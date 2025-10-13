"use client"
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../api";
import toast from "react-hot-toast";

type Entreprise = {
  id_entreprise: string;
  nom_entreprise: string;
  descrip_entreprise: string;
  secteur_entreprise: string;
  url_site_entreprise: string;
  logo_url_entreprise: string;
};
export default function PageEntreprise() {
  const { id_entreprise } = useParams();
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);

  useEffect(() => {
    const fetchEntreprise = async () => {
      try {
        const res = await api.get<Entreprise>(`entreprise/${id_entreprise}/`);
        setEntreprise(res.data);
      } catch (error) {
        console.error("Erreur chargement entreprise", error);
        toast.error("Erreur chargement entreprise");
      }
    };
    fetchEntreprise();
  }, [id_entreprise]);

  if (!entreprise) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="min-h-screen bg-cover text-[#5c3a21] p-8">
      <div className="max-w-3xl mx-auto bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 shadow-lg">
        <img src={entreprise.logo_url_entreprise} alt={entreprise.nom_entreprise} className="w-24 h-24 rounded-full mx-auto mb-4"/>
        <h1 className="text-3xl font-bold text-center mb-2">
          🏰 {entreprise.nom_entreprise}
        </h1>
        <p className="text-center text-sm italic mb-4">
          Secteur : {entreprise.secteur_entreprise}
        </p>
        <p className="whitespace-pre-wrap mb-6">
          {entreprise.descrip_entreprise}
        </p>
        {entreprise.url_site_entreprise && (
          <a href={entreprise.url_site_entreprise} target="_blank" rel="noopener noreferrer" className="block text-center text-blue-700 hover:underline" >
            🌐 Visiter le site officiel
          </a>
        )}
      </div>
    </div>
  );
}
