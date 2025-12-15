"use client";
import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { getProductById } from "@/lib/data";
import { Calendar, Tag, ArrowRight, Edit2, Trash2, Search } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthProvider";

export default function MyCustomizationsPage() {
  const [showAuth, setShowAuth] = React.useState(false);
  const [designs, setDesigns] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState("");
  const { user } = useAuth();

  // Filter designs based on search
  const filteredDesigns = designs.filter((design) => {
    const term = searchTerm.toLowerCase();
    const textMatch = (design.text || "").toLowerCase().includes(term);
    const tagMatch = (design.tags || []).some((tag: string) =>
      tag.toLowerCase().includes(term)
    );
    const product = getProductById(design.productId);
    const productMatch = (product?.name || "").toLowerCase().includes(term);

    return textMatch || tagMatch || productMatch;
  });

  React.useEffect(() => {
    async function fetchDesigns() {
      // If no user, maybe we shouldn't fetch or show empty state
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const userId = user._id || "uuid-user";
        const res = await fetch(`/api/designs?userId=${userId}`);
        if (res.ok) {
          const data = await res.json();
          setDesigns(data);
        }
      } catch (error) {
        console.error("Failed to fetch designs", error);
      } finally {
        setLoading(false);
      }
    }

    if (user) {
      fetchDesigns();
    } else {
      // If we just loaded and no user yet (auth might be loading), wait.
      // But useAuth usually handles initial loading state.
      // If auth finishes and we have no user, setLoading(false)
      const timer = setTimeout(() => setLoading(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar onOpenAuth={() => setShowAuth(true)} />

      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Closet</h1>
            <p className="text-slate-600">Your collection of custom designs.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search designs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
              />
            </div>
            <Link
              href="/customize"
              className="text-indigo-600 font-medium hover:underline flex items-center gap-2 whitespace-nowrap"
            >
              Create New Design <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {!user || designs.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              {user ? "No designs yet" : "Please log in to see your designs"}
            </h3>
            <p className="text-slate-500 mb-6">
              Start expressing your creativity now.
            </p>
            <Link
              href="/customize"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
            >
              Start Customizing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDesigns.map((design) => {
              const product = getProductById(design.productId);
              return (
                <div
                  key={design._id}
                  className="group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[4/3] bg-slate-50 relative overflow-hidden p-6 flex items-center justify-center">
                    <img
                      src={design.previewImage || product?.baseImage}
                      alt={design.text || "Custom Design"}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-900 shadow-sm flex items-center gap-1">
                      {product?.name || "Shoe"}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          {design.text || "Untitled Design"}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(
                              design.createdAt || design.created_at
                            ).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {design.tags &&
                        design.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600"
                          >
                            <Tag className="w-3 h-3" />
                            {tag}
                          </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/customize/studio/${design.productId}?designId=${design._id}`}
                        className="flex-1 py-2.5 flex items-center justify-center gap-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </Link>
                      <button
                        onClick={async () => {
                          if (
                            !confirm(
                              "Are you sure you want to delete this design?"
                            )
                          )
                            return;
                          try {
                            const res = await fetch(
                              `/api/designs?designId=${design._id}`,
                              {
                                method: "DELETE",
                              }
                            );
                            if (res.ok) {
                              setDesigns(
                                designs.filter((d) => d._id !== design._id)
                              );
                            } else {
                              alert("Failed to delete design");
                            }
                          } catch (error) {
                            console.error("Error deleting design", error);
                          }
                        }}
                        className="p-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Delete Design"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
