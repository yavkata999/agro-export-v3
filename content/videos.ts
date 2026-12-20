type VideoItem = {
  slug: string;
  title: string;
  pageTitle: string;
  description: string;
  status: "soon" | "live";
  category: string;
  duration?: string;
};

export const VIDEOS: VideoItem[] = [
  {
    slug: "/video/izbor-na-trevna-smes",
    title: "Как да изберем подходяща тревна смес GlobalGrass",
    pageTitle: "Как да изберем подходяща тревна смес GlobalGrass",
    description:
      "Ръководство за избор според натоварването – двор, спортен терен или парк.",
    status: "soon",
    category: "Тревни смеси",
    duration: "10 мин",
  },
  {
    slug: "/video/torfeni-substrati-durpeta",
    title: "Тънкости при работа с професионални субстрати",
    pageTitle: "Тънкости при работа с професионални субстрати Durpeta",
    description:
      "Практически съвети за поливане, торене и пикиране за максимален добив.",
    status: "soon",
    category: "Торфени субстрати",
    duration: "12 мин",
  },
  {
    slug: "/video/organizacia-na-proizvodstvoto",
    title: "Оптимизация на производството със саксии",
    pageTitle: "Оптимизация на производството със саксии и тарелки",
    description: "Преглед на логистични решения за разсадници и оранжерии.",
    status: "soon",
    category: "Саксии",
    duration: "15 мин",
  },
];
