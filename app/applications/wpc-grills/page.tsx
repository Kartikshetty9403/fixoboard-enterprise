import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Grid,
  CheckCircle2,
  Scissors,
  Paintbrush,
  ChevronRight,
} from "lucide-react";

const MotionDiv = motion.div as any;

const WPCGrillsApplicationPage: React.FC = () => {
  const { t } = useTranslation("applications");

  const featureIcons: Record<string, React.ReactNode> = {
    cncCutting: <Scissors size={20} className="text-brand-blue" />,
    lightweight: <CheckCircle2 size={20} className="text-brand-blue" />,
    directFinishing: <Paintbrush size={20} className="text-brand-blue" />,
  };

  return (
    <div className="min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-dark text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=2070"
          alt="WPC Grills"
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
                {t("wpcGrills.breadcrumbCurrent")}
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("wpcGrills.sectionLabel")}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-2">
              {t("wpcGrills.headingLine1")}
            </h1>
            <h1 className="font-display text-5xl md:text-6xl font-black text-brand-red leading-tight mb-6">
              {t("wpcGrills.headingLine2")}
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-10 mx-auto">
              {t("wpcGrills.description")}
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {Object.entries(
                t("wpcGrills.pills", { returnObjects: true }) as Record<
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

      {/* SECTION 2: FEATURES + IMAGE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <MotionDiv
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-0.5 bg-brand-blue" />
                <span className="text-brand-blue text-xs font-semibold uppercase tracking-[0.25em]">
                  {t("wpcGrills.featuresSection.sectionLabel")}
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
                {t("wpcGrills.featuresSection.headingLine1")}
              </h2>
              <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight mb-10">
                {t("wpcGrills.featuresSection.headingLine2")}
              </h2>

              <div className="space-y-6">
                {(
                  t("wpcGrills.featuresSection.cards", {
                    returnObjects: true,
                  }) as { key: string; title: string; desc: string }[]
                ).map((item, idx) => (
                  <MotionDiv
                    key={item.key}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex gap-5 items-start"
                  >
                    <div className="w-10 h-10 bg-brand-blue/10 rounded-xl flex items-center justify-center shrink-0">
                      {featureIcons[item.key]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1">
                        {item.title}
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </MotionDiv>
                ))}
              </div>
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 border border-slate-100 rounded-2xl" />
              <img
                src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800"
                className="relative rounded-2xl w-full h-96 object-cover"
                alt="Decorative Grill"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl border border-slate-100 p-5 hidden md:block">
                <div className="border-l-2 border-brand-red pl-4">
                  <span className="block text-2xl font-black font-display text-slate-900">
                    {t("wpcGrills.featuresSection.statBadge.value")}
                  </span>
                  <span className="text-[11px] text-slate-400 uppercase tracking-widest">
                    {t("wpcGrills.featuresSection.statBadge.label")}
                  </span>
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERIOR + EXTERIOR SCOPE */}
      <section className="py-24 bg-slate-50">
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
                {t("wpcGrills.scopeSection.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-blue" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("wpcGrills.scopeSection.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight">
              {t("wpcGrills.scopeSection.headingLine2")}
            </h2>
          </MotionDiv>

          <div className="grid md:grid-cols-2 gap-8">
            {(
              t("wpcGrills.scopeSection.cards", {
                returnObjects: true,
              }) as {
                key: string;
                badge: string;
                title: string;
                desc: string;
              }[]
            ).map((card, idx) => (
              <MotionDiv
                key={card.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-10 bg-white rounded-2xl border border-slate-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-0.5 bg-brand-red" />
                  <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-black text-slate-900 mb-4">
                  {card.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WPCGrillsApplicationPage;
