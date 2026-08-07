import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Send,
  ChevronRight,
  CheckCircle2,
  ClipboardList,
  ChevronDown,
  ShieldCheck,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Award,
  Globe,
  Factory,
  History as HistoryIcon,
} from "lucide-react";

const MotionDiv = motion.div as any;

const GetQuotePage: React.FC = () => {
  const { t } = useTranslation("getQuote");
  type FormStatus = "idle" | "submitting" | "success" | "error";

  const [quoteData, setQuoteData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    productCategory: "",
    application: "",
    quantity: "",
    thicknessSize: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const handleQuoteChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setQuoteData({ ...quoteData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setFormError(null);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quoteData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setFormStatus("success");
      setQuoteData({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        productCategory: "",
        application: "",
        quantity: "",
        thicknessSize: "",
        message: "",
      });
      setTimeout(() => setFormStatus("idle"), 5000);
    } catch (err: any) {
      setFormStatus("error");
      setFormError(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* ── SECTION 1: HERO ── */}
      <section className="relative pt-40 pb-32 bg-brand-dark overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2070"
            alt=""
            className="w-full h-full object-cover opacity-10"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-brand-dark/70" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-slate-400 text-xs mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                {t("common:nav.home")}
              </Link>
              <ChevronRight size={12} />
              <span className="text-white">{t("hero.breadcrumbCurrent")}</span>
            </div>

            {/* Section label */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("hero.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-red" />
            </div>

            {/* Two-line heading */}
            <h1 className="font-display text-4xl md:text-5xl font-black text-white leading-tight mb-2">
              {t("hero.headingLine1")}
            </h1>
            <h1 className="font-display text-4xl md:text-5xl font-black text-brand-red leading-tight mb-6">
              {t("hero.headingLine2")}
            </h1>

            <p className="text-slate-400 text-base leading-relaxed max-w-2xl mx-auto">
              {t("hero.description")}
            </p>
          </MotionDiv>
        </div>
      </section>

      {/* ── SECTION 2: TRUST STRIP ── */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(
              t("trustStrip", { returnObjects: true }) as Record<
                string,
                string
              >,
            ).map(([key, text], idx) => {
              const icons: Record<string, React.ReactNode> = {
                response: <Clock size={18} />,
                sgsTested: <ShieldCheck size={18} />,
                pricingSupport: <Award size={18} />,
                applicationAdvice: <CheckCircle2 size={18} />,
              };
              return (
                <MotionDiv
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-center justify-center gap-3"
                >
                  <div className="w-9 h-9 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red shrink-0">
                    {icons[key]}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 leading-tight">
                    {text}
                  </span>
                </MotionDiv>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: QUOTE REQUEST FORM ── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("form.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-red" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("form.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight mb-6">
              {t("form.headingLine2")}
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              {t("form.description")}
            </p>
          </MotionDiv>

          {/* Form card */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-8 md:p-12 border border-slate-100 shadow-sm">
              {/* Success state */}
              {formStatus === "success" ? (
                <MotionDiv
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="py-16 text-center"
                >
                  <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="text-green-500" size={32} />
                  </div>
                  <h3 className="font-display text-2xl font-black text-slate-900 mb-2">
                    {t("form.success.title")}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-md mx-auto mb-8">
                    {t("form.success.description")}
                  </p>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:gap-4 transition-all duration-200"
                  >
                    {t("form.sucess.continueLink")} <ArrowRight size={15} />
                  </Link>
                </MotionDiv>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid md:grid-cols-2 gap-6"
                >
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.fullName")}
                    </label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      value={quoteData.fullName}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.fullName")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.companyName")}
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={quoteData.companyName}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.companyName")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.email")}
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={quoteData.email}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.email")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.phone")}
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={quoteData.phone}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.phone")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all"
                    />
                  </div>

                  {/* Product Category */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.productCategory")}
                    </label>
                    <div className="relative">
                      <select
                        required
                        name="productCategory"
                        value={quoteData.productCategory}
                        onChange={handleQuoteChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                             focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                             transition-all appearance-none pr-10 text-slate-700"
                      >
                        <option value="">
                          {t("form.selectPlaceholders.productCategory")}
                        </option>
                        <option value="pvc-wpc-ply">
                          {t("form.productCategoryOptions.pvcWpcPly")}
                        </option>
                        <option value="wpc-door">
                          {t("form.productCategoryOptions.wpcDoor")}
                        </option>
                        <option value="prelaminate-ply">
                          {t("form.productCategoryOptions.prelaminatePly")}
                        </option>
                        <option value="wpc-door-frames">
                          {t("form.productCategoryOptions.wpcDoorFrames")}
                        </option>
                        <option value="pvc-marble-sheets">
                          {t("form.productCategoryOptions.pvcMarbleSheets")}
                        </option>
                      </select>
                      <ChevronDown
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        size={16}
                      />
                    </div>
                  </div>

                  {/* Application */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.application")}
                    </label>
                    <div className="relative">
                      <select
                        required
                        name="application"
                        value={quoteData.application}
                        onChange={handleQuoteChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                             focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                             transition-all appearance-none pr-10 text-slate-700"
                      >
                        <option value="">
                          {t("form.selectPlaceholders.application")}
                        </option>
                        <option value="kitchen">
                          {t("form.applicationOptions.kitchen")}
                        </option>
                        <option value="wardrobe">
                          {t("form.applicationOptions.wardrobe")}
                        </option>
                        <option value="office">
                          {t("form.applicationOptions.office")}
                        </option>
                        <option value="grills">
                          {t("form.applicationOptions.grills")}
                        </option>
                        <option value="3d-panels">
                          {t("form.applicationOptions.threeDPanels")}
                        </option>
                        <option value="shuttering">
                          {t("form.applicationOptions.shuttering")}
                        </option>
                        <option value="other">
                          {t("form.applicationOptions.other")}
                        </option>
                      </select>
                      <ChevronDown
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        size={16}
                      />
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.quantity")}
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={quoteData.quantity}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.quantity")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all"
                    />
                  </div>

                  {/* Thickness */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.thicknessSize")}
                    </label>
                    <input
                      type="text"
                      name="thicknessSize"
                      value={quoteData.thicknessSize}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.thicknessSize")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {t("form.labels.message")}
                    </label>
                    <textarea
                      rows={4}
                      name="message"
                      value={quoteData.message}
                      onChange={handleQuoteChange}
                      placeholder={t("form.placeholders.message")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-blue/40 focus:border-brand-blue
                           transition-all resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="md:col-span-2 space-y-3">
                    {formStatus === "error" && (
                      <p className="text-brand-red text-sm font-medium">
                        {formError}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark
                           disabled:opacity-50 disabled:cursor-not-allowed
                           text-white px-8 py-3 rounded-xl text-sm font-bold uppercase tracking-wider
                           transition-all hover:scale-[1.02] shadow-lg shadow-brand-red/20"
                    >
                      {formStatus === "submitting" ? (
                        t("form.submittingButton")
                      ) : (
                        <>
                          {t("form.submitButton")} <Send size={15} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* ── SECTION 4: WHAT HAPPENS NEXT ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-0.5 bg-brand-blue" />
              <span className="text-brand-blue text-xs font-semibold uppercase tracking-[0.25em]">
                {t("process.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-blue" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("process.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight">
              {t("process.headingLine2")}
            </h2>
          </MotionDiv>

          {/* Steps grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(
              t("process.steps", { returnObjects: true }) as {
                key: string;
                step: string;
                title: string;
                desc: string;
              }[]
            ).map((item, idx) => {
              const icons: Record<string, React.ReactNode> = {
                review: <ClipboardList size={28} />,
                suitability: <Factory size={28} />,
                pricing: <ShieldCheck size={28} />,
                contact: <Phone size={28} />,
              };
              return (
                <MotionDiv
                  key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group"
                >
                  <div
                    className="p-8 bg-slate-50 rounded-2xl border border-slate-100
                            hover:shadow-lg hover:border-brand-blue/20
                            transition-all duration-300 h-full"
                  >
                    {/* Step number */}
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-red mb-4 block">
                      {t("process.stepLabel")} {item.step}
                    </span>

                    {/* Icon */}
                    <div
                      className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center
                              text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white
                              transition-all duration-300"
                    >
                      {icons[item.key]}
                    </div>

                    {/* Text */}
                    <h3 className="font-display text-lg font-black text-slate-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </MotionDiv>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: NEED IMMEDIATE ASSISTANCE ── */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="text-brand-red text-xs font-semibold uppercase tracking-[0.25em]">
                {t("assistance.sectionLabel")}
              </span>
              <div className="w-6 h-0.5 bg-brand-red" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
              {t("assistance.headingLine1")}
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-red leading-tight">
              {t("assistance.headingLine2")}
            </h2>
          </MotionDiv>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-2xl mx-auto">
            {/* Phone */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full md:w-auto"
            >
              <a
                href="tel:+919930349472"
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100
                     shadow-sm hover:shadow-lg hover:border-brand-blue/20
                     transition-all duration-300 group w-full md:w-auto"
              >
                <div
                  className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center
                          text-brand-blue group-hover:bg-brand-blue group-hover:text-white
                          transition-all duration-300 shrink-0"
                >
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1">
                    {t("assistance.phoneCard.label")}
                  </span>
                  <span className="font-display font-black text-slate-900 text-lg">
                    +91 99303 49472
                  </span>
                </div>
              </a>
            </MotionDiv>

            {/* Divider */}
            <span className="text-slate-300 font-semibold hidden md:block">
              {t("assistance.orDivider")}
            </span>

            {/* Email */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full md:w-auto"
            >
              <a
                href="mailto:info@fixoboard.com"
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100
                     shadow-sm hover:shadow-lg hover:border-brand-blue/20
                     transition-all duration-300 group w-full md:w-auto"
              >
                <div
                  className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center
                          text-brand-red group-hover:bg-brand-red group-hover:text-white
                          transition-all duration-300 shrink-0"
                >
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1">
                    {t("assistance.emailCard.label")}
                  </span>
                  <span className="font-display font-black text-slate-900 text-lg">
                    info@fixoboard.com
                  </span>
                </div>
              </a>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: TRUST SIGNAL STRIP ── */}
      <section className="py-12 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="py-12 bg-brand-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-wrap justify-between items-center gap-8
                 opacity-50 grayscale hover:grayscale-0 hover:opacity-100
                 transition-all duration-700"
              >
                {Object.entries(
                  t("trustSignals", { returnObjects: true }) as Record<
                    string,
                    string
                  >,
                ).map(([key, text]) => {
                  const icons: Record<string, React.ReactNode> = {
                    sgsCertified: <CheckCircle2 size={16} />,
                    leadFree: <CheckCircle2 size={16} />,
                    panIndia: <Globe size={16} />,
                    legacy: <HistoryIcon size={16} />,
                  };
                  return (
                    <div
                      key={key}
                      className="flex items-center gap-2 text-white"
                    >
                      <span className="text-brand-red">{icons[key]}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                        {text}
                      </span>
                    </div>
                  );
                })}
              </MotionDiv>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default GetQuotePage;
