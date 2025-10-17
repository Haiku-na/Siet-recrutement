"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../contexts/UserContext";
import Loader from "../components/loader";
import toast from "react-hot-toast";


type Utilisateur = {
    id_user: string;
    employeur_user: number;
    id_entreprise?: string;
};
export default function ConnexionPage() {
    const { setUser } = useUser();
    const [user, setConnectUser] = useState<Utilisateur | null>(null);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isError, setIsError] = useState(false);



    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsError(false);
        try {
            const res = await fetch("http://localhost:8000/api/connexion/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Connexion réussie");
                setIsError(false);
                localStorage.setItem("user", JSON.stringify(data.user));
                setUser(data.user);

                setTimeout(() => {
                    if (data.user.is_admin) {
                        router.push("/admin");
                    } else if (data.user.employeur_user === 1) {
                        router.push("/mes_quetes");
                    } else {
                        router.push("/annonces");
                    }
                }, 1000);
            }
            else if (res.status === 401 || res.status === 400) {
                toast.error("Email ou mot de passe incorrect");
                setIsError(true);
            }
            else {
                toast.error("Erreur lors de la connexion"),
                setIsError(true);
            }

        } catch (err) {
            toast.error("Erreur réseau. Le serveur est-il accessible ?");
            setIsError(true);
            console.error(err);
        }
    };


    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            toast.success("Vous êtes déjà connecté")
            setConnectUser(userData);
            router.push("/");
        }
        setLoading(false);
    }, []);


    if (loading || (!loading && user)) return (
        <div><Loader /></div>
    )
<<<<<<< HEAD
    if(!loading && !user)
    return (
        <div className="mt-4 flex items-center justify-center">
            <div className="bg-[#fdf6e3] border-4 border-[#d2b48c] shadow-xl rounded-xl p-8 w-[90%] max-w-md font-serif">
                <h1 className="text-3xl text-center text-[#5c3a21]">Bienvenue</h1>
                <p className="mt-4 text-center text-[#5c3a21]">
                    L'heure est venue de brandir ton talent.<br />
                    Crée ton compte ou connecte-toi pour rejoindre la guilde.
                </p>

                {message && (
                    <div className={`mt-4 p-3 rounded-lg text-center font-bold ${isError ? "bg-red-200 text-red-800" : "bg-green-200 text-green-800"}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 mt-5">
                    <div>
                        <label className="block mb-1 text-[#5c3a21]">Email</label>
                        <input type="email" className="w-full p-2 border rounded border-[#d2b48c]" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div>
                        <label className="block mb-1 text-[#5c3a21]">Mot de passe</label>
                        <input type="password" className="w-full p-2 border rounded border-[#d2b48c]" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <div className="flex justify-center">
                        <button type="submit" className="px-4 py-2 bg-[#FDFDEA] border border-[#5c3a21] rounded-xl hover:bg-[#d2b48c] transition-colors" >
                            Se connecter
                        </button>
                    </div>

                    <p className="text-[#5c3a21] text-center mt-6">
                        Point de grimoire ? Forgez votre compte pour entrer dans la guilde!
=======
    if (!loading && !user)
        return (
            <div className="mt-4 flex items-center justify-center">
                <div className="bg-[#fdf6e3] border-4 border-[#d2b48c] shadow-xl rounded-xl p-8 w-[90%] max-w-md font-serif">
                    <h1 className="text-3xl text-center text-[#5c3a21]">Bienvenue</h1>
                    <p className="mt-4 text-center text-[#5c3a21]">
                        L’heure est venue de brandir ton talent.<br />
                        Crée ton compte ou connecte-toi pour rejoindre la guilde.
>>>>>>> 7fed123f78a0d105889610930500421dadde083a
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-5 mt-5">
                        <div>
                            <label className="block mb-1 text-[#5c3a21]">Email</label>
                            <input type="email" className="w-full p-2 border rounded border-[#d2b48c]" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div>
                            <label className="block mb-1 text-[#5c3a21]">Mot de passe</label>
                            <input type="password" className="w-full p-2 border rounded border-[#d2b48c]" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                        <div className="flex justify-center">
                            <button type="submit" className="px-4 py-2 bg-[#FDFDEA] border border-[#5c3a21] rounded-xl hover:bg-[#d2b48c] transition-colors" >
                                Se connecter
                            </button>
                        </div>

                        <p className="text-[#5c3a21] text-center mt-6">
                            Point de grimoire ? Forgez votre compte pour entrer dans la guilde!
                        </p>
                        <div className="flex justify-center">
                            <Link href="/register">
                                <button type="button" className="px-4 py-2 bg-[#FDFDEA] border border-[#5c3a21] rounded-xl hover:bg-[#d2b48c] transition-colors">
                                    Créer ton compte
                                </button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        );
}
