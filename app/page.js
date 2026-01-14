"use client";
//Pagina principala cu buton care navigheaza catre magazin
import { useRouter } from "next/navigation";

export default function Welcome() {
  const router = useRouter();

  const goToShop = () => {
    router.push("/products");
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-200 to-blue-500">
      <h1 className="text-5xl font-bold text-white mb-6">Bine ai venit la MyShop!</h1>
      <p className="text-white text-lg mb-8">Explorează produsele noastre și adaugă în coș!</p>
      <button
        className="bg-white text-blue-500 font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transition"
        onClick={goToShop}
      >
        Vezi Produse
      </button>
    </div>
  );
}


  