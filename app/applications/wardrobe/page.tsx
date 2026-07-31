import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { products } from "../../../data/products";
import ProductCard from "../../../components/product/ProductCard";
import { CheckCircle2, Bed, Bath, Hotel, ChevronRight } from "lucide-react";

const MotionDiv = motion.div as any;

const WardrobeApplicationPage: React.FC = () => {
  const { t } = useTranslation("applications");
  const recommended = products.filter((p) =>
    ["pvc-wpc-ply", "prelaminate-ply"].includes(p.slug),
  );

  const useCases = t("wardrobe.useCasesSection.cards", {
    returnObjects: true,
  }) as { key: string; title: string; desc: string }[];

  const useCaseIcons: Record<string, React.ReactNode> = {
    bedrooms: <Bed size={24} className="text-brand-blue" />,
    bathrooms: <Bath size={24} className="text-brand-blue" />,
    hotels: <Hotel size={24} className="text-brand-blue" />,
  };

  const checklist = t("wardrobe.whyFixoboardSection.checklist", {
    returnObjects: true,
  }) as { key: string; title: string; desc: string }[];

  return (
    <div className="min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-dark text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=2070"
          alt="Wardrobe"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-brand-dark/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-32 text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 text-slate-400 text-xs mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                {t("shared.breadcrumb.home")}
              </Link>
              <ChevronRight size={12} />
              <Link
                to="/applications"
                className="hover:text-white transition-colors"
              >
                {t("shared.breadcrumb.applications")}
              </Link>
              <ChevronRight size={12} />
              <span className="text-white">
                {t("wardrobe.breadcrumbCurrent")}
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("wardrobe.sectionLabel")}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-2">
              {t("wardrobe.headingLine1")}
            </h1>
            <h1 className="font-display text-5xl md:text-6xl font-black text-brand-red leading-tight mb-6">
              {t("wardrobe.headingLine2")}
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-10 mx-auto">
              {t("wardrobe.description")}
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {Object.entries(
                t("wardrobe.pills", { returnObjects: true }) as Record<
                  string,
                  string
                >,
              ).map(([key, label]) => (
                <span
                  key={key}
                  className="px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider border bg-white/10 text-white border-white/20"
                >
                  {label}
                </span>
              ))}
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* SECTION 2: USE CASES GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-0.5 bg-brand-blue" />
              <span className="text-brand-blue text-xs font-semibold uppercase tracking-[0.25em]">
                {t("wardrobe.useCasesSection.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-blue" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("wardrobe.useCasesSection.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight">
              {t("wardrobe.useCasesSection.headingLine2")}
            </h2>
          </MotionDiv>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, idx) => (
              <MotionDiv
                key={useCase.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue/20 transition-colors">
                  {useCaseIcons[useCase.key]}
                </div>
                <h3 className="font-display text-xl font-black text-slate-900 mb-3">
                  {useCase.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {useCase.desc}
                </p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY FIXOBOARD + PRODUCTS */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left: checklist */}
            <MotionDiv
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-0.5 bg-brand-red" />
                <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                  {t("wardrobe.whyFixoboardSection.sectionLabel")}
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-black text-white leading-tight mb-2">
                {t("wardrobe.whyFixoboardSection.headingLine1")}
              </h2>
              <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight mb-10">
                {t("wardrobe.whyFixoboardSection.headingLine2")}
              </h2>

              <div className="space-y-4">
                {checklist.map((item, idx) => (
                  <MotionDiv
                    key={item.key}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex gap-4 items-start p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-brand-blue shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm leading-relaxed">
                      <strong className="text-white">{item.title}:</strong>{" "}
                      {item.desc}
                    </span>
                  </MotionDiv>
                ))}
              </div>
            </MotionDiv>

            {/* Right: product cards */}
            <MotionDiv
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {recommended.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </MotionDiv>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WardrobeApplicationPage;
