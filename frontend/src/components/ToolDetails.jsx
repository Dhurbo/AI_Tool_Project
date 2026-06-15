import { useParams } from "react-router-dom";
import { useApp } from "../context/AppContextProvider";
import { Star } from "lucide-react";
import { useState } from "react";
import api from "../services/api";

const ToolDetails = () => {
  const { id } = useParams();
  const { tools } = useApp();
  const tool = tools.find((t) => t.id === id);

  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");

  if (!tool) return <p className="p-6">Tool not found</p>;

  const submitReview = async () => {
    if (!reviewerName.trim()) {
      alert("Please enter your name");
      return;
    }

    await api.post("/users/review", {
      tool_id: tool.id,
      reviewer_name: reviewerName,
      rating,
      comment,
    });

    setMsg("Review submitted for approval");
    setReviewerName("");
    setRating(5);
    setComment("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* TOOL INFO */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h1 className="text-2xl font-bold mb-2">{tool.name}</h1>
        <p className="text-gray-600 mb-4">{tool.use_case}</p>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            {tool.average_rating}
          </span>
          <span className="text-sm bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
            {tool.pricing_type}
          </span>
        </div>
      </div>

      {/* REVIEW FORM */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4 cursor-pointer">
          Submit Review
        </h2>

        {msg && <p className="text-green-600 mb-3">{msg}</p>}

        {/* REVIEWER NAME */}
        <label className="block mb-2 text-sm font-medium">Your Name</label>
        <input
          className="border p-2 rounded w-full mb-4"
          placeholder="Enter your name"
          value={reviewerName}
          onChange={(e) => setReviewerName(e.target.value)}
        />

        {/* RATING */}
        <label className="block mb-2 text-sm font-medium">Rating</label>
        <select
          className="border p-2 rounded w-full mb-4"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        {/* COMMENT */}
        <label className="block mb-2 text-sm font-medium">Comment</label>
        <textarea
          className="border p-2 rounded w-full mb-4"
          placeholder="Write your experience..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button
          onClick={submitReview}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default ToolDetails;
