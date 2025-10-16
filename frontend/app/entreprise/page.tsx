"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Loader from "../components/loader";


type Entreprise = {
  id_entreprise: string;
  nom_entreprise: string;
  descrip_entreprise: string;
  secteur_entreprise: string;
  url_site_entreprise: string;
  logo_entreprise: string;
};

type Annonce = {
  id_annonce: string;
  id_entreprise: string;
  id_recruteur: string;
  titre_poste: string;
  ville_annonce: string;
  cp_annonce: string;
  date_publication: string;
  descrip_annonce: string;
  avantage: string;
  salaire: string;
  type_contrat: string;
};

type Utilisateur = {
  id_user: string;
  employeur_user: number;
  id_entreprise?: string;
};

type Candidature = {
  id_candidature: string;
  id_annonce: string;
  id_user: string;
  date: string;
}

export default function EntreprisePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [candidatures, setCandidature] = useState<Candidature[]>([]);
  const [selectedAnnonce, setSelectedAnnonce] = useState<Annonce | null>(null)

  const getCandidatures = async (currentUser: Utilisateur) => {
    try {
      const res = await api.get<Candidature[]>("candidature/");
      const filtered = res.data.filter((a) => a.id_user === currentUser.id_user);
      setCandidature(filtered);
    } catch (error) {
      console.log("Erreur chargement candidatures", error);
      toast.error("Erreur chargement candidatures");
    }
  };

  const getEntreprises = async () => {
    try {
      const res = await api.get<Entreprise[]>("entreprise/");
      setEntreprises(res.data);
    } catch (error) {
      console.error("Erreur chargement entreprises", error);
      toast.error("Erreur chargement entreprises");
    }
  };

  const getEntreprise = async (id: string) => {
    try {
      const res = await api.get<Entreprise>(`entreprise/${id}/`);
      setEntreprise(res.data);
    } catch (error) {
      console.error("Erreur chargement entreprise", error);
      toast.error("Erreur chargement entreprise");
    }
  };
  const getEntrepriseName = (id: string) => {
    const entreprise = entreprises.find(e => e.id_entreprise === id);
    return entreprise ? entreprise.nom_entreprise : id;
  };
  const getAnnonces = async (idEntreprise: string) => {
    try {
      const res = await api.get<Annonce[]>("annonce/");
      const filtered = res.data.filter((a) => a.id_entreprise === idEntreprise);
      setAnnonces(filtered);
    } catch (error) {
      console.error("Erreur chargement annonces", error);
      toast.error("Erreur chargement annonces");
    }
  };


  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;
    const parsedUser: Utilisateur = JSON.parse(storedUser);
    setUser(parsedUser);
    getEntreprises();
    if (parsedUser.id_entreprise) {
      getEntreprise(parsedUser.id_entreprise);
      getAnnonces(parsedUser.id_entreprise);
    }
    getCandidatures(parsedUser);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/connexion");
    }
  }, [loading, user]);

  if (loading || !entreprise) return (<Loader />)
  if (!user) return <p className="text-center text-3xl font-bold mb-4 text-white">Veuillez vous connecter pour accéder à cette page.</p>;
  if (user.employeur_user !== 1) return (
    <p className="text-center text-3xl font-bold mb-4 text-white">Vous devez être recruteur pour accéder à cette page.</p>
  )

  return (
    <div className=" bg-cover text-[#5c3a21] p-8">
      <div className="max-w-3xl mx-auto bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 shadow-lg">
        <img
          src={entreprise.logo_entreprise}
          alt={entreprise.nom_entreprise}
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold text-center mb-2">🏰 {entreprise.nom_entreprise}</h1>
        <p className="text-center text-sm italic mb-4">Secteur : {entreprise.secteur_entreprise}</p>
        <p className="whitespace-pre-wrap mb-6">{entreprise.descrip_entreprise}</p>


      </div>
      <div className="mt-6">
        <h2 className="text-center text-3xl font-bold mb-4 text-white">Toutes les quêtes de cette entreprise</h2>
        {annonces.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {annonces.map((annonce) => (
              <div key={annonce.id_annonce} className="relative bg-[#f4e8d8] rounded-lg m-1 p-6 border-4 border-amber-900/30 flex flex-col transform hover:scale-105 transition-all duration-300 hover:z-20">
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

                <button onClick={() => setSelectedAnnonce(annonce)} className="cursor-pointer mt-auto px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                  Voir plus
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white">Aucune quête pour cette entreprise.</p>
        )}

        {selectedAnnonce && (
          <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
            <div className="bg-[#f4e8d8] rounded-lg border-4 border-amber-900/30 w-full max-w-3xl p-6 relative overflow-y-auto max-h-full shadow-xl">
              <button
                onClick={() => setSelectedAnnonce(null)}
                className="absolute top-4 right-4 text-red-500 font-bold text-xl cursor-pointer"
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold mb-4">{selectedAnnonce.titre_poste}</h2>
              <Link
                href={`/entreprise/${selectedAnnonce.id_entreprise}`}
                className="text-lg font-semibold mb-2 hover:text-amber-900/30 cursor-pointer"
              >
                🏰 {getEntrepriseName(selectedAnnonce.id_entreprise)}
              </Link>
              <p className="mb-2">
                📍{selectedAnnonce.ville_annonce} ({selectedAnnonce.cp_annonce})
              </p>
              <p className="mb-2">
                <strong>Type de contrat:</strong> {selectedAnnonce.type_contrat}
              </p>
              <p className="mb-2">
                <strong>Salaire:</strong> {selectedAnnonce.salaire}
              </p>
              <p className="mb-2">
                <strong>Avantages:</strong> {selectedAnnonce.avantage}
              </p>
              <p className="mt-4">
                <strong>Description:</strong>
              </p>
              <p className="whitespace-pre-wrap">{selectedAnnonce.descrip_annonce}</p>

              {user && user.employeur_user !== 1 && (
                candidatures.filter(
                  (candidature) => candidature.id_annonce === selectedAnnonce.id_annonce
                ).length === 0 ? (
                  <Link href={`/annonces/${selectedAnnonce.id_annonce}`}>
                    <button className="cursor-pointer mt-3 px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                      Postuler
                    </button>
                  </Link>
                ) : (
                  <button
                    onClick={() => toast.error("Vous avez déjà postulé à cette annonce")}
                    className="cursor-pointer mt-3 px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30"
                  >
                    Postuler
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
