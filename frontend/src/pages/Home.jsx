import { Search } from "lucide-react";
import { useState } from "react";
import ToolCard from "../components/ToolCard";
import { useApp } from "../context/AppContextProvider";

const Home = () => {
  const { tools, loading, error } = useApp();
  const [search, setSearch] = useState("");

  const filteredTools = tools.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="p-6">Loading tools...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Discover the Best AI Tools
          </h1>
          <p className="text-lg opacity-90 mb-8">
            Explore, review and compare powerful AI tools in one place
          </p>

          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-3.5 text-gray-400" />
            <input
              placeholder="Search AI tools..."
              className="w-full pl-11 pr-4 py-3 rounded-xl text-gray-900 bg-white shadow focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* TOOLS LIST */}
      <section className="p-6 max-w-7xl mx-auto -mt-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            All AI Tools
          </h2>

          {filteredTools.length === 0 ? (
            <p className="text-gray-500 text-center">No tools found</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Home;
