"use client";
import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import Link from "next/link";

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
    id_annonce: string;
    id_user: string;
    message: string;
    nom_user: string;
    prenom_user: string;
    tel_user: string;
    email_user: string;
    date: string;
}

export default function MesAnnonces() {
    const [user, setUser] = useState<Utilisateur | null>(null);
    const [annonces, setAnnonces] = useState<Annonce[]>([]);
    const [candidatures, setCandidatures] = useState<Candidature[]>([]);

    const getCandidatures = async (currentUser: Utilisateur) => {
        try {
            const res = await api.get<Candidature[]>("candidature/");
            const filtered = res.data.filter(a => a.id_user === currentUser.id_user);
            setCandidatures(filtered);
        } catch (error) {
            console.error("Erreur chargement annonces", error);
            toast.error("Erreur chargement annonces");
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
        }
    }, []);

    if (!user) return <p className="text-center mt-10">Veuillez vous connecter pour accéder à vos candidatures.</p>;

    return (
        <div className="min-h-screen py-8 bg-cover text-[#5c3a21]">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl mb-6 text-white text-center p-3">💼 Mes Candiatures</h1>
                {candidatures.length === 0 && <p className="text-center text-white">Vous n'avez encore postulé à une quête.</p>}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {candidatures.map(candidature => (
                        <div key={candidature.id_annonce} className="bg-[#f4e8d8] p-6 rounded-lg border-4 border-amber-900/30 flex flex-col">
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
