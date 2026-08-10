import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import each language's translation namespaces here as you build them.
import enCommon from "./locales/en/common.json";
import esCommon from "./locales/es/common.json";
import frCommon from "./locales/fr/common.json";
import arCommon from "./locales/ar/common.json";
import zhCommon from "./locales/zh/common.json";

// Page-specific namespaces are added alongside "common" as each page
// gets translated — keeps common.json scoped to truly shared UI strings.

//Home
import enHome from "./locales/en/home.json";
import esHome from "./locales/es/home.json";
import frHome from "./locales/fr/home.json";
import arHome from "./locales/ar/home.json";
import zhHome from "./locales/zh/home.json";

//About
import enAbout from "./locales/en/about.json";
import esAbout from "./locales/es/about.json";
import frAbout from "./locales/fr/about.json";
import arAbout from "./locales/ar/about.json";
import zhAbout from "./locales/zh/about.json";

//Products
import enProducts from "./locales/en/products.json";
import esProducts from "./locales/es/products.json";
import frProducts from "./locales/fr/products.json";
import arProducts from "./locales/ar/products.json";
import zhProducts from "./locales/zh/products.json";

//Applications
import enApplications from "./locales/en/applications.json";
import esApplications from "./locales/es/applications.json";
import frApplications from "./locales/fr/applications.json";
import arApplications from "./locales/ar/applications.json";
import zhApplications from "./locales/zh/applications.json";

//Certifications
import enCertifications from "./locales/en/certifications.json";
import esCertifications from "./locales/es/certifications.json";
import frCertifications from "./locales/fr/certifications.json";
import arCertifications from "./locales/ar/certifications.json";
import zhCertifications from "./locales/zh/certifications.json";

//Gallery
import enGallery from "./locales/en/gallery.json";
import esGallery from "./locales/es/gallery.json";
import frGallery from "./locales/fr/gallery.json";
import arGallery from "./locales/ar/gallery.json";
import zhGallery from "./locales/zh/gallery.json";

//News
import enNews from "./locales/en/news.json";
import esNews from "./locales/es/news.json";
import frNews from "./locales/fr/news.json";
import arNews from "./locales/ar/news.json";
import zhNews from "./locales/zh/news.json";

//Contact
import enContact from "./locales/en/contact.json";
import esContact from "./locales/es/contact.json";
import frContact from "./locales/fr/contact.json";
import arContact from "./locales/ar/contact.json";
import zhContact from "./locales/zh/contact.json";

//Get-Quote
import enGetQuote from "./locales/en/getQuote.json";
import esGetQuote from "./locales/es/getQuote.json";
import frGetQuote from "./locales/fr/getQuote.json";
import arGetQuote from "./locales/ar/getQuote.json";
import zhGetQuote from "./locales/zh/getQuote.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
        home: enHome,
        about: enAbout,
        products: enProducts,
        applications: enApplications,
        certifications: enCertifications,
        gallery: enGallery,
        news: enNews,
        contact: enContact,
        getQuote: enGetQuote,
      },
      es: {
        common: esCommon,
        home: esHome,
        about: esAbout,
        products: esProducts,
        applications: esApplications,
        certifications: esCertifications,
        gallery: esGallery,
        news: esNews,
        contact: esContact,
        getQuote: esGetQuote,
      },
      fr: {
        common: frCommon,
        home: frHome,
        about: frAbout,
        products: frProducts,
        applications: frApplications,
        certifications: frCertifications,
        gallery: frGallery,
        news: frNews,
        contact: frContact,
        getQuote: frGetQuote,
      },
      ar: {
        common: arCommon,
        home: arHome,
        about: arAbout,
        products: arProducts,
        applications: arApplications,
        certifications: arCertifications,
        gallery: arGallery,
        news: arNews,
        contact: arContact,
        getQuote: arGetQuote,
      },
      zh: {
        common: zhCommon,
        home: zhHome,
        about: zhAbout,
        products: zhProducts,
        applications: zhApplications,
        certifications: zhCertifications,
        gallery: zhGallery,
        news: zhNews,
        contact: zhContact,
        getQuote: zhGetQuote,
      },
    },
    fallbackLng: "en", // if a key is missing in the active language, show English rather than a blank
    defaultNS: "common",
    interpolation: {
      escapeValue: false, // React already escapes output, so i18next doesn't need to do it again
    },
  });

export default i18n;
