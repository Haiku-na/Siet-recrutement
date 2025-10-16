"use client";
import { useEffect, useState } from "react";
import api from "../../api";
import toast from "react-hot-toast";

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
};

export default function CandidaturesPage() {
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
    fetchData();
  }, []);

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

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-white">Candidatures reçues</h1>
      {candidatures.length === 0 ? (
        <p className="text-white">Aucune candidature pour l'instant.</p>
      ) : (
        <div className="space-y-4">
          {candidatures.map((c) => (
            <div key={c.id_candidature} className="bg-[#f4e8d8] p-4 rounded-lg border-2 border-amber-900/30">
              <h2 className="text-xl font-semibold">{getAnnonceTitre(c.id_annonce)}</h2>
              <p><strong>Candidat:</strong> {c.prenom_user} {c.nom_user}</p>
              <p><strong>Message:</strong> {c.message}</p>
              <p>
                <strong>CV:</strong>{" "}
                {c.cv ? <a href={c.cv} target="_blank" className="text-blue-600 underline">Voir CV</a> : "Non fourni"}
              </p>
              <p><strong>Statut:</strong> {c.statut}</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => updateStatut(c.id_candidature, "Acceptée")}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Accepter
                </button>
                <button
                  onClick={() => updateStatut(c.id_candidature, "Refusée")}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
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
