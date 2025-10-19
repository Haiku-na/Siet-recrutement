import Image from "next/image";

export default function Loader() {
    return (
        <div className="flex justify-center items-center mt-30 flex-col">
            <div className="anime_lodaer m-10">
                <Image src="/sword.png" alt="sword" width={200} height={200} className="max-w-full h-auto" priority  />
            </div>
            <h4 className="text-2xl font-bold text-center text-white ">Chargement...</h4>
        </div>
    );
}
