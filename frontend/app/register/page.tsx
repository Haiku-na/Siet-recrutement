"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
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

type Utilisateur = {
  id_user: string;
  employeur_user: number;
  id_entreprise?: string;
};

export default function Inscription() {
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [role, setRole] = useState<"candidat" | "recruteur">("candidat");
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({
    nom_user: "",
    prenom_user: "",
    mail_user: "",
    tel_user: "",
    adresse_user: "",
    cp_user: "",
    pays_user: "",
    mdp_user: "",
    cv: "" as File | string,
  });

  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [selectedEntreprise, setSelectedEntreprise] = useState("");
  const [newEntreprise, setNewEntreprise] = useState({
    nom_entreprise: "",
    descrip_entreprise: "",
    secteur_entreprise: "",
    url_site_entreprise: "",
    logo_entreprise: "" as File | string,
  });

  const fetchEntreprises = async () => {
    try {
      const res = await api.get<Entreprise[]>("entreprise/");
      setEntreprises(res.data);
    } catch (error) {
      console.error("Erreur chargement entreprises", error);
      toast.error("Impossible de charger les entreprises.");
    }
  };

  const handleSubmit = async () => {
    try {
      let entrepriseId = selectedEntreprise;

      if (role === "recruteur" && selectedEntreprise === "") {
        const entrepriseForm = new FormData();

        entrepriseForm.append("nom_entreprise", newEntreprise.nom_entreprise);
        entrepriseForm.append("descrip_entreprise", newEntreprise.descrip_entreprise);
        entrepriseForm.append("secteur_entreprise", newEntreprise.secteur_entreprise);
        entrepriseForm.append("url_site_entreprise", newEntreprise.url_site_entreprise);

        if (newEntreprise.logo_entreprise instanceof File) {
          entrepriseForm.append("logo_entreprise", newEntreprise.logo_entreprise);
        }

        const resNewEntreprise = await api.post("entreprise/", entrepriseForm, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        entrepriseId = resNewEntreprise.data.id_entreprise;
        toast.success("Entreprise créée !");
      }

      const formData = new FormData();
      formData.append("nom_user", userData.nom_user);
      formData.append("prenom_user", userData.prenom_user);
      formData.append("mail_user", userData.mail_user);

      const formattedTel = userData.tel_user
        .replace(/\s+/g, "")           
        .replace(/^0/, "+33");

      formData.append("tel_user", formattedTel);
        
      formData.append("adresse_user", userData.adresse_user);
      formData.append("cp_user", userData.cp_user);
      formData.append("pays_user", userData.pays_user);
      formData.append("mdp_user", userData.mdp_user);
      formData.append("employeur_user", role === "recruteur" ? "1" : "0");

      if (role === "recruteur" && entrepriseId) {
        formData.append("id_entreprise", entrepriseId);
      }

      if (role === "candidat" && userData.cv instanceof File) {
        formData.append("cv", userData.cv);
      }

      await api.post("utilisateur/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Inscription réussie !");
      router.push("/connexion");
    } catch (error: any) {
      console.error("Erreur lors de l'inscription :", error);
      console.log("Détails de l'erreur :", error.response?.data);
      toast.error("Erreur lors de l'inscription.");
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      fetchEntreprises();
    } else {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      toast.success("Vous êtes déjà connecté")
      router.push("/");
    }
    setLoading(false);
  }, []);


  if (loading || (!loading && user)) return (
    <div><Loader /></div>
  )
  if (!loading && !user)
    return (
      <div className="min-h-screen py-8 flex items-center justify-center">
        <div className="w-full max-w-3xl bg-[#f4e8d8] p-8 rounded-2xl border-4 border-amber-900/30 shadow-lg">
          <h1 className="text-3xl font-bold mb-6 text-center text-[#5c3a21]">📝 Inscription</h1>

          <div className="mb-6 text-[#5c3a21] flex justify-center gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="candidat"
                checked={role === "candidat"}
                onChange={() => setRole("candidat")}
              />
              Candidat
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="recruteur"
                checked={role === "recruteur"}
                onChange={() => setRole("recruteur")}
              />
              Recruteur
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-[#5c3a21]">
            <input
              type="text"
              placeholder="Nom"
              className="p-2 border rounded"
              value={userData.nom_user}
              onChange={(e) => setUserData({ ...userData, nom_user: e.target.value })}
            />
            <input
              type="text"
              placeholder="Prénom"
              className="p-2 border rounded"
              value={userData.prenom_user}
              onChange={(e) => setUserData({ ...userData, prenom_user: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              className="p-2 border rounded col-span-1 sm:col-span-2"
              value={userData.mail_user}
              onChange={(e) => setUserData({ ...userData, mail_user: e.target.value })}
            />
            <input
              type="text"
              placeholder="Téléphone"
              className="p-2 border rounded"
              value={userData.tel_user}
              onChange={(e) => setUserData({ ...userData, tel_user: e.target.value })}
            />
            <input
              type="text"
              placeholder="Adresse"
              className="p-2 border rounded"
              value={userData.adresse_user}
              onChange={(e) => setUserData({ ...userData, adresse_user: e.target.value })}
            />
            <input
              type="text"
              placeholder="Code postal"
              className="p-2 border rounded"
              value={userData.cp_user}
              onChange={(e) => setUserData({ ...userData, cp_user: e.target.value })}
            />
            <input
              type="text"
              placeholder="Pays"
              className="p-2 border rounded"
              value={userData.pays_user}
              onChange={(e) => setUserData({ ...userData, pays_user: e.target.value })}
            />
            <input
              type="password"
              placeholder="Mot de passe"
              className="p-2 border rounded col-span-1 sm:col-span-2"
              value={userData.mdp_user}
              onChange={(e) => setUserData({ ...userData, mdp_user: e.target.value })}
            />

            {role === "candidat" && (
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="p-2 border rounded col-span-1 sm:col-span-2"
                onChange={(e) =>
                  setUserData({ ...userData, cv: e.target.files?.[0] || "" })
                }
              />
            )}
          </div>

          {role === "recruteur" && (
            <div className="mb-6">
              <select
                className="w-full p-2 border rounded mb-4 text-[#5c3a21]"
                value={selectedEntreprise}
                onChange={(e) => setSelectedEntreprise(e.target.value)}
              >
                <option value="">Créer une nouvelle entreprise</option>
                {entreprises.map((e) => (
                  <option key={e.id_entreprise} value={e.id_entreprise}>
                    {e.nom_entreprise}
                  </option>
                ))}
              </select>

              {selectedEntreprise === "" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#5c3a21]">
                  <input
                    type="text"
                    placeholder="Nom de l'entreprise"
                    className="p-2 border rounded col-span-1 sm:col-span-2"
                    value={newEntreprise.nom_entreprise}
                    onChange={(e) =>
                      setNewEntreprise({ ...newEntreprise, nom_entreprise: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Secteur"
                    className="p-2 border rounded"
                    value={newEntreprise.secteur_entreprise}
                    onChange={(e) =>
                      setNewEntreprise({ ...newEntreprise, secteur_entreprise: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="URL du site"
                    className="p-2 border rounded"
                    value={newEntreprise.url_site_entreprise}
                    onChange={(e) =>
                      setNewEntreprise({ ...newEntreprise, url_site_entreprise: e.target.value })
                    }
                  />
                  <input
                    type="file"
                    accept=".jpg, .jpeg, .gif, .webp, .png"
                    className="p-2 border rounded col-span-1 sm:col-span-2"
                    onChange={(e) =>
                      setNewEntreprise({ ...newEntreprise, logo_entreprise: e.target.files?.[0] || "" })
                    }
                  />
                  <textarea
                    placeholder="Description"
                    className="p-2 border rounded col-span-1 sm:col-span-2"
                    value={newEntreprise.descrip_entreprise}
                    onChange={(e) =>
                      setNewEntreprise({ ...newEntreprise, descrip_entreprise: e.target.value })
                    }
                  />
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="w-full bg-[#5c3a21] text-white p-3 rounded hover:bg-amber-900/30"
          >
            S'inscrire
          </button>
        </div>
      </div>
    );
}
