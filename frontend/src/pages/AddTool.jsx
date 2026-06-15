import { useEffect, useState } from "react";
import api from "../services/api";

const AdminTools = () => {
  const [tools, setTools] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    pricing_type: "FREE",
    use_case: "",
  });

  const fetchTools = async () => {
    const res = await api.get("/users/tools");
    setTools(res.data);
  };

  const addTool = async () => {
    await api.post("/admin/tools", form);
    setForm({ name: "", category: "", pricing_type: "FREE", use_case: "" });
    fetchTools();
  };

  const deleteTool = async (id) => {
    await api.delete(`/admin/tools/${id}`);
    fetchTools();
  };

  useEffect(() => {
    fetchTools();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Tools</h2>

      {/* ADD TOOL */}
      <div className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          placeholder="Name"
          className="border p-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Category"
          className="border p-2"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <select
          className="border p-2"
          value={form.pricing_type}
          onChange={(e) => setForm({ ...form, pricing_type: e.target.value })}
        >
          <option>FREE</option>
          <option>PAID</option>
        </select>
        <button onClick={addTool} className="bg-indigo-600 text-white rounded">
          Add Tool
        </button>
      </div>

      {/* TOOL LIST */}
      <div className="bg-white rounded shadow">
        {tools.map((t) => (
          <div key={t.id} className="flex justify-between p-3 border-b">
            <span>{t.name}</span>
            <button onClick={() => deleteTool(t.id)} className="text-red-600">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTools;
