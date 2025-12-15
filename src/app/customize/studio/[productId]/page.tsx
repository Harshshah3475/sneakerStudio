"use client";
import React from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Configurator } from "@/components/studio/Configurator";
import { SneakerVisualizer } from "@/components/studio/SneakerVisualizer";
import { useCustomizerStore } from "@/store/useCustomizerStore";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthProvider";
import { getProductById } from "@/lib/data";
import { SaveActionModal } from "@/components/studio/SaveActionModal";

export default function StudioPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const productId = params.productId as string;
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Product Not Found
          </h2>
          <Link href="/customize" className="text-indigo-600 hover:underline">
            Return to Product List
          </Link>
        </div>
      </div>
    );
  }

  const searchParams = useSearchParams();
  const designId = searchParams.get("designId");
  const { setFullConfig } = useCustomizerStore();

  React.useEffect(() => {
    async function loadDesign() {
      if (!designId) return;

      try {
        const res = await fetch(`/api/designs?designId=${designId}`);
        if (res.ok) {
          const design = await res.json();
          if (design.customizations) {
            setFullConfig(design.customizations);
          }
          if (design.text) {
            useCustomizerStore.getState().setCustomText(design.text);
          }
          if (design.tags) {
            useCustomizerStore.getState().setCustomTags(design.tags);
          }
        }
      } catch (error) {
        console.error("Failed to load design", error);
      }
    }
    loadDesign();
  }, [designId, setFullConfig]);

  const [isSaving, setIsSaving] = React.useState(false);
  const [showSaveModal, setShowSaveModal] = React.useState(false);

  const performSave = async (isUpdate: boolean) => {
    setShowSaveModal(false);
    setIsSaving(true);
    try {
      const userId = user?._id || "uuid-user";
      const { config, customText, customTags } = useCustomizerStore.getState();

      const method = isUpdate ? "PUT" : "POST";
      const body: any = {
        userId,
        productId,
        customizations: config,
        text: customText || "My Custom Kick",
        tags:
          customTags.length > 0
            ? customTags.map((t) => t.trim()).filter(Boolean)
            : ["custom"],
        previewImage: product.baseImage,
      };

      if (isUpdate && designId) {
        body.designId = designId;
      }

      const res = await fetch("/api/designs", {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        router.push("/my-customizations");
      } else {
        alert("Failed to save design");
      }
    } catch (error) {
      console.error("Error saving design:", error);
      alert("Error saving design");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveClick = () => {
    if (!user) {
      alert("Please log in to save your design");
      return;
    }

    if (designId) {
      setShowSaveModal(true);
    } else {
      performSave(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 flex items-center px-6 justify-between">
        <Link
          href="/customize"
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-lg font-bold">
            Sneaker<span className="text-indigo-600">Studio</span>
          </span>
          <span className="text-xs text-gray-400">{product.name}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-sm font-medium text-gray-500">
            {user ? `Designing as ${user.name || "Creator"}` : "Guest Mode"}
          </div>
          <button
            onClick={handleSaveClick}
            disabled={isSaving}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full"></div>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span className="hidden sm:inline">Save Design</span>
              </>
            )}
          </button>
        </div>
      </header>

      <SaveActionModal
        open={showSaveModal}
        onOpenChange={setShowSaveModal}
        onUpdate={() => performSave(true)}
        onSaveCopy={() => performSave(false)}
      />

      {/* Main Studio Area */}
      <main className="pt-16 h-screen flex flex-col md:flex-row overflow-hidden">
        {/* Visualizer (Left/Top) */}
        <section className="flex-1 bg-gradient-to-br from-indigo-50/50 to-white relative flex items-center justify-center p-8 md:p-12 overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-[repeat(40,minmax(0,1fr))] opacity-[0.03] pointer-events-none">
            {Array.from({ length: 1600 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-indigo-900" />
            ))}
          </div>

          <SneakerVisualizer />
        </section>

        {/* Configurator (Right/Bottom) */}
        <section className="h-[40vh] md:h-full md:w-[400px] lg:w-[450px] bg-white border-l border-gray-100 z-10 shadow-xl md:shadow-none overflow-y-auto">
          <div className="h-full p-4 md:p-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900">
                {product.name}
              </h2>
              <p className="text-sm text-slate-500">${product.price}</p>
            </div>
            <Configurator />
          </div>
        </section>
      </main>
    </div>
  );
}
