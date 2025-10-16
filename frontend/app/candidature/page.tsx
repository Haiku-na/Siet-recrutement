"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Loader from "../components/loader";


type Annonce = {
    id_annonce: string;
    id_entreprise: string;
    cp_annonce: string;
    ville_annonce: string;
    type_contrat: string;
    salaire: string;
    avantage: string;
    titre_poste: string;
    descrip_annonce: string;
}

type Utilisateur = {
    id_user: string;
    employeur_user: number;
};

type Candidature = {
    id_candidature: string;
    id_annonce: string;
    id_user: string;
    message: string;
    nom_user: string;
    prenom_user: string;
    tel_user: string;
    email_user: string;
    date: string;
    statut: string;
}

export default function MesAnnonces() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState<Utilisateur | null>(null);
    const [annonces, setAnnonces] = useState<Annonce[]>([]);
    const [candidatures, setCandidatures] = useState<Candidature[]>([]);

    const getCandidatures = async (currentUser: Utilisateur) => {
        try {
            const res = await api.get<Candidature[]>("candidature/");
            const filtered = res.data.filter(a => a.id_user === currentUser.id_user);
            setCandidatures(filtered);
        } catch (error) {
            console.error("Erreur récupération candidatures :", error);
            toast.error("Impossible de récupérer vos candidatures.");
        }
    };

    const getAnnonces = async () => {
        try {
            const res = await api.get<Annonce[]>("annonce/");
            setAnnonces(res.data);
        } catch (error) {
            console.error("Erreur chargement annonces", error);
            toast.error("Erreur chargement annonces");
        }
    };

    const getAnnonceName = (id: string) => {
        const annonce = annonces.find(annonce => annonce.id_annonce === id);
        return annonce ? annonce.titre_poste : id;
    };

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            getCandidatures(parsedUser);
            getAnnonces();
            setLoading(false);
        }
    }, []);

    const stats = {
        total: candidatures.length,
        pending: candidatures.filter(c => c.statut === "En attente").length,
        accepted: candidatures.filter(c => c.statut === "Acceptée").length,
        rejected: candidatures.filter(c => c.statut === "Refusée").length,
    };
    useEffect(() => {
        if (!loading && !user) {
            router.push("/connexion");
        }
    })

    if (loading) return (<Loader />)
    if (!user) return <p className="text-center mt-10">Veuillez vous connecter pour accéder à vos candidatures.</p>;

    return (
        <div className="container mx-auto px-4">
            <p className="text-center text-3xl font-bold mb-4 text-white">⚔️ Mes Candiatures ⚔️</p>
            <div className="py-8 text-[#5c3a21]">

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="m-2 bg-[#f4e8d8] border-4 border-amber-900/30 rounded-full">
                        <div className="p-6 text-center">
                            <div className="text-3xl mb-1 text-primary">{stats.total}</div>
                            <div className="text-sm text-muted-foreground">Total</div>
                        </div>
                    </div>
                    <div className="m-2 bg-[#f4e8d8] border-4 border-amber-900/30 rounded-full">
                        <div className="p-6 text-center">
                            <div className="text-3xl mb-1 text-accent">{stats.pending}</div>
                            <div className="text-sm text-muted-foreground">En attente</div>
                        </div>
                    </div>
                    <div className="m-2 bg-[#f4e8d8] border-4 border-amber-900/30 rounded-full">
                        <div className="p-6 text-center">
                            <div className="text-3xl mb-1 text-green-400">{stats.accepted}</div>
                            <div className="text-sm text-muted-foreground">Acceptées</div>
                        </div>
                    </div>
                    <div className="m-2 bg-[#f4e8d8] border-4 border-amber-900/30 rounded-full">
                        <div className="p-6 text-center">
                            <div className="text-3xl mb-1 text-red-400">{stats.rejected}</div>
                            <div className="text-sm text-muted-foreground">Refusées</div>
                        </div>
                    </div>
                </div>
                {candidatures.length === 0 && <p className="text-center text-white">Vous n'avez encore postulé à une quête.</p>}
                <div className="space-y-4">

                    {candidatures.map(candidature => (
                        <div key={candidature.id_candidature} className="bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 flex flex-col">
                            {candidature.statut === "En attente" && (
                                <span className="self-start inline-block bg-gray-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-gray-300">
                                    En attente
                                </span>
                            )}
                            {candidature.statut === "Acceptée" && (
                                <span className="self-start inline-blockbg-green-100 text-green-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-green-900 dark:text-green-300">
                                    Acceptée
                                </span>
                            )}
                            {candidature.statut === "Refusée" && (
                                <span className="self-start inline-block bg-red-100 text-red-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-red-900 dark:text-red-300">
                                    Refusée
                                </span>
                            )}


                            <h2 className="text-xl font-bold">{getAnnonceName(candidature.id_annonce)}</h2>
                            <p className="mt-2 text-sm">Message Envoyé : </p>
                            <p className="mt-2 text-sm">{candidature.message}</p>
                            <p className="space-y-2 text-sm"> Envoyé le {candidature.date ? new Date(candidature.date.split("/").reverse().join("-")).toLocaleDateString("fr-FR",
                                {
                                    day: "2-digit",
                                    month: "long",
                                    year: "numeric",
                                }) : "Date inconnue"}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
