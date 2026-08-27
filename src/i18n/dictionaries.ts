import 'server-only';

const dictionaries = {
  fr: {
    nav: {
      services: "Services",
      projects: "Projets",
      bookings: "Réservations",
      contact: "Nous Contacter",
    },
    hero: {
      headline: "VIVEZ MIEUX,",
      subheadline: "VIVEZ LE LUXE",
      desc1: "Élevez votre expérience de conduite. Une expertise de pointe en mécanique et préparation pour les passionnés.",
      desc2: "Précision chirurgicale et performance pure. Confiez-nous votre véhicule pour un service hors pair.",
      cta: "Contactez-nous",
    },
    services: {
      title: "ATELIER DE",
      titleHighlight: "MÉCANIQUE",
      items: [
        {
          title: "Service, Réparation & Expertise",
          description: "Un problème mécanique ? Notre processus est simple : nous inspectons rigoureusement votre véhicule, établissons un diagnostic précis, et effectuons les réparations avec des pièces de première qualité pour garantir votre sécurité et la longévité de votre moteur.",
          image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Modifications & Performances",
          description: "Envie d'une amélioration ? Que ce soit pour de nouvelles jantes, l'installation de combinés filetés (coilovers), ou une ligne d'échappement sport, nous vous conseillons sur les meilleures pièces, réalisons une installation millimétrée et ajustons la géométrie pour des performances optimales.",
          image: "https://images.unsplash.com/photo-1599408018304-4537703dd28a?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Diagnostic Avancé",
          description: "Un voyant allumé au tableau de bord ? Plutôt que de changer des pièces à l'aveugle, nous branchons votre véhicule sur nos outils de diagnostic de pointe. Nous identifions la source exacte de la panne électronique ou mécanique pour une intervention chirurgicale et économique.",
          image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Pneumatique & Stockage",
          description: "Changement de saison ? Nous nous occupons du montage, de l'équilibrage haute précision et de la géométrie de vos pneus. Profitez également de notre service de gardiennage sécurisé pour stocker vos roues d'été ou d'hiver dans des conditions idéales.",
          image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?q=80&w=2000&auto=format&fit=crop"
        }
      ]
    },
    gallery: {
      title: "Dernières",
      titleHighlight: "Réalisations",
      subtitle: "Soyez témoins de notre maîtrise en ingénierie."
    },
    reservation: {
      title: "Réserver une",
      titleHighlight: "Consultation",
      subtitle: "Réservez votre créneau avec nos maîtres techniciens.",
      name: "Nom Complet",
      email: "Adresse E-mail",
      phone: "Numéro de Téléphone",
      brand: "Marque",
      model: "Modèle",
      date: "Date Souhaitée",
      serviceLabel: "Service Requis",
      services: {
        select: "Sélectionnez un Service",
        ecu: "Réparation & Entretien",
        fab: "Modifications & Performances",
        aero: "Pneumatique & Gardiennage",
        dyno: "Diagnostic Électronique",
        other: "Autre"
      },
      cta: "Demander une Réservation",
      errorMsg: "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
      successMsg: "Merci ! Votre demande de réservation a été envoyée."
    },
    footer: {
      address1: "Rue de Bourgogne 9a",
      address2: "2000 Neuchâtel",
      directions: "Itinéraire",
      rights: "HKS Automobiles. Tous droits réservés."
    }
  },
  en: {
    nav: {
      services: "Services",
      projects: "Projects",
      bookings: "Bookings",
      contact: "Contact Us",
    },
    hero: {
      headline: "LIVE BETTER,",
      subheadline: "LIVE LUXURY",
      desc1: "Elevate your driving experience. High-end mechanical expertise and tuning for automotive purists.",
      desc2: "Surgical precision and pure performance. Entrust us with your vehicle for unmatched service.",
      cta: "Get In Touch",
    },
    services: {
      title: "MECHANICAL",
      titleHighlight: "WORKSHOP",
      items: [
        {
          title: "Service, Repair & Expertise",
          description: "Having car trouble? Our process is straightforward: we rigorously inspect your vehicle, provide an accurate diagnosis, and perform repairs using premium parts to ensure your safety and engine longevity.",
          image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Modifications & Performance",
          description: "Looking for an upgrade? Whether it's new rims, installing coilovers, or a custom exhaust system, we advise you on the best parts, perform a flawless installation, and tune the geometry for optimal track or street performance.",
          image: "https://images.unsplash.com/photo-1599408018304-4537703dd28a?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Advanced Diagnostics",
          description: "Check engine light on? Instead of blindly swapping parts, we connect your vehicle to our state-of-the-art diagnostic tools. We pinpoint the exact electronic or mechanical fault for a cost-effective, surgical fix.",
          image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Tires & Storage",
          description: "Season changing? We handle mounting, high-precision balancing, and alignment of your tires. Take advantage of our secure storage service to keep your summer or winter wheels in perfect condition.",
          image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?q=80&w=2000&auto=format&fit=crop"
        }
      ]
    },
    gallery: {
      title: "Latest",
      titleHighlight: "Builds",
      subtitle: "Witness our engineering mastery."
    },
    reservation: {
      title: "Book a",
      titleHighlight: "Consultation",
      subtitle: "Secure your slot with our master technicians.",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      brand: "Brand",
      model: "Model",
      date: "Preferred Date",
      serviceLabel: "Service Required",
      services: {
        select: "Select Service Type",
        ecu: "Repair & Maintenance",
        fab: "Modifications & Performance",
        aero: "Tires & Storage",
        dyno: "Diagnostics",
        other: "Other"
      },
      cta: "Request Reservation",
      errorMsg: "An error occurred while sending your message. Please try again.",
      successMsg: "Thank you! Your reservation request has been sent."
    },
    footer: {
      address1: "1337 Apex Avenue",
      address2: "Cyber City, Neo District 2049",
      directions: "Get Directions",
      rights: "HKS Automobiles. All rights reserved."
    }
  },
  de: {
    nav: {
      services: "Leistungen",
      projects: "Projekte",
      bookings: "Buchungen",
      contact: "Kontakt",
    },
    hero: {
      headline: "BESSER LEBEN,",
      subheadline: "LUXUS LEBEN",
      desc1: "Steigern Sie Ihr Fahrerlebnis. Hochwertige mechanische Expertise und Tuning für Automobil-Puristen.",
      desc2: "Chirurgische Präzision und pure Leistung. Vertrauen Sie uns Ihr Fahrzeug an für unvergleichlichen Service.",
      cta: "Kontakt Aufnehmen",
    },
    services: {
      title: "KFZ",
      titleHighlight: "WERKSTATT",
      items: [
        {
          title: "Service, Reparatur & Expertise",
          description: "Probleme mit dem Auto? Unser Prozess ist einfach: Wir prüfen Ihr Fahrzeug gründlich, stellen eine genaue Diagnose und führen Reparaturen mit Premium-Teilen durch, um Ihre Sicherheit zu gewährleisten.",
          image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Modifikationen & Leistung",
          description: "Möchten Sie ein Upgrade? Ob neue Felgen, der Einbau von Gewindefahrwerken oder eine Sportauspuffanlage – wir beraten Sie zu den besten Teilen, führen den Einbau durch und stimmen die Geometrie ab.",
          image: "https://images.unsplash.com/photo-1599408018304-4537703dd28a?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Erweiterte Diagnose",
          description: "Motorkontrollleuchte an? Anstatt blind Teile auszutauschen, schließen wir Ihr Fahrzeug an unsere modernsten Diagnosegeräte an, um den genauen elektronischen oder mechanischen Fehler zu lokalisieren.",
          image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop"
        },
        {
          title: "Reifen & Lagerung",
          description: "Jahreszeitenwechsel? Wir kümmern uns um Montage, hochpräzises Auswuchten und Spureinstellung. Nutzen Sie auch unseren sicheren Einlagerungsservice für Ihre Sommer- oder Winterräder.",
          image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?q=80&w=2000&auto=format&fit=crop"
        }
      ]
    },
    gallery: {
      title: "Neueste",
      titleHighlight: "Projekte",
      subtitle: "Erleben Sie unsere Ingenieurskunst."
    },
    reservation: {
      title: "Beratung",
      titleHighlight: "Buchen",
      subtitle: "Sichern Sie sich Ihren Termin bei unseren Meistertechnikern.",
      name: "Vollständiger Name",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      brand: "Marke",
      model: "Modell",
      date: "Wunschdatum",
      serviceLabel: "Benötigter Service",
      services: {
        select: "Service Wählen",
        ecu: "Reparatur & Wartung",
        fab: "Modifikationen",
        aero: "Reifen & Lagerung",
        dyno: "Diagnose",
        other: "Andere"
      },
      cta: "Reservierung Anfragen",
      errorMsg: "Beim Senden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
      successMsg: "Vielen Dank! Ihre Reservierungsanfrage wurde gesendet."
    },
    footer: {
      address1: "1337 Apex Avenue",
      address2: "Cyber City, Neo District 2049",
      directions: "Wegbeschreibung",
      rights: "HKS Automobiles. Alle Rechte vorbehalten."
    }
  }
};

export type Locale = keyof typeof dictionaries;
export type Dictionary = typeof dictionaries['fr'];

export const getDictionary = async (locale: Locale) => dictionaries[locale] || dictionaries.fr;
