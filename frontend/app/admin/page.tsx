"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../api";
import toast from "react-hot-toast";
import Loader from "../components/loader";

type Table = "utilisateur" | "annonce" | "entreprise" | "candidature";

type Utilisateur = {
  id_user: string;
  nom_user: string;
  prenom_user: string;
  mail_user: string;
  tel_user: string;
  adresse_user: string;
  cp_user: string;
  pays_user: string;
  employeur_user: number;
  mdp_user?: string;
  cv?: string;
  id_entreprise?: string;
  is_admin?: boolean;
};

type Annonce = {
  id_annonce: string;
  id_entreprise: string;
  id_recruteur: string;
  cp_annonce: string;
  ville_annonce: string;
  type_contrat: string;
  salaire: string;
  avantage: string;
  titre_poste: string;
  descrip_annonce: string;
};

type Entreprise = {
  id_entreprise: string;
  nom_entreprise: string;
  descrip_entreprise: string;
  secteur_entreprise: string;
  url_site_entreprise: string;
  logo_url_entreprise: string;
};

type Candidature = {
  id_candidature: string;
  id_annonce: string;
  id_user: string;
  date: string;
  message: string;
  nom_user: string;
  prenom_user: string;
  tel_user: string;
  email_user: string;
  statut: string;
  cv?: string;
};

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([]);
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [editing, setEditing] = useState<{ table: Table | null; id: string | null }>({ table: null, id: null });
  const [form, setForm] = useState<any>({});
  const router = useRouter();
  const itemsPerPage = 5;
  const [pages, setPages] = useState({
    utilisateur: 1,
    annonce: 1,
    entreprise: 1,
    candidature: 1,
  });

  const fetchAll = async () => {
    try {
      const [resUsers, resAnnonces, resEntreprises, resCandidatures] = await Promise.all([
        api.get<Utilisateur[]>("utilisateur/"),
        api.get<Annonce[]>("annonce/"),
        api.get<Entreprise[]>("entreprise/"),
        api.get<Candidature[]>("candidature/"),
      ]);

      setUtilisateurs(resUsers.data);
      setAnnonces(resAnnonces.data);
      setEntreprises(resEntreprises.data);
      setCandidatures(resCandidatures.data);
    } catch (error) {
      toast.error("Erreur chargement données");
      console.error(error);
    }
  };

  const startEdit = (table: Table, record: any) => {
    setEditing({ table, id: record[Object.keys(record)[0]] });
    setForm(record);
  };

  const startCreate = (table: Table) => {
    setEditing({ table, id: "new" });
    setForm({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (table: Table) => {
    try {
      if (editing.id === "new") {
        await api.post(`${table}/`, form);
        toast.success(`Création réussie !`);
      } else {
        await api.put(`${table}/${editing.id}/`, form);
        toast.success(`Modification réussie !`);
      }
      setEditing({ table: null, id: null });
      setForm({});
      fetchAll();
    } catch (error) {
      toast.error("Erreur sauvegarde");
      console.error(error);
    }
  };

  const handleDelete = async (table: Table, id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ?")) return;
    try {
      await api.delete(`${table}/${id}/`);
      toast.success("Suppression réussie !");
      fetchAll();
    } catch (error) {
      toast.error("Erreur suppression");
      console.error(error);
    }
  };

  const handlePageChange = (table: Table, delta: number, totalItems: number) => {
    setPages((prev) => {
      const maxPage = Math.ceil(totalItems / itemsPerPage);
      const nextPage = Math.min(Math.max(prev[table] + delta, 1), maxPage);
      return { ...prev, [table]: nextPage };
    });
  };

  const renderTable = (table: Table, records: any[], fields: string[], labels: string[]) => {
    const currentPage = pages[table];
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedRecords = records.slice(startIndex, startIndex + itemsPerPage);
    return (
      <section className="mb-10">
        <h2 className="text-2xl mb-2 capitalize bg-[#d4b08f] p-2 rounded">{table}</h2>
        <button
          onClick={() => startCreate(table)}
          className="mb-2 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Créer
        </button>

        <div className="overflow-x-auto border border-gray-300 bg-[#f5e0c3] rounded">
          <table className="min-w-full border-collapse">
            <thead className="bg-[#e6c9a8]">
              <tr>
                {labels.map((label) => (
                  <th key={label} className="px-2 py-1 border">{label}</th>
                ))}
                <th className="px-2 py-1 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRecords.map((r) => (
                <tr key={r[fields[0]]} className="hover:bg-gray-50">
                  {editing.table === table && editing.id === r[fields[0]] ? (
                    <>
                      {fields.map((f) => (
                        <td key={f} className="px-2 py-1 border">
                          {editing.table === "utilisateur" && f === "mdp_user" ? (
                            <input
                              type="password"
                              name={f}
                              value={form[f] || ""}
                              onChange={handleChange}
                              placeholder="Laisser vide pour ne pas changer"
                              className="border rounded w-full p-1"
                            />
                          ) : (
                            <input
                              name={f}
                              value={form[f] || ""}
                              onChange={handleChange}
                              className="border rounded w-full p-1"
                            />
                          )}
                        </td>
                      ))}
                      <td className="px-2 py-1 border flex gap-2">
                        <button
                          onClick={() => handleSave(table)}
                          className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Enregistrer
                        </button>
                        <button
                          onClick={() => setEditing({ table: null, id: null })}
                          className="px-2 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                        >
                          Annuler
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      {fields.map((f) => (
                        <td key={f} className="px-2 py-1 border">{r[f]}</td>
                      ))}
                      <td className="px-2 py-1 border flex gap-2">
                        <button
                          onClick={() => startEdit(table, r)}
                          className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(table, r[fields[0]])}
                          className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                          Supprimer
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center gap-2 mt-2">
          <button
            onClick={() => handlePageChange(table, -1, records.length)}
            className="px-4 py-2 bg-[#d2b48c] text-white rounded hover:bg-gray-500"
            disabled={currentPage === 1}
          >
            Précédent
          </button>
          <span className="px-2 py-1 text-white">{currentPage} / {Math.ceil(records.length / itemsPerPage)}</span>
          <button
            onClick={() => handlePageChange(table, 1, records.length)}
            className="px-4 py-2 bg-[#d2b48c] text-white rounded hover:bg-gray-500"
            disabled={currentPage === Math.ceil(records.length / itemsPerPage)}
          >
            Suivant
          </button>
        </div>
      </section>
    );
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser: Utilisateur = JSON.parse(storedUser);
      setUser(parsedUser);

      if (!parsedUser.is_admin) {
        toast.error("Accès interdit : page réservée aux administrateurs");
        router.push("/");
      } else {
        fetchAll();
        setLoading(false);
      }
    } else {
      router.push("/connexion");
    }
  }, []);
  if (loading) return (<Loader />)

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {renderTable(
        "utilisateur",
        utilisateurs,
        ["id_user", "nom_user", "prenom_user", "mail_user", "tel_user", "adresse_user", "cp_user", "pays_user", "employeur_user", "cv", "id_entreprise", "is_admin", "mdp_user"],
        ["ID", "Nom", "Prénom", "Email", "Tel", "Adresse", "CP", "Pays", "Employeur", "CV", "Entreprise", "Admin","Mot de Passe"]
      )}

      {renderTable(
        "annonce",
        annonces,
        ["id_annonce", "id_entreprise", "id_recruteur", "cp_annonce", "ville_annonce", "type_contrat", "salaire", "avantage", "titre_poste", "descrip_annonce"],
        ["ID", "Entreprise", "Recruteur", "CP", "Ville", "Contrat", "Salaire", "Avantage", "Titre", "Description"]
      )}

      {renderTable(
        "entreprise",
        entreprises,
        ["id_entreprise", "nom_entreprise", "descrip_entreprise", "secteur_entreprise", "url_site_entreprise", "logo_url_entreprise"],
        ["ID", "Nom", "Description", "Secteur", "Site", "Logo"]
      )}

      {renderTable(
        "candidature",
        candidatures,
        ["id_candidature", "id_annonce", "id_user", "date", "message", "nom_user", "prenom_user", "tel_user", "email_user", "statut", "cv"],
        ["ID", "Annonce", "Utilisateur", "Date", "Message", "Nom", "Prénom", "Tel", "Email", "Statut", "CV"]
      )}
    </div>
  );
}
