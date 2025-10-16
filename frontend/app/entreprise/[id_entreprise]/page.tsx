"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Loader from "../../components/loader";


type Entreprise = {
  id_entreprise: string;
  nom_entreprise: string;
  descrip_entreprise: string;
  secteur_entreprise: string;
  url_site_entreprise: string;
  logo_url_entreprise: string;
};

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

export default function PageEntreprise() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { id_entreprise } = useParams();
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);
  const [annoncesRecruteur, setAnnoncesRecruteur] = useState<Annonce[]>([]);
  const [annoncesEntreprise, setAnnoncesEntreprise] = useState<Annonce[]>([]);
  const [user, setUser] = useState<Utilisateur | null>(null);

  useEffect(() => {
    if (!id_entreprise) return;

    const fetchData = async () => {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) return;
      const parsedUser: Utilisateur = JSON.parse(storedUser);
      setUser(parsedUser);

      try {
        const resEntreprise = await api.get<Entreprise>(`entreprise/${id_entreprise}/`);
        setEntreprise(resEntreprise.data);
      } catch (error) {
        console.error("Erreur chargement entreprise", error);
        toast.error("Erreur chargement entreprise");
      }

      try {
        const resAnnonces = await api.get<Annonce[]>("annonce/");

        const allAnnonces = resAnnonces.data.filter(a => a.id_entreprise === id_entreprise);
        setAnnoncesEntreprise(allAnnonces);

        if (parsedUser.employeur_user === 1) {
          const myAnnonces = allAnnonces.filter(a => a.id_recruteur === parsedUser.id_user);
          setAnnoncesRecruteur(myAnnonces);
        }
      } catch (error) {
        console.error("Erreur chargement annonces", error);
        toast.error("Erreur chargement annonces");
      }
    };

    fetchData();
    setLoading(false);
  }, [id_entreprise]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/connexion");
    }
  })

  if (!entreprise || loading) return <Loader/>;

  return (
    <div className="min-h-screen bg-cover text-[#5c3a21] p-8">
      <div className="max-w-3xl mx-auto bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 shadow-lg">
        <img
          src={entreprise.logo_url_entreprise}
          alt={entreprise.nom_entreprise}
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold text-center mb-2">🏰 {entreprise.nom_entreprise}</h1>
        <p className="text-center text-sm italic mb-4">Secteur : {entreprise.secteur_entreprise}</p>
        <p className="whitespace-pre-wrap mb-6">{entreprise.descrip_entreprise}</p>

        <div className="mt-6">
          <h2 className="text-2xl mb-4">Toutes les annonces de cette entreprise</h2>
          {annoncesEntreprise.length > 0 ? (
            <ul>
              {annoncesEntreprise.map(a => (
                <li key={a.id_annonce}>
                  {a.titre_poste} - {a.ville_annonce} ({a.cp_annonce})
                </li>
              ))}
            </ul>
          ) : (
            <p>Aucune annonce pour cette entreprise.</p>
          )}
        </div>
      </div>
    </div>
  );
}
