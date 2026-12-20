export const origin = "https://agro-export.com";
const name = "Агро Експорт Импорт";
export const company = {
  name,
  fullName: name + " ООД",
  legalName: '"Агро Експорт-Импорт" ООД',
  registration: "103164689",
  registeredAddress: 'гр. Варна, ул. "Иван Аксаков" № 26',
  postalAddress: 'гр. Варна, ул. "Орех" №2',
  warehouseAddress: "ул. Орех № 2, Варна",
  map: "https://maps.google.com/?q=Varna+ul+Oreh+2",
  phone: "0887 609 587",
  warehousePhone: "0876 755 443",
  hours: "Пон – Пет: 09:00 – 17:30",
  email: "agro_export@abv.bg",
};

export const analytics = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID,
  shinyStat: "AgroExport",
};

// All three values are public in the exported site.
export const emailJs = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

export const NAV_LINKS = [
  { href: "/", label: "Начало" },
  { href: "/produkti", label: "Продукти" },
  { href: "/marki", label: "Марки" },
  { href: "/video", label: "Видео" },
  { href: "/za-nas", label: "За нас" },
  { href: "/kontakti", label: "Контакти" },
];

type RegionalContact = {
  region: string;
  details: string;
  phone: string;
  extra?: string;
};

export const regionalContacts: RegionalContact[] = [
  {
    region: "София и съседни области",
    details: "Продажби и обслужване и доставки до клиенти",
    phone: "0889 427 439",
  },
  {
    region: "гр. Бяла (Русе)",
    details: "Бул. Колю Фичето № 25",
    phone: "0897 963 106",
  },
  { region: "Добрич", details: "Агроцентър", phone: "0895 504 930" },
  { region: "Айтос", details: "Регионален дистрибутор", phone: "0897 963 118" },
  { region: "Гоце Делчев", details: "Дистрибутор", phone: "0884 553 650" },
];
