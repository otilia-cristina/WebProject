export default function ProductCard({ product, addToCart }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-contain mb-3 rounded bg-gray-100"
        />
      )}
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.description}</p>
      <p className="font-semibold mt-1">Preț: {product.price} RON</p>
      <button
        className="bg-blue-500 text-white px-4 py-2 mt-3 rounded hover:bg-blue-600 transition"
        onClick={() => addToCart(product.id)}
      >
        Adaugă în coș
      </button>
    </div>
  );
}


  