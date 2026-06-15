import { Star, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ToolCard = ({ tool }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/tools/${tool.id}`)}
      className="cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition p-5 border"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold">{tool.name}</h3>
        <ExternalLink size={18} className="text-gray-400" />
      </div>

      <p className="text-sm text-gray-600 mb-4">
        {tool.use_case || "AI powered tool"}
      </p>

      <div className="flex justify-between items-center">
        <span className="flex items-center gap-1 text-yellow-500 text-sm">
          <Star size={16} fill="currentColor" />
          {tool.average_rating || 0}
        </span>

        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
          {tool.pricing_type}
        </span>
      </div>
    </div>
  );
};

export default ToolCard;
