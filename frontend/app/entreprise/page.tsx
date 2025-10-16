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
  id_entreprise?: string;
};

export default function EntreprisePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [newEntreprise, setNewEntreprise] = useState<string>("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    const parsedUser: Utilisateur = JSON.parse(storedUser);
    setUser(parsedUser);

    const fetchEntreprises = async () => {
      try {
        const res = await api.get<Entreprise[]>("entreprise/");
        setEntreprises(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Erreur chargement entreprises");
      }
    };

    fetchEntreprises();
  }, []);

  useEffect(() => {
    if (!user?.id_entreprise) return;

    const fetchEntrepriseAndAnnonces = async () => {
      try {
        const resEntreprise = await api.get<Entreprise>(`entreprise/${user.id_entreprise}/`);
        setEntreprise(resEntreprise.data);
      } catch (err) {
        console.error(err);
        toast.error("Erreur chargement entreprise");
      }

      try {
        const resAnnonces = await api.get<Annonce[]>("annonce/");
        const filtered = resAnnonces.data.filter(
          (a) => a.id_entreprise === user.id_entreprise
        );
        setAnnonces(filtered);
      } catch (err) {
        console.error(err);
        toast.error("Erreur chargement annonces");
      }
    };

    fetchEntrepriseAndAnnonces();
  }, [user?.id_entreprise]);

  const handleCreateEntreprise = async () => {
    if (!newEntreprise.trim()) return toast.error("Nom requis");

    try {
      const res = await api.post("entreprise/", { nom_entreprise: newEntreprise });
      const created = res.data;
      setEntreprises([...entreprises, created]);

      if (user) {
        await api.patch(`user/${user.id_user}/`, { id_entreprise: created.id_entreprise });
        const updatedUser = { ...user, id_entreprise: created.id_entreprise };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        toast.success("Entreprise créée et associée !");
      }

      setNewEntreprise("");
    } catch (err) {
      console.error(err);
      toast.error("Erreur création entreprise");
    }
  };

  const handleSelectEntreprise = async (idEntreprise: string) => {
    if (!user) return;
    try {
      await api.patch(`user/${user.id_user}/`, { id_entreprise: idEntreprise });
      const updatedUser = { ...user, id_entreprise: idEntreprise };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      toast.success("Entreprise associée !");
    } catch (err) {
      console.error(err);
      toast.error("Erreur association entreprise");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) return;
        const parsedUser: Utilisateur = JSON.parse(storedUser);
        setUser(parsedUser);
        const resEntreprises = await api.get<Entreprise[]>("entreprise/");
        setEntreprises(resEntreprises.data);

        if (parsedUser.id_entreprise) {
          const resEntreprise = await api.get<Entreprise>(
            `entreprise/${parsedUser.id_entreprise}/`
          );
          setEntreprise(resEntreprise.data);

          const resAnnonces = await api.get<Annonce[]>("annonce/");
          const filtered = resAnnonces.data.filter(
            (a) => a.id_entreprise === parsedUser.id_entreprise
          );
          setAnnonces(filtered);
        }
      } catch (err) {
        console.error(err);
        toast.error("Erreur lors du chargement des données");
      }
    };

    fetchData();
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/connexion");
    }
  })


  if (loading) return (<Loader />)
  if (!user) return <p className="text-center text-3xl font-bold mb-4 text-white">Veuillez vous connecter pour accéder à cette page.</p>;
  if (user.employeur_user!==1) return(
    <p className="text-center text-3xl font-bold mb-4 text-white">Vous devez être recruteur pour accéder à cette page.</p>
  )
  if (!user.id_entreprise)
    return (
      <div className="max-w-md mx-auto p-6 bg-[#f4e8d8] rounded-lg border-4 border-amber-900/30 mt-10">
        <h2 className="text-xl mb-4">Sélectionnez ou créez votre entreprise</h2>

        <select
          className="border p-2 w-full mb-2"
          defaultValue=""
          onChange={(e) => handleSelectEntreprise(e.target.value)}
        >
          <option value="">Sélectionnez une entreprise existante</option>
          {entreprises.map((e) => (
            <option key={e.id_entreprise} value={e.id_entreprise}>
              {e.nom_entreprise}
            </option>
          ))}
        </select>

        <div className="flex gap-2 mt-2">
          <input
            type="text"
            placeholder="Créer une entreprise"
            className="border p-2 flex-1"
            value={newEntreprise}
            onChange={(e) => setNewEntreprise(e.target.value)}
          />
          <button
            onClick={handleCreateEntreprise}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Créer
          </button>
        </div>
      </div>
    );

  if (!entreprise) return <p className="text-center mt-10">Chargement de l'entreprise...</p>;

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
          {annonces.length > 0 ? (
            <ul className="space-y-2">
              {annonces.map((a) => (
                <li key={a.id_annonce}>
                  <Link
                    href={`/annonce/${a.id_annonce}`}
                    className="text-blue-600 hover:underline"
                  >
                    {a.titre_poste} - {a.ville_annonce} ({a.cp_annonce})
                  </Link>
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
