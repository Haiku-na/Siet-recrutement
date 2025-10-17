"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Actualites: React.FC = () => {
  const router = useRouter();
  const handleConnexion = () => {
    router.push("/register");
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 w-full max-w-7xl mx-auto">
      <div className="md:col-span-1 border-4 border-amber-900/30 bg-[#f4e8d8] hover:not-focus:bg-amber-100 rounded-lg shadow-xl p-6 text-brown-900 font-serif">
        <h3 className="text-lg font-bold underline mb-2 text-[#5c3a21] text-center">
          Rejoignez la Guilde
        </h3>
        <p className="text-sm mb-4 text-center ">
          La Guilde cherche de nouveaux talents pour ses partenaires. Rejoignez-nous !
        </p>
        <p className="text-[#5c3a21]">
          🌟 2 000 membres ont trouvé une mission<br /><br />
          ⚔️ 500 recrues ont été formées par nos partenaires<br /><br />
          🏰 300 guildes collaborent avec nos talents <br /><br />
          Devenez vous aussi acteur du royaume et trouvez votre mission idéale !
        </p><br />
        <button  onClick={handleConnexion} type="button" className="cursor-pointer text-red-700 hover:text-white border border-red-700 hover:bg-red-800 focus:ring-4
        focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2
        dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900">
           Nous rejoindre</button>
      </div>
      <div className="md:col-span-1 border-4 border-amber-900/30 bg-[#f4e8d8] hover:not-focus:bg-amber-100 rounded-lg shadow-xl p-6 text-brown-900 font-serif">
        <h3 className="text-lg font-bold underline mb-2 text-[#5c3a21] text-center">
          Annonces de la Guilde
        </h3>
        <p className="text-sm mb-4 text-center">
          Découvrez les dernières nouvelles et événements.
        </p>
        <ul className="space-y-3 text-sm">
          <li>📜 Réunion des carrières ce samedi au hall principal.</li>
          <p className="text-[#5c3a21]"> - Ce samedi, lors de la réunion des carrières au hall principal, nos membres ont eu l'occasion de rencontrer les nobles entreprises partenaires et de découvrir de nouvelles alliances.</p>
          <li>🏰 Marché de Galdor : artisans et fermiers exposent leurs trésors.</li>
          <p className="text-[#5c3a21]"> - une opportunité unique pour nos membres de rencontrer artisans et fermiers, de créer des alliances et de découvrir des missions rémunératrices.</p>
          <li>🧙‍♂️ Le Conseil des Mages ouvre une nouvelle session d'enchantements nocturnes.</li>
          <p className="text-[#5c3a21]">nos recrues auront l'occasion d'apprendre de nouveaux sorts et de montrer leur talent pour intégrer les équipes d'élite.</p>
        </ul>
        <p className="text-sm mt-4 text-center italic">
          Restez à l'affût : d'autres missions vous attendent !
        </p>
      </div>
      <div className="md:col-span-2 border-4 border-amber-900/30 bg-[#f4e8d8] hover:not-focus:bg-amber-100 rounded-lg shadow-xl p-6 text-brown-900 font-serif overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 underline text-[#5c3a21] text-center md:text-left">
          Chroniques du Royaume
        </h2>
        <ul className="space-y-3 text-sm list-disc list-inside text-[#5c3a21]">
          <li>⚔️ La bataille de l'Est s'est soldée par une victoire éclatante.</li>
          <li>🏰 Le marché de Galdor ouvre ses portes ce samedi.</li>
          <li>🧙‍♂️ Le Conseil des Mages se réunira à minuit sous la pleine lune.</li>
          <li>🐉 Des rumeurs parlent d'un dragon aperçu près des montagnes du Nord.</li>
          <li>👨‍🌾 Les récoltes d'automne battent leur plein : les fermiers de la vallée de Lirien rapportent une abondance de courges et de blé doré.</li>
          <li>👩‍🍳 Le concours de pâtisserie royale débute ce dimanche : les meilleurs cuisiniers s'affronteront pour le titre de Maître Sucré.</li>
          <li>🧵 La guilde des tisserands présente sa nouvelle collection de capes enchantées au salon de la mode magique.</li>
        </ul>

        <div className="flex justify-center mt-6">
          <Image
            src="/gifannonce.gif"
            alt="personnage gif"
            width={180}
            height={280}
            className="rounded-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Actualites;
