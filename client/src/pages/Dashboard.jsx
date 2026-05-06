import { useState } from "react";
import InventoryGrid from "../components/InventoryGrid";

export default function Dashboard() {
  const [search, setSearch] = useState("");

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Inventory</h1>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <Stat title="Total Items" value="1240" />
        <Stat title="In Stock" value="1180" color="green" />
        <Stat title="Critical" value="45" color="yellow" />
        <Stat title="Out of Stock" value="15" color="red" />
      </div>

      <div className="flex justify-between mb-4">
        <input
          className="border px-3 py-2 rounded w-1/3"
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="space-x-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded">+ Add</button>
          <button className="border px-4 py-2 rounded">Sync</button>
        </div>
      </div>

      <InventoryGrid search={search} />
    </div>
  );
}

function Stat({ title, value, color }) {
  const colors = {
    green: "text-green-600",
    yellow: "text-yellow-600",
    red: "text-red-600",
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-xl font-bold ${colors[color] || ""}`}>{value}</h2>
    </div>
  );
}