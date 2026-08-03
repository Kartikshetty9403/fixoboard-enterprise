import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { products } from "../../../data/products";
import ProductCard from "../../../components/product/ProductCard";
import {
  RefreshCw,
  Droplets,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const MotionDiv = motion.div as any;

const ShutteringApplicationPage: React.FC = () => {
  const { t } = useTranslation("applications");
  const product = products.find((p) => p.slug === "pvc-wpc-ply");

  const featureIcons: Record<string, React.ReactNode> = {
    reusability: <RefreshCw size={24} className="text-brand-blue" />,
    zeroWaterSoak: <Droplets size={24} className="text-brand-blue" />,
    mirrorFinish: <ShieldAlert size={24} className="text-brand-blue" />,
  };

  return (
    <div className="min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-dark text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1590674899484-13da0d1b58f5?auto=format&fit=crop&q=80&w=2070"
          alt="Construction Site"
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
                {t("shuttering.breadcrumbCurrent")}
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("shuttering.sectionLabel")}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-2">
              {t("shuttering.headingLine1")}
            </h1>
            <h1 className="font-display text-5xl md:text-6xl font-black text-brand-red leading-tight mb-6">
              {t("shuttering.headingLine2")}
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-10 mx-auto">
              {t("shuttering.description")}
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {Object.entries(
                t("shuttering.pills", { returnObjects: true }) as Record<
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

      {/* SECTION 2: FEATURES GRID */}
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
                {t("shuttering.featuresSection.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-blue" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("shuttering.featuresSection.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight">
              {t("shuttering.featuresSection.headingLine2")}
            </h2>
          </MotionDiv>

          <div className="grid md:grid-cols-3 gap-8">
            {(
              t("shuttering.featuresSection.cards", {
                returnObjects: true,
              }) as { key: string; title: string; desc: string }[]
            ).map((feature, idx) => (
              <MotionDiv
                key={feature.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue/20 transition-colors">
                  {featureIcons[feature.key]}
                </div>
                <h3 className="font-display text-xl font-black text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </MotionDiv>
            ))}
          </div>

          {/* Technical superiority + product card */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 p-12 bg-slate-50 rounded-2xl border border-slate-200"
          >
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-6 h-0.5 bg-brand-red" />
                  <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                    {t("shuttering.technicalSection.sectionLabel")}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-black text-slate-900 leading-tight mb-2">
                  {t("shuttering.technicalSection.headingLine1")}
                </h2>
                <h2 className="font-display text-3xl font-black text-brand-red leading-tight mb-6">
                  {t("shuttering.technicalSection.headingLine2")}
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  {t("shuttering.technicalSection.description")}
                </p>
                <div className="space-y-4">
                  {(
                    t("shuttering.technicalSection.checklist", {
                      returnObjects: true,
                    }) as { key: string; text: string }[]
                  ).map((item, idx) => (
                    <MotionDiv
                      key={item.key}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-brand-blue shrink-0"
                      />
                      <span className="text-slate-600 text-sm">
                        {item.text}
                      </span>
                    </MotionDiv>
                  ))}
                </div>
              </div>

              {product && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                  <ProductCard product={product} />
                </div>
              )}
            </div>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
};

export default ShutteringApplicationPage;
