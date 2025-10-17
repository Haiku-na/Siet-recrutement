"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../contexts/UserContext";

export default function Navbar() {
  const { user, setUser } = useUser();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/connexion");
  };

  useEffect(() => {
    setIsMounted(true);
    if (!user) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, [user, setUser]);

  if (!isMounted) {
    return (
      <div>
        <nav className="navbar">
          <div className="text-4xl font-bold flex items-center gap-2">
            <img src="/bouclier.webp" className="img1" alt="logo" />
            QuestJobs
          </div>
          <ul className="flex gap-6">
            <li><Link href="/" className="hover:text-gray-300">Accueil</Link></li>
          </ul>
        </nav>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="text-4xl font-bold flex items-center gap-2">
          <img src="/bouclier.webp" className="img1" alt="logo" />
          QuestJobs
        </div>
        <ul className="flex gap-6">
          <li><Link href="/" className="hover:text-gray-300">Accueil</Link></li>

          {user?.is_admin && (
            <li><Link href="/admin" className="hover:text-gray-300">Administration</Link></li>
          )}

          {!user?.is_admin && user?.employeur_user === 1 && (
            <>
              <li><Link href="/annonces" className="hover:text-gray-300">Quêtes</Link></li>
              <li><Link href="/mes_quetes" className="hover:text-gray-300">Mes quêtes</Link></li>
              <li><Link href="/entreprise" className="hover:text-gray-300">Entreprise</Link></li>
              <li><Link href="/recruteur/candidature" className="hover:text-gray-300">Candidatures reçues</Link></li>
              <li><Link href="/compte" className="hover:text-gray-300">Mon Compte</Link></li>
            </>
          )}

          {!user?.is_admin && user && user.employeur_user !== 1 && (
            <>
              <li><Link href="/annonces" className="hover:text-gray-300">Offres</Link></li>
              <li><Link href="/candidature" className="hover:text-gray-300">Mes candidatures</Link></li>
              <li><Link href="/compte" className="hover:text-gray-300">Mon Compte</Link></li>
            </>
          )}

          {!user && (
            <>
              <li><Link href="/register" className="hover:text-gray-300">Rejoins-nous</Link></li>
              <li><Link href="/connexion" className="hover:text-gray-300">Connexion</Link></li>
            </>
          )}

          {user && (
            <li><Link href="/" onClick={handleLogout} className="cursor-pointer hover:text-gray-300">Déconnexion</Link></li>
          )}
        </ul>
      </nav>
    </div>
  );
}
