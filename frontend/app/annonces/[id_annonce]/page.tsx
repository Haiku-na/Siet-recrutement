"use client"
import { useEffect, useEffectEvent, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Loader from "../../components/loader";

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
  date_publication: string;
};

type Candidature = {
  id_annonce: string;
  id_user: string;
  message: string;
  nom_user: string;
  prenom_user: string;
  tel_user: string;
  email_user: string;
  cv: File | string;
  statut: string;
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

export default function Candidater() {
  const router = useRouter();
  const { id_annonce } = useParams();
  const [user, setUser] = useState<Utilisateur | null>(null);
  const [loading, setLoading] = useState(true);
  const [annonce, setAnnonce] = useState<Annonce | null>(null);
  const [candidature, setCandidature] = useState<Candidature>({
    id_annonce: "",
    id_user: "",
    message: "",
    nom_user: "",
    prenom_user: "",
    tel_user: "",
    email_user: "",
    cv: "",
    statut: "",
  });

  const getCurrentUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parseUser: Utilisateur = JSON.parse(storedUser);
        setUser(parseUser);
        setCandidature((prev) => ({
          ...prev,
          id_user: parseUser.id_user,
          nom_user: parseUser.nom_user,
          prenom_user: parseUser.prenom_user,
          tel_user: parseUser.tel_user,
          email_user: parseUser.mail_user,
          id_annonce: id_annonce as string,
          cv: parseUser.cv,
          statut: "En attente"
        }));
      } else {
        console.warn("Aucun utilisateur connecté trouvé dans le localStorage.");
        setUser(null);
      }
    } catch (error) {
      console.error("Erreur récupération utilisateur depuis le localStorage", error);
    }
  };

  const fetchAnnonce = async () => {
    try {
      const res = await api.get<Annonce>(`annonce/${id_annonce}/`);
      setAnnonce(res.data);
    } catch (error) {
      console.error("Erreur chargement annonce", error);
      toast.error("Erreur chargement annonce");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCandidature({ ...candidature, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("id_annonce", candidature.id_annonce);
      formData.append("id_user", candidature.id_user);
      formData.append("message", candidature.message);
      formData.append("nom_user", candidature.nom_user);
      formData.append("prenom_user", candidature.prenom_user);
      formData.append("email_user", candidature.email_user);
      formData.append("statut", candidature.statut);

      let tel = candidature.tel_user;

      if (tel.startsWith("0")) {
        tel = "+33" + tel.slice(1);
      }

      formData.append("tel_user", tel);

      if (candidature.cv instanceof File) {
        formData.append("cv", candidature.cv);
      }

      await api.post("candidature/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setCandidature({
        id_annonce: "",
        id_user: "",
        message: "",
        nom_user: "",
        prenom_user: "",
        tel_user: "",
        email_user: "",
        cv: "",
        statut: "",
      });

      toast.success("Candidature envoyée !");
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de l'envoi de la candidature");
    }
  };

  useEffect(() => {
    getCurrentUser();
    fetchAnnonce();
    setLoading(false);
  }, [id_annonce]);

  useEffect(()=>{
      if (!loading && !user) {
        router.push("/connexion");
        toast.error("Vous devez vous connecter pour accéder à cette page");
    }
  }
  )

  if (loading || !user) return (<Loader />)
  if (user && user.employeur_user === 1) return (
    <p className="text-center text-3xl font-bold mb-4 text-white">Si vous souhaitez postuler à une quête utilisez un compte personnel et pas employeur.</p>
  );
  return (
    <div className="flex justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-[#f4e8d8] shadow-lg rounded-xl p-8 border-4 border-amber-900/30 w-full max-w-2xl flex flex-col gap-4 mt-3">
        <h2 className="text-2xl font-bold text-center text-amber-900 mb-4">Candidater</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-amber-900">Prénom</label>
            <input type="text" name="prenom_user" value={candidature.prenom_user} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-amber-900">Nom de famille</label>
            <input type="text" name="nom_user" value={candidature.nom_user} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Email</label>
          <input type="text" name="email_user" value={candidature.email_user} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Tel</label>
          <input type="text" name="tel_user" value={candidature.tel_user} onChange={handleChange} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Upload CV</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            name="cv"
            onChange={(e) =>
              setCandidature({ ...candidature, cv: e.target.files?.[0] || "" })
            }
            className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
        </div>
        
        <div className="flex flex-col">
          <label className="font-semibold text-amber-900">Message</label>
          <textarea name="message" value={candidature.message} onChange={handleChange} rows={4} required className="border border-amber-900/30 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-700" />
        </div>
        <button type="submit" className="mt-4 bg-amber-800 hover:bg-amber-700 text-white font-semibold rounded-lg p-3 transition duration-300">Envoyer la candidature</button>
      </form>
    </div>
  );
}
