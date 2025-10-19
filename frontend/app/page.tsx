"use client"
import React from "react";
import Actualites from "./components/actualites";
import { useEffect, useState } from "react";
import api from "./api";
import toast from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Loader from "./components/loader";
import { Filter } from "lucide-react";


type Entreprise = {
  id_entreprise: string;
  nom_entreprise: string;
  descrip_entreprise: string;
  secteur_entreprise: string;
  url_site_entreprise: string;
  logo_url_entreprise: string;
}
type Annonce = {
  id_annonce: string;
  id_entreprise: string;
  cp_annonce: string;
  ville_annonce: string;
  type_contrat: string;
  salaire: string;
  avantage: string;
  titre_poste: string;
  descrip_annonce: string;
  date_publication: string;
}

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

type Candidature = {
  id_candidature: string;
  id_annonce: string;
  id_user: string;
  date: string;
}


export default function Home() {
  const router = useRouter();
  const [annonces, setAnnonces] = useState<Annonce[]>([])
  const [entreprises, setEntreprises] = useState<Entreprise[]>([])
  const [selectedAnnonce, setSelectedAnnonce] = useState<Annonce | null>(null)
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [loading, setLoading] = useState(true);
  const [candidatures, setCandidature] = useState<Candidature[]>([])
  const getCandidatures = async (currentUser: Utilisateur) => {
    try {
      const res = await api.get<Candidature[]>("candidature/")
      const filtered = res.data.filter(a => a.id_user === currentUser.id_user);
      setCandidature(filtered)
    } catch (error) {
      console.log("Erreur chargement candidature", error)
      toast.error("Erreur chargement candidatures");
    }
  }
  const getAnnonces = async () => {
    try {
      const res = await api.get<Annonce[]>("annonce/")
      setAnnonces(res.data);
    } catch (error) {
      console.log("Erreur chargement annonces", error);
      toast.error("Erreur chargement annonces");
    }
  }

  const getEntreprises = async () => {
    try {
      const res = await api.get<Entreprise[]>("entreprise/")
      setEntreprises(res.data);
    } catch (error) {
      console.log("Erreur chargement entreprises", error);
      toast.error("Erreur chargement entreprises");
    }
  }

  const getEntrepriseName = (id: string) => {
    const entreprise = entreprises.find(e => e.id_entreprise === id);
    return entreprise ? entreprise.nom_entreprise : id;
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      getCandidatures(parsedUser);
    }
    getAnnonces();
    getEntreprises();
    setLoading(false);
  }, []);

  if (loading) return (<Loader />)
  return (
    <div className="py-8 text-[#5c3a21]">
      <div className="flex justify-center">
        <img src="/bouclier.webp" width={100} alt="bouclier" className="" />
      </div>
            <p className="text-center text-3xl font-bold mb-4 text-white">Bienvenue sur QuestJobs !</p>

      <Actualites />
      <div className="container mx-auto px-4">
        <p className="text-center text-3xl font-bold mb-4 text-white">⚔️ Nos Quêtes ⚔️</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {annonces.slice(0, 3).map((annonce) => (
            <div key={annonce.id_annonce} className="relative bg-[#f4e8d8] rounded-lg m-1 p-6 border-4 border-amber-900/30 flex flex-col transform hover:scale-105 transition-all duration-300 hover:z-20" >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-4 h-4 bg-[#5c3a21] rounded-full shadow-md"></div>
              </div>
              {candidatures.filter(candidature => candidature.id_annonce === annonce.id_annonce).length > 0 &&
                <div>
                  <span className="self-start inline-block bg-gray-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-gray-300">
                    Déjà postulé
                  </span>
                </div>}
              <h2 className="text-xl font-bold drop-shadow-md">{annonce.titre_poste}</h2>
              <p className="space-y-2 text-sm">
                {annonce.date_publication
                  ? new Date(annonce.date_publication.split("/").reverse().join("-")).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })
                  : "Date inconnue"}
              </p>
              <p className="space-y-2 text-sm border-t-2 border-amber-300 pt-3 mt-3">
                🏰 {getEntrepriseName(annonce.id_entreprise)}
              </p>
              <div className="flex flex-col gap-1 text-xs">
                <div className="flex items-center gap-1 space-y-2 text-sm border-b-2 border-amber-300 pb-3 mb-3">
                  📍{annonce.ville_annonce} ({annonce.cp_annonce})
                </div>
              </div>

              <button onClick={() => setSelectedAnnonce(annonce)}
                className=" cursor-point  er mt-auto px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                Voir plus
              </button>
            </div>
          ))}
        </div>
        <div className="flex mt-4 justify-center justify-items-center flex flex-col ">
          <Link href="/annonces" className="text-center cursor-pointer mt-auto font-bold px-3 py-1 text-sm bg-[#f4e8d8] rounded hover:bg-[#f5d5ab] transform hover:scale-105 transition-all duration-300 hover:z-20">Voir plus de quêtes</Link>
        </div>
      </div>
      {selectedAnnonce && (

        <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
          <div className="bg-[#f4e8d8] rounded-lg  border-4 border-amber-900/30 w-full max-w-3xl p-6 relative overflow-y-auto max-h-full shadow-xl">
            <button onClick={() => setSelectedAnnonce(null)}
              className="absolute top-4 right-4 text-red-500 font-bold text-xl cursor-pointer">
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-4">{selectedAnnonce.titre_poste}</h2>
            <Link href={`/entreprise/${selectedAnnonce.id_entreprise}`} className="text-lg font-semibold mb-2 hover:text-amber-900/30 cursor-pointer">
              🏰 {getEntrepriseName(selectedAnnonce.id_entreprise)}
            </Link>
            <p className="mb-2">📍{selectedAnnonce.ville_annonce} ({selectedAnnonce.cp_annonce})</p>
            <p className="mb-2"><strong>Type de contrat:</strong> {selectedAnnonce.type_contrat}</p>
            <p className="mb-2"><strong>Salaire:</strong> {selectedAnnonce.salaire}</p>
            <p className="mb-2"><strong>Avantages:</strong> {selectedAnnonce.avantage}</p>
            <p className="mt-4"><strong>Description:</strong></p>
            <p className="whitespace-pre-wrap">{selectedAnnonce.descrip_annonce}</p>
            {user && user.employeur_user !== 1 && (
              candidatures.filter(candidature => candidature.id_annonce === selectedAnnonce.id_annonce).length === 0 ? (

                <Link href={`/annonces/${selectedAnnonce.id_annonce}`}>
                  <button className="cursor-pointer mt-3 px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                    Postuler
                  </button>
                </Link>
              ) : (
                <button
                  onClick={() => toast.error("Vous avez déjà postulé à cette annonce")}
                  className="cursor-pointer mt-3 px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                  Postuler
                </button>
              )
            )}
          </div>
        </div>
      )}

    </div>

  );
}

