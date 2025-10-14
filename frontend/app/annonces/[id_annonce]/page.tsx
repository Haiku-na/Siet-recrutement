"use client"
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../api";
import toast from "react-hot-toast";
import Link from "next/link";

type Annonce = {
  id_annonce: string;
  id_entreprise: string;
  id_recruteur : string;
  cp_annonce: string;
  ville_annonce: string;
  type_contrat: string;
  salaire: string;
  avantage: string;
  titre_poste: string;
  descrip_annonce: string;
  date_publication: string;
};



type Candidature = {
    id_candidature : string;
    id_annonce  : string;
    id_user  : string;
    date : string; 
    message  : string; 
    nom_user : string; 
    prenom_user : string; 
    tel_user : string; 
    email_user : string; 
}

export default function PageAnnonce() {
  const {id_annonce} = useParams(); 
  const [annonce, setAnnonce] = useState<Annonce | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).replace(",", "");
  };

  useEffect(() => {
    const fetchAnnonce = async () => {
      try {
        const res = await api.get<Annonce>(`annonce/${id_annonce}/`);
        setAnnonce(res.data);
      } catch (error) {
        console.error("Erreur chargement annonce", error);
        toast.error("Erreur chargement annonce");
      }
    };
    fetchAnnonce();
  }, [id_annonce]);

  if (!annonce) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="flex justify-center items-center min-h-screen">
     COUCOU
    </div>
  );
}
