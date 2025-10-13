"use client"
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
function ConnexionPage() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const router = useRouter();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Tentative de connexion avec :", email, password);
    };

    return (
        <div className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center">
            <div className="bg-[#fdf6e3] border-4 border-[#d2b48c] shadow-xl rounded-xl p-8 w-[90%] max-w-md font-serif">
                <h1 className=" text-3xl text-center text-[#5c3a21]">Bienvenue</h1>
                <p className="mt-4 text-center text-[#5c3a21]">
                    L’heure est venue de brandir ton talent.
                    <br /> Crée ton compte ou connecte-toi pour rejoindre la guilde.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full p-2 border rounded"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Mot de passe</label>
                        <input
                            type="password"
                            className="w-full p-2 border rounded"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex justify-center">
                        <button
                            type="button"
                            onClick={() => router.push("/login")}
                            className="group relative inline-flex bg-[#FDFDEA]"
                        >
                            <span className="relative px-2 py-2.5 border rounded-xl transition-all ease-in duration-200
                  dark:bg-gray-900 group-hover:bg-yellow-100 group-hover:dark:bg-gray-700">
                                Se connecter
                            </span>
                        </button>
                    </div>

                    <p className="text-[#5c3a21]">
                        <br />
                        Point de grimoire ? Forgez votre compte pour entrer dans la guilde!
                    </p>

                    <div className="flex justify-center">
                        <Link href="/register" passHref>
                            <button
                                type="button"
                                className="group relative inline-flex bg-[#FDFDEA]"
                            >
                                <span className="relative px-2 py-2.5 border rounded-xl transition-all ease-in duration-200
                    dark:bg-gray-900 group-hover:bg-yellow-100 group-hover:dark:bg-gray-700">
                                    Créer ton compte
                                </span>
                            </button>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ConnexionPage;
