import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { products } from "../../../data/products";
import { useTranslation } from "react-i18next";
import {
  ShieldCheck,
  DoorOpen,
  Palette,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const MotionDiv = motion.div as any;

const DoorsApplicationPage: React.FC = () => {
  const { t } = useTranslation("applications");

  const benefits = t("doors.benefitsSection.benefits", {
    returnObjects: true,
  }) as { key: string; title: string; desc: string }[];

  const designCards = t("doors.designSection.cards", {
    returnObjects: true,
  }) as { key: string; title: string; desc: string }[];

  const designIcons: Record<string, React.ReactNode> = {
    plain: <DoorOpen size={24} className="text-brand-blue" />,
    cnc: <Palette size={24} className="text-brand-blue" />,
    decorative: <ShieldCheck size={24} className="text-brand-blue" />,
  };

  return (
    <div className="min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-dark text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=2070"
          alt="Modern Door"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent" />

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
              <span className="text-white">{t("doors.breadcrumbCurrent")}</span>
            </div>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("doors.sectionLabel")}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-2">
              {t("doors.headingLine1")}
            </h1>
            <h1 className="font-display text-5xl md:text-6xl font-black text-brand-red leading-tight mb-6">
              {t("doors.headingLine2")}
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-10 mx-auto">
              {t("doors.description")}
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {Object.entries(
                t("doors.pills", { returnObjects: true }) as Record<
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

      {/* SECTION 2: BENEFITS + IMAGES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <MotionDiv
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-0.5 bg-brand-blue" />
                <span className="text-brand-blue text-xs font-semibold uppercase tracking-[0.25em]">
                  {t("doors.benefitsSection.sectionLabel")}
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
                {t("doors.benefitsSection.headingLine1")}
              </h2>
              <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight mb-10">
                {t("doors.benefitsSection.headingLine2")}
              </h2>

              <div className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <MotionDiv
                    key={benefit.key}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100"
                  >
                    <ShieldCheck
                      size={20}
                      className="text-brand-blue shrink-0 mt-0.5"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </MotionDiv>
                ))}
              </div>
            </MotionDiv>

            {/* Staggered image grid — same pattern as About > Our Story */}
            <MotionDiv
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=400"
                  className="w-full h-full object-cover"
                  alt="CNC Door"
                />
              </div>
              <div className="rounded-2xl aspect-[3/4] mt-12 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400"
                  className="w-full h-full object-cover"
                  alt="Decorative Finish"
                />
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* SECTION 3: DESIGN OPTIONS */}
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
                {t("doors.designSection.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-blue" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("doors.designSection.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight">
              {t("doors.designSection.headingLine2")}
            </h2>
          </MotionDiv>

          <div className="grid md:grid-cols-3 gap-8">
            {designCards.map((card, idx) => (
              <MotionDiv
                key={card.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue/20 transition-colors">
                  {designIcons[card.key]}
                </div>
                <h3 className="font-display text-xl font-black text-slate-900 mb-3">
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

export default DoorsApplicationPage;
