import { useEffect, useState } from "react";
import api from "../services/api";

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    const res = await api.get("/admin/reviews?status=Pending");
    setReviews(res.data);
  };

  const approve = async (id) => {
    await api.patch(`/admin/reviews/${id}/approve`);
    fetchReviews();
  };

  const reject = async (id) => {
    await api.patch(`/admin/reviews/${id}/reject`);
    fetchReviews();
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Pending Reviews</h2>

      {reviews.map((r) => (
        <div key={r.id} className="bg-white p-4 rounded shadow mb-3">
          <p className="font-medium">{r.comment}</p>
          <p className="text-sm text-gray-500">Rating: {r.rating}</p>

          <div className="mt-2 flex gap-2">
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
        </div>
      ))}
    </div>
  );
};

export default AdminReviews;
