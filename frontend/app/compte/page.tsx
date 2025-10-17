"use client";

import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Loader from "../components/loader";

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
};

export default function MonCompte() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [form, setForm] = useState<Partial<Utilisateur>>({});

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser: Utilisateur = JSON.parse(storedUser);
      setUser(parsedUser);
      setForm({
      ...parsedUser,
      mdp_user: "" 
    });
    }
    setLoading(false);

  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!user) return;

    const requiredFields: (keyof Utilisateur)[] = [
    "nom_user",
    "prenom_user",
    "mail_user",
    "adresse_user",
    "cp_user",
    "pays_user",
    "tel_user",
    "mdp_user",
  ];

  for (const field of requiredFields) {
    if (!form[field] || form[field]?.toString().trim() === "") {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
  }
    try {
      const payload: Partial<Utilisateur> = {
        nom_user: form.nom_user!,
        prenom_user: form.prenom_user!,
        mail_user: form.mail_user!,
        adresse_user: form.adresse_user!,
        cp_user: form.cp_user!,
        pays_user: form.pays_user!,
        tel_user: form.tel_user!.startsWith("0")
          ? "+33" + form.tel_user!.substring(1).replace(/\s/g, "")
          : form.tel_user!.replace(/\s/g, ""),
        ...(form.mdp_user && form.mdp_user.trim() !== ""
          ? { mdp_user: form.mdp_user }
          : {}),
        ...(user.employeur_user === 1 && form.id_entreprise
          ? { id_entreprise: form.id_entreprise }
          : {}),
      };

      const res = await api.put(`utilisateur/${user.id_user}/`, payload);
      
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      toast.success("Informations mises à jour !");
    } catch (error) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/connexion");
      toast.error("Vous devez vous connecter pour accéder à cette page")
    }
  })

  if (loading || !user) return (<Loader />)

  return (
    <div className="flex justify-center items-center">
      <div className="m-4 bg-[#f4e8d8] shadow-lg rounded-xl p-8 border-4 border-amber-900/30 w-full max-w-2xl flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-4">Mon Compte</h1>
        <div>
          <div className="flex gap-4 md:flex-row flex-col">
            <div className="flex-1">
              <label className="block">Nom :</label>
              <input type="text" name="nom_user" value={form.nom_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
            </div>
            <div className="flex-1">
              <label className="block">Prénom :</label>
              <input type="text" name="prenom_user" value={form.prenom_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
            </div>
          </div>
          <div>
            <label className="block">Email :</label>
            <input type="email" name="mail_user" value={form.mail_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
          </div>

          <div>
            <label className="block">Téléphone :</label>
            <input type="text" name="tel_user" value={form.tel_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
          </div>
          <div>
            <label className="block">Adresse :</label>
            <input type="text" name="adresse_user" value={form.adresse_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
          </div>

          <div className="flex gap-4 md:flex-row flex-col">
            <div className="flex-1">
              <label className="block">Code Postal :</label>
              <input type="text" name="cp_user" value={form.cp_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
            </div>
            <div className="flex-1">
              <label className="block">Pays :</label>
              <input type="text" name="pays_user" value={form.pays_user || ""} onChange={handleChange} className="border p-2 w-full rounded" />
            </div>
          </div>
          {user.employeur_user === 1 && (
            <div>
              <label className="block">Entreprise :</label>
              <input type="text" name="id_entreprise" value={form.id_entreprise || ""} readOnly className="border p-2 w-full rounded" />
            </div>
          )}
            <div>
              <label className="block">Mot de passe :</label>
              <input
                type="password"
                name="mdp_user"
                placeholder="Laissez vide pour ne pas changer"
                value={form.mdp_user || ""}
                onChange={handleChange}
                className="border p-2 w-full rounded"
              />
            </div>
          
          <button onClick={handleSave} className="cursor-pointer mt-3 px-3 py-1 text-sm text-white bg-[#5c3a21] rounded hover:bg-amber-900/30">
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
}
