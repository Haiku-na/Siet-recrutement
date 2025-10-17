"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../contexts/UserContext";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, setUser } = useUser();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/connexion");
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!user) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        console.log("Navbar loaded user:", parsedUser);
        setUser(parsedUser);
      }
    } else {
      console.log("Navbar context user:", user);
    }
  }, [user, setUser]);

  return (
    <div>
      <nav className="bg-[#e5d6d699] text-[aliceblue] shadow-sm text-1xl px-6 py-4 flex items-center justify-between relative">
        <div className="flex items-center justify-between w-full md:w-auto">
          <img src="/bouclier.webp" className="img1" alt="logo" />
          QuestJobs
        </div>
        <button
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="md:hidden block text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
        {menuOpen && (
          <div
            className="fixed inset-0 z-10 md:hidden"
            onClick={() => setMenuOpen(false)}
          ></div>
        )}
        <ul
          className={`absolute md:static top-16 right-0 w-full md:w-auto bg-orange-200 text-gray-800 md:text-[aliceblue]
    md:bg-transparent flex flex-col md:flex-row items-center justify-center md:gap-6 font-semibold
    transition-all duration-300 ease-in-out z-20 md:z-auto
    ${menuOpen ? "max-h-screen py-4" : "max-h-0 opacity-0 md:max-h-full md:opacity-100 overflow-hidden"}`}
        >
          <li className="border-b border-gray-400 md:border-b-0 md:border-1 md:p1-4">
            <Link href="/" className="hover:text-gray-300">Accueil</Link>
          </li>
          {user?.is_admin && (
            <li className="border-b border-gray-400">
              <Link href="/admin" className="hover:text-gray-300">Administration</Link>
            </li>
          )}
          {!user?.is_admin && user?.employeur_user === 1 && (
            <>
              <li className="border-b border-gray-400">
                <Link href="/annonces" className="hover:text-gray-300">Quêtes</Link>
              </li>
              <li className="border-b border-gray-400">
                <Link href="/mes_quetes" className="hover:text-gray-300">Mes quêtes</Link>
              </li>
              <li className="border-b border-gray-400">
                <Link href="/entreprise" className="hover:text-gray-300">Entreprise</Link>
              </li>
              <li className="border-b border-gray-400">
                <Link href="/recruteur/candidature" className="hover:text-gray-300">Candidatures reçues</Link>
              </li>
              <li className="border-b border-gray-400">
                <Link href="/compte" className="hover:text-gray-300">Mon Compte</Link>
              </li>
            </>
          )}

          {!user?.is_admin && user && user.employeur_user !== 1 && (
            <>
              <li className="border-b border-gray-400">
                <Link href="/annonces" className="hover:text-gray-300">Offres</Link>
              </li>
              <li className="border-b border-gray-400">
                <Link href="/candidature" className="hover:text-gray-300">Mes candidatures</Link>
              </li>
              <li className="border-b border-gray-400">
                <Link href="/compte" className="hover:text-gray-300">Mon Compte</Link>
              </li>
            </>
          )}
          {!user && (
            <li className="border-b border-gray-400">
              <Link href="/connexion" className="hover:text-gray-300">Connexion</Link>
            </li>
          )}
          {user && (
            <li className="border-b border-gray-400">
              <button onClick={handleLogout} className="hover:text-gray-300">Déconnexion</button>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
