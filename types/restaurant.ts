export type Restaurant = {
  name: string;
  slogan: string;
  description: string;
  location: string;
  address: string;
  phone: string;
  whatsappPhone: string;
  developerWhatsappPhone: string;
  email: string;
  hours: {
    weekdays: string;
    sunday: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
  };
  businessValueTexts: string[];
};
