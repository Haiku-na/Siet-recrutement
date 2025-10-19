"use client";
import { useEffect, useState } from "react";
import api from "../../api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Loader from "../../components/loader";


type Candidature = {
  id_candidature: string;
  id_annonce: string;
  nom_user: string;
  prenom_user: string;
  message: string;
  cv: string;
  statut: string;
};

type Annonce = {
  id_annonce: string;
  titre_poste: string;
  id_recruteur: string;
};

type Utilisateur = {
  id_user: string;
  employeur_user: number;
  id_entreprise: string;
};

export default function CandidaturesPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);

  const fetchData = async () => {
    try {
      const [candsRes, annoncesRes] = await Promise.all([
        api.get<Candidature[]>("candidature/"),
        api.get<Annonce[]>("annonce/")
      ]);
      setCandidatures(candsRes.data);
      setAnnonces(annoncesRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Erreur récupération candidatures");
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchData();
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        toast.error("Vous devez vous connecter pour accéder à cette page");
        router.push("/connexion");
      } else if (user && user.employeur_user !== 1 ) {
        toast.error("Vous devez être recruteur pour accéder à cette page");
        router.push("/");
      }
    }
  }, [loading, user, router]);


  const updateStatut = async (id: string, statut: string) => {
    try {
      await api.patch(`candidature/${id}/`, { statut });
      setCandidatures((prev) =>
        prev.map((c) => (c.id_candidature === id ? { ...c, statut } : c))
      );
      toast.success("Statut mis à jour !");
    } catch (err) {
      console.error(err);
      toast.error("Erreur mise à jour statut");
    }
  };

  const getAnnonceTitre = (id: string) => {
    const annonce = annonces.find((a) => a.id_annonce === id);
    return annonce ? annonce.titre_poste : "Annonce inconnue";
  };

  const getAnnonceIdRecruteur = (id: string) => {
    const annonce = annonces.find((a) => a.id_annonce === id);
    return annonce ? annonce.id_recruteur : "Annonce inconnue";
  };

  const candidaturesFiltrees = candidatures.filter(
    (c) => getAnnonceIdRecruteur(c.id_annonce) === user?.id_user
  );


  useEffect(() => {

  }, [loading, user, router]);

  if (loading || !user || user.employeur_user !== 1) return (<Loader />)
  return (
    <div className="container mx-auto p-4">
      <p className="text-center text-3xl font-bold mb-4 text-white">Candidatures reçues</p>

      {candidaturesFiltrees.length === 0 ? (
        <p className="text-white">Aucune candidature reçue pour vos annonces.</p>
      ) : (
        <div className="space-y-4">
          {candidaturesFiltrees.map((c) => (
            <div key={c.id_candidature} className="bg-[#f4e8d8] p-4 rounded-lg border-2 border-amber-900/30 grid md:grid-flow-col" >
              <div>
                <h2 className="text-xl font-semibold">
                  {getAnnonceTitre(c.id_annonce)}
                </h2>
                {c.statut === "Acceptée" && (
                  <p className="text-green-600">{c.statut}</p>
                )}
                {c.statut === "Refusée" && (
                  <p className="text-red-600">{c.statut}</p>
                )}
                {c.statut === "En attente" && (
                  <p className="text-black">{c.statut}</p>
                )}
                <p>
                  <strong>Candidat:</strong> {c.prenom_user} {c.nom_user}
                </p>
                <p>
                  <strong>Message:</strong> {c.message}
                </p>

                {c.cv ? (
                  <a href={c.cv} target="_blank" className="cursor-pointer mt-3 px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
                    Télécharger le CV
                  </a>
                ) : ("Non fourni")}
              </div>
              <div className="flex md:grid md:place-content-end place-content-start content-center gap-4">
                <button onClick={() => updateStatut(c.id_candidature, "Acceptée")} className="cursor-pointer bg-green-600 text-white p-2 md:p-3 md:px-10 rounded hover:bg-green-600/30">
                  Accepter
                </button>
                <button onClick={() => updateStatut(c.id_candidature, "Refusée")} className="cursor-pointer bg-red-600 text-white p-2 md:p-3 md:px-10  rounded hover:bg-red-600/30">
                  Refuser
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
