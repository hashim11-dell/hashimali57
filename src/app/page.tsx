export default function HomePage() {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl font-bold text-red-600">Welcome to Pizza Shop!</h2>
      <p className="text-lg text-gray-700">
        Freshly baked pizzas with the best ingredients 🍅🧀
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {[
          { name: "Margherita", price: "$12" },
          { name: "Pepperoni", price: "$15" },
          { name: "BBQ Chicken", price: "$18" },
        ].map((pizza, i) => (
          <div
            key={i}
            className="bg-white shadow-lg rounded-xl p-4 border hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold text-red-600">{pizza.name}</h3>
            <p className="text-gray-600">{pizza.price}</p>
            <button className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              Order Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
