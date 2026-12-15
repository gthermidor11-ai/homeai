"use client"

import { useState } from "react"
import { Info } from "lucide-react"
import { getTranslation, type Locale } from "@/lib/translations"

export default function ProductInsights({ locale = "fr" }: { locale?: Locale }) {
  const t = getTranslation(locale)
  const [selectedModel, setSelectedModel] = useState<string | null>(null)

  const products = [
    {
      id: "giant",
      name: t.products.giant.name,
      description: t.products.giant.description,
      features: t.products.giant.features,
      sizes: "30, 40, 60 gal",
      fuel: locale === "fr" ? "Électrique" : "Electric",
      warranty: locale === "fr" ? "8 ans" : "8 years",
      standout: t.products.giant.standout,
      image: "/images/giant.webp",
      height: 224,
    },
    {
      id: "rheem",
      name: t.products.rheem.name,
      description: t.products.rheem.description,
      features: t.products.rheem.features,
      sizes: "~63 gal",
      fuel: locale === "fr" ? "Électrique" : "Electric",
      warranty: locale === "fr" ? "Selon le modèle" : "Varies by model",
      standout: t.products.rheem.standout,
      image: "/images/rheem.webp",
      height: 296,
    },
    {
      id: "bradford",
      name: t.products.bradford.name,
      description: t.products.bradford.description,
      features: t.products.bradford.features,
      sizes: locale === "fr" ? "Variés" : "Various",
      fuel: locale === "fr" ? "Électrique" : "Electric",
      warranty: locale === "fr" ? "Selon le modèle" : "Varies by model",
      standout: t.products.bradford.standout,
      image: "/images/bradford-white.webp",
      height: 224,
    },
  ]

  return (
    <section id="modeles" className="scroll-mt-16 py-8 sm:py-10 lg:py-12 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-800 mb-2">
            {t.products.title}
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto px-4">
            {t.products.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 max-w-6xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg border-2 border-slate-200 hover:border-cyan-400 transition-all p-6 hover:shadow-xl cursor-pointer"
              onClick={() => setSelectedModel(selectedModel === product.id ? null : product.id)}
            >
              <div className="text-center mb-4">
                <img
                  src={product.image}
                  width={224}
                  height={product.height}
                  loading="lazy"
                  decoding="async"
                  alt={product.name}
                  className="w-28 h-auto mx-auto mb-3"
                />
                <h3 className="text-lg font-bold text-slate-800 mb-1">{product.name}</h3>
                <p className="text-xs text-slate-600">{product.description}</p>
              </div>

              {selectedModel === product.id && (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="space-y-1.5">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                className="mt-4 w-full flex items-center justify-center gap-2 text-xs text-cyan-600 hover:text-cyan-700 font-semibold"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedModel(selectedModel === product.id ? null : product.id)
                }}
              >
                <Info className="w-3.5 h-3.5" />
                {selectedModel === product.id ? t.form.seeLess : t.form.seeMore}
              </button>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border-2 border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-600 to-teal-600 px-4 sm:px-6 py-3 sm:py-4">
            <h3 className="text-white font-bold text-base sm:text-lg">{t.products.comparison}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm min-w-[600px]">
              <thead className="bg-slate-50 border-b-2 border-slate-200">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">{t.products.model}</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">{t.products.capacityCol}</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">{t.products.type}</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">{t.products.keyAdvantage}</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">{t.products.warranty}</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-slate-100 hover:bg-cyan-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-slate-800">{product.name}</td>
                    <td className="py-3 px-4 text-slate-700">{product.sizes}</td>
                    <td className="py-3 px-4 text-slate-700">{product.fuel}</td>
                    <td className="py-3 px-4 text-slate-700">{product.standout}</td>
                    <td className="py-3 px-4 text-emerald-600 font-semibold">{product.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 max-w-4xl mx-auto space-y-3 sm:space-y-4 text-xs sm:text-sm text-slate-700 px-4">
          <p className="leading-relaxed">
            <strong className="text-slate-900">{t.products.seoText1}</strong>
          </p>
          <p className="leading-relaxed">
            <strong className="text-slate-900">{t.products.seoText2}</strong>
          </p>
          <p className="leading-relaxed">
            <strong className="text-slate-900">{t.products.seoText3}</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
