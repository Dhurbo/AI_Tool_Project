import { useState, useEffect } from "react";
import api from "../api/api";

export default function UserTools() {
  const [tools, setTools] = useState([]);
  const [category, setCategory] = useState("");
  const [pricing, setPricing] = useState("");
  const [rating, setRating] = useState("");

  const fetchTools = async () => {
    try {
      const params = {};
      if (category.trim()) params.category = category.trim();
      if (pricing) params.pricing_type = pricing;
      if (rating) params.rating = Number(rating);

      // Only fetch if at least category or pricing is set
      const res = await api.get("/users/tools", { params });
      setTools(res.data);
    } catch (err) {
      console.error(
        "Failed to fetch tools:",
        err.response?.data || err.message
      );
      alert("Failed to fetch tools. Check console for details.");
    }
  };

  useEffect(() => {
    fetchTools();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">AI Tools</h1>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        />
        <select
          value={pricing}
          onChange={(e) => setPricing(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Pricing</option>
          <option value="Free">Free</option>
          <option value="Paid">Paid</option>
          <option value="Subscription">Subscription</option>
        </select>
        <input
          type="number"
          placeholder="Minimum Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="border p-2 rounded w-32"
          min="0"
          max="5"
          step="0.1"
        />
        <button
          onClick={fetchTools}
          className="bg-black text-white px-4 rounded"
        >
          Filter
        </button>
      </div>

      {/* TOOLS LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.length ? (
          tools.map((tool) => (
            <div key={tool.id} className="border p-4 rounded shadow">
              <h2 className="font-semibold text-lg">{tool.name}</h2>
              <p className="text-sm text-gray-600">{tool.use_case}</p>
              <p>
                Category: <span className="font-medium">{tool.category}</span>
              </p>
              <p>
                Pricing:{" "}
                <span className="font-medium">{tool.pricing_type}</span>
              </p>
              <p>
                Rating:{" "}
                <span className="font-medium">{tool.average_rating}</span>
              </p>
              <ReviewForm toolId={tool.id} />
            </div>
          ))
        ) : (
          <p>No tools found.</p>
        )}
      </div>
    </div>
  );
}

// REVIEW FORM
function ReviewForm({ toolId }) {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const submitReview = async () => {
    if (!rating) {
      alert("Please enter a rating");
      return;
    }

    try {
      await api.post("/users/review", {
        tool_id: toolId,
        rating: Number(rating),
        comment,
      });
      alert("Review submitted!");
      setRating("");
      setComment("");
    } catch (err) {
      console.error(
        "Failed to submit review:",
        err.response?.data || err.message
      );
      alert("Failed to submit review. Check console for details.");
    }
  };

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <input
        type="number"
        placeholder="Rating (1-5)"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="border p-1 w-20 rounded"
        min="1"
        max="5"
      />
      <input
        type="text"
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="border p-1 rounded flex-1"
      />
      <button
        onClick={submitReview}
        className="bg-green-600 text-white px-3 py-1 rounded"
      >
        Submit
      </button>
    </div>
  );
}
