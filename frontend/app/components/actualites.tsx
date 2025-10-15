import React from "react";
import Image from 'next/image'

const Actualites: React.FC = () => {
  return (
    <div className="absolute top-8 left-8 w-80 h-[800px] border-4 border-yellow-700 bg-amber-50 rounded-lg shadow-xl p-4 text-brown-900 font-serif overflow-y-auto">
      <h2 className="text-xl font-bold mb-4 underline text-[#5c3a21]">Chroniques du Royaume</h2>
      <ul className="space-y-3 text-1xl list-disc list-inside text-[#5c3a21]">
        <li>⚔️ La bataille de l'Est s'est soldée par une victoire éclatante.</li>
        <li>🏰 Le marché de Galdor ouvre ses portes ce samedi.</li>
        <li>🧙‍♂️ Le Conseil des Mages se réunira à minuit sous la pleine lune.</li>
        <li>🐉 Des rumeurs parlent d’un dragon aperçu près des montagnes du Nord.</li>
        <li>👨‍🌾 Les récoltes d’automne battent leur plein : les fermiers de la vallée de Lirien rapportent une abondance de courges et de blé doré.</li>      
        <li>👩‍🍳 Le concours de pâtisserie royale débute ce dimanche : les meilleurs cuisiniers s’affronteront pour le titre de Maître Sucré.</li>
      </ul>
      <Image
      src="/gifannonce.gif"
      alt="personnage gif"
      width={200}
      height={300}
      />
    </div>
  );
};

export default Actualites;