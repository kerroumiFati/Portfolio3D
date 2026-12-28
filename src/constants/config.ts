type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: (
    {
      form: {
        name: {
          span: string;
          placeholder: string;
        };
        email: {
          span: string;
          placeholder: string;
        };
        message: {
          span: string;
          placeholder: string;
        };
      };
    } & TSection
  );
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
  translations?: {
    fr: {
      hero: { p: string[] };
      sections: {
        about: Required<TSection>;
        experience: TSection;
        feedbacks: TSection;
        works: Required<TSection>;
        contact: TSection & {
          form: {
            name: { span: string; placeholder: string };
            email: { span: string; placeholder: string };
            message: { span: string; placeholder: string };
          };
        };
      };
    };
  };
};

export const config: TConfig = {
  translations: {
    fr: {
      hero: {
        p: [
          "Je développe des logiciels métier, des ERP",
          "et des applications connectées au matériel",
        ],
      },
      sections: {
        about: {
          p: "Introduction",
          h2: "Aperçu.",
          content:
            "Ingénieure en informatique avec 4 ans d’expérience dans le développement de logiciels métier : ERP (ERPNext, Frappe, Django), pointage biométrique et par caméras, distribution avec application mobile, laboratoire connecté aux balances, pont-bascule. Je travaille en Python et JavaScript (React, Node.js, Electron), sur le web, le desktop et le mobile, et je relie les logiciels au matériel du terrain.",
        },
        experience: {
          p: "Ce que j'ai fait jusqu'à présent",
          h2: "Expérience professionnelle.",
        },
        feedbacks: {
          p: "Ce que disent les autres",
          h2: "Témoignages.",
        },
        works: {
          p: "Mes projets",
          h2: "Projets.",
          content:
            "Des logiciels utilisés en entreprise. Le code appartient aux clients, donc chaque carte présente le projet, sa capture et les technologies utilisées.",
        },
        contact: {
          p: "Me contacter",
          h2: "Contact.",
          form: {
            name: { span: "Votre nom", placeholder: "Quel est votre nom ?" },
            email: {
              span: "Votre email",
              placeholder: "Quel est votre email ?",
            },
            message: {
              span: "Votre message",
              placeholder: "Que souhaitez-vous dire ?",
            },
          },
        },
      },
    },
  },
  html: {
    title: "KERROUMI  fatima zohra ",
    fullName: "KERROUMI  fatima zohra",
    email: "KerroumiZahra.fatima@mail.com",
  },
  hero: {
    name: "KERROUMI  fatima zohra",
    p: ["I build business software, ERP", "and hardware-connected applications"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `Computer engineer with 4 years of experience building business
      software: ERP (ERPNext, Frappe, Django), biometric and camera-based
      attendance, a distribution solution with its mobile app, a laboratory
      application connected to weighing scales, and a weighbridge integration.
      I work with Python and JavaScript (React, Node.js, Electron) across web,
      desktop and mobile, and I connect software to real-world hardware.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Software used by real companies. The code belongs to the clients,
    so each card shows the project, a screenshot and the technologies used.`,
    },
  },
};
