"use client";

import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Loader from "../components/loader";


type Annonce = {
  id_annonce: string;
  id_entreprise: string;
  id_recruteur: string;
  titre_poste: string;
  ville_annonce: string;
  cp_annonce: string;
  type_contrat: string;
  salaire: string;
  avantage: string;
  descrip_annonce: string;
};

type Utilisateur = {
  id_user: string;
  employeur_user: number;
  id_entreprise?: string;
};

export default function MesQuetes() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [newAnnonce, setNewAnnonce] = useState<Partial<Annonce>>({
    titre_poste: "",
    ville_annonce: "",
    cp_annonce: "",
    type_contrat: "",
    salaire: "",
    avantage: "",
    descrip_annonce: "",
  });
  const [editingAnnonce, setEditingAnnonce] = useState<Annonce | null>(null);
  const fetchAnnonces = async (currentUser: Utilisateur) => {
    try {
      const res = await api.get<Annonce[]>("annonce/");
      const filtered = res.data.filter((a) => a.id_recruteur === currentUser.id_user);
      setAnnonces(filtered);
    } catch (error) {
      console.error("Erreur chargement annonces", error);
      toast.error("Erreur chargement annonces");
    }
  };

  const handleCreateAnnonce = async () => {
    if (!user?.id_entreprise) return toast.error("Aucune entreprise associée à votre compte.");
    try {
      const payload = { ...newAnnonce, id_entreprise: user.id_entreprise, id_recruteur: user.id_user };
      await api.post("annonce/", payload);
      toast.success("Annonce créée !");
      setNewAnnonce({
        titre_poste: "",
        ville_annonce: "",
        cp_annonce: "",
        type_contrat: "",
        salaire: "",
        avantage: "",
        descrip_annonce: "",
      });
      fetchAnnonces(user);
    } catch (error) {
      console.error(error);
      toast.error("Erreur création annonce");
    }
  };

  const handleDeleteAnnonce = async (id: string) => {
    if (!confirm("Supprimer cette annonce ?")) return;
    try {
      await api.delete(`annonce/${id}/`);
      toast.success("Annonce supprimée !");
      if (user) fetchAnnonces(user);
    } catch (error) {
      console.error(error);
      toast.error("Erreur suppression annonce");
    }
  };

  const handleEditAnnonce = async () => {
    if (!editingAnnonce) return;
    try {
      await api.put(`annonce/${editingAnnonce.id_annonce}/`, editingAnnonce);
      toast.success("Annonce mise à jour !");
      setEditingAnnonce(null);
      if (user) fetchAnnonces(user);
    } catch (error) {
      console.error(error);
      toast.error("Erreur mise à jour annonce");
    }
  };
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser: Utilisateur = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchAnnonces(parsedUser);
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    if (!loading) {
      if (!user) {
        toast.error("Vous devez vous connecter pour accéder à cette page");
        router.push("/connexion");
      } else if (user && user.employeur_user !== 1) {
        toast.error("Vous devez être recruteur pour accéder à cette page");
        router.push("/");
      }
    }
  }, [loading, user, router]);

  if (loading || !user || user.employeur_user !== 1) return (<Loader />)
  return (
    <div className="min-h-screen py-8 bg-cover text-[#5c3a21]">
      <div className="container mx-auto px-4">
        <h1 className="text-center text-3xl font-bold mb-4 text-white">⚔️ Gestion de mes quêtes ⚔️</h1>

        <div className="bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 mb-8">
          <h2 className="text-2xl mb-4 font-semibold">Créer une nouvelle quête</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Titre du poste"
              value={newAnnonce.titre_poste}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, titre_poste: e.target.value })}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Ville"
              value={newAnnonce.ville_annonce}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, ville_annonce: e.target.value })}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Code postal"
              value={newAnnonce.cp_annonce}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, cp_annonce: e.target.value })}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Type de contrat"
              value={newAnnonce.type_contrat}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, type_contrat: e.target.value })}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Salaire"
              value={newAnnonce.salaire}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, salaire: e.target.value })}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Avantages"
              value={newAnnonce.avantage}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, avantage: e.target.value })}
              className="p-2 border rounded"
            />
            <textarea
              placeholder="Description de l'annonce"
              value={newAnnonce.descrip_annonce}
              onChange={(e) => setNewAnnonce({ ...newAnnonce, descrip_annonce: e.target.value })}
              className="p-2 border rounded col-span-1 sm:col-span-2"
            />
            <button
              onClick={handleCreateAnnonce}
              className="px-4 py-2 bg-[#5c3a21] text-white rounded hover:bg-amber-900/30 col-span-1 sm:col-span-2"
            >
              Ajouter
            </button>
          </div>
        </div>

        {annonces.length === 0 && <p className="text-center text-white">Aucune quête pour l’instant.</p>}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {annonces.map((a) => (
            <div
              key={a.id_annonce}
              className="bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 flex flex-col"
            >
              {editingAnnonce?.id_annonce === a.id_annonce ? (
                <>
                  <input
                    type="text"
                    value={editingAnnonce.titre_poste}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, titre_poste: e.target.value })
                    }
                    className="p-2 border rounded mb-2"
                  />
                  <input
                    type="text"
                    value={editingAnnonce.ville_annonce}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, ville_annonce: e.target.value })
                    }
                    className="p-2 border rounded mb-2"
                  />
                  <input
                    type="text"
                    value={editingAnnonce.cp_annonce}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, cp_annonce: e.target.value })
                    }
                    className="p-2 border rounded mb-2"
                  />
                  <input
                    type="text"
                    value={editingAnnonce.type_contrat}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, type_contrat: e.target.value })
                    }
                    className="p-2 border rounded mb-2"
                  />
                  <input
                    type="text"
                    value={editingAnnonce.salaire}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, salaire: e.target.value })
                    }
                    className="p-2 border rounded mb-2"
                  />
                  <input
                    type="text"
                    value={editingAnnonce.avantage}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, avantage: e.target.value })
                    }
                    className="p-2 border rounded mb-2"
                  />
                  <textarea
                    value={editingAnnonce.descrip_annonce}
                    onChange={(e) =>
                      setEditingAnnonce({ ...editingAnnonce, descrip_annonce: e.target.value })
                    }
                    className="p-2 border rounded mb-4"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleEditAnnonce}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Enregistrer
                    </button>
                    <button
                      onClick={() => setEditingAnnonce(null)}
                      className="bg-gray-400 text-white px-3 py-1 rounded"
                    >
                      Annuler
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold">{a.titre_poste}</h2>
                  <p className="mt-2 text-sm">
                    📍 {a.ville_annonce} ({a.cp_annonce})
                  </p>
                  <p className="text-sm">💼 {a.type_contrat}</p>
                  <p className="text-sm">💰 {a.salaire}</p>
                  <p className="text-sm">🎁 {a.avantage}</p>
                  <p className="mt-2 text-sm">{a.descrip_annonce}</p>
                  <div className="mt-auto flex gap-2 pt-4">
                    <button
                      onClick={() => setEditingAnnonce(a)}
                      className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDeleteAnnonce(a.id_annonce)}
                      className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Supprimer
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
