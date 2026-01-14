"use client";

export default function Cart({ cart, removeFromCart, updateQuantity, clearCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="border p-4 rounded shadow mt-6">
      <h2 className="font-bold text-lg mb-2">Coș de cumpărături</h2>

      {cart.length === 0 && <p>Coșul este gol.</p>}

      {cart.length > 0 && (
        <button
          onClick={clearCart}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 mb-2"
        >
          Golește coșul
        </button>
      )}

      {cart.map(item => (
        <div key={item.id} className="flex justify-between items-center mb-2">
          <span className="w-1/2">{item.name}</span>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-2 bg-gray-200 rounded hover:bg-gray-300"
              disabled={item.quantity <= 1}
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              +
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              ❌
            </button>
          </div>

          <span>{item.price * item.quantity} RON</span>
        </div>
      ))}

      <hr className="my-2" />
      <p className="font-semibold">Total: {total} RON</p>
    </div>
  );
}


  