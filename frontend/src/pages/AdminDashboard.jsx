import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const StatCard = ({ title, value, color }) => (
  <div className={`rounded-xl p-5 text-white shadow ${color}`}>
    <p className="text-sm opacity-90">{title}</p>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [tools, setTools] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [editingTool, setEditingTool] = useState(null);
  const [approvedReviews, setApprovedReviews] = useState([]);


  const navigate = useNavigate();

  const getToolName = (toolId) => {
    const tool = tools.find((t) => t.id === toolId);
    return tool ? tool.name : "Unknown Tool";
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  const [form, setForm] = useState({
    name: "",
    category: "",
    pricing_type: "Free",
    use_case: "",
  });

  const fetchData = async () => {
    const toolsRes = await api.get("/users/tools");

  const reviewsRes = await api.get("/admin/reviews");
  setReviews(reviewsRes.data);


    setTools(toolsRes.data);
    setReviews(pendingRes.data);
    setApprovedReviews(approvedRes.data);
  };


  useEffect(() => {
    fetchData();
  }, []);

  const submitTool = async () => {
    if (editingTool) {
      await api.put(`/admin/tools/${editingTool.id}`, form);
    } else {
      await api.post("/admin/tools", form);
    }
    setForm({ name: "", category: "", pricing_type: "Free", use_case: "" });
    setEditingTool(null);
    fetchData();
  };

  const editTool = (tool) => {
    setEditingTool(tool);
    setForm({
      name: tool.name,
      category: tool.category,
      pricing_type: tool.pricing_type,
      use_case: tool.use_case,
    });
  };

  const deleteTool = async (id) => {
    await api.delete(`/admin/tools/${id}`);
    fetchData();
  };

  const approve = async (id) => {
    await api.patch(`/admin/reviews/${id}/approve`);
    fetchData();
  };

  const reject = async (id) => {
    await api.patch(`/admin/reviews/${id}/reject`);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ===== HEADER ===== */}
      <div className="bg-linear-to-r from-purple-600 to-indigo-600 p-6 text-white flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="opacity-90">Manage AI tools & reviews</p>
        </div>

        <button
          onClick={logout}
          className="bg-white text-indigo-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100"
        >
          Logout
        </button>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* ===== STATS ===== */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard
            title="Total Tools"
            value={tools.length}
            color="bg-indigo-500"
          />
          <StatCard
            title="Pending Reviews"
            value={reviews.filter((r) => r.status === "Pending").length}
            color="bg-orange-500"
          />

          <StatCard
            title="Approved Reviews"
            value={reviews.filter((r) => r.status === "Approved").length}
            color="bg-green-500"
          />

          <StatCard
            title="Platform Status"
            value="Live"
            color="bg-purple-500"
          />
        </div>

        {/* ===== ADD / EDIT TOOL ===== */}
        <div className="bg-white rounded-xl shadow p-6 mb-10">
          <h2 className="text-xl font-semibold mb-4">
            {editingTool ? "Edit Tool" : "Add New Tool"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              placeholder="Tool Name"
              className="border p-2 rounded"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Category"
              className="border p-2 rounded"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <input
              placeholder="Use Case"
              className="border p-2 rounded"
              value={form.use_case}
              onChange={(e) => setForm({ ...form, use_case: e.target.value })}
            />
            <select
              className="border p-2 rounded"
              value={form.pricing_type}
              onChange={(e) =>
                setForm({ ...form, pricing_type: e.target.value })
              }
            >
              <option value="Free">Free</option>
              <option value="Paid">Paid</option>
              <option value="Subscription">Subscription</option>
            </select>
            <button
              onClick={submitTool}
              className="bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              {editingTool ? "Update Tool" : "Add Tool"}
            </button>
          </div>
        </div>

        {/* ===== TOOLS TABLE ===== */}
        <div className="bg-white rounded-xl shadow mb-10">
          <div className="p-5 border-b">
            <h2 className="text-xl font-semibold">Tools</h2>
          </div>

          <table className="w-full">
            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Use Case</th>
                <th className="p-4 text-left">Pricing</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((t) => (
                <tr key={t.id} className="border-t hover:bg-gray-50">
                  <td className="p-4 font-medium">{t.name}</td>
                  <td className="p-4">{t.category}</td>
                  <td className="p-4">{t.use_case || "-"}</td>
                  <td className="p-4">{t.pricing_type}</td>
                  <td className="p-4 text-right space-x-3">
                    <button
                      onClick={() => editTool(t)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTool(t.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== REVIEWS ===== */}
        <div className="bg-white rounded-xl shadow">
          <div className="p-5 border-b">
            <h2 className="text-xl font-semibold">Reviews</h2>
          </div>

          <div className="p-5 space-y-4">
            {reviews.length === 0 && (
              <p className="text-gray-500">No pending reviews</p>
            )}

            {reviews.map((r) => (
              <div
                key={r.id}
                className="border border-gray-400 rounded-lg p-4 flex justify-between items-start"
              >
                <div className="flex items-center justify-between w-full">
                  <div>
                    <p className="text-sm text-indigo-600 font-medium mb-1">
                      Tool: {getToolName(r.tool_id)}
                    </p>

                    <p className="text-xs text-gray-500 mb-1">
                      Reviewed by {r.reviewer_name}
                    </p>

                    <p className="font-medium">{r.comment}</p>

                    <p className="text-sm text-gray-500 mt-1">⭐ {r.rating}</p>
                  </div>

                  <div>
                    {/* STATUS BADGE */}
                    {r.status === "Approved" && (
                      <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                        Approved
                      </span>
                    )}

                    {r.status === "Rejected" && (
                      <span className="inline-block mt-2 text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                        Rejected
                      </span>
                    )}
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                {r.status === "Pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => approve(r.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => reject(r.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
