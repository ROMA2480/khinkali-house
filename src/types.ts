export type Language = 'en' | 'ka' | 'ru';

export interface MenuItem {
  id: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  price: number;
  category: 'khinkali' | 'khachapuri' | 'meat' | 'vegetarian' | 'drinks';
  image: string;
  popular?: boolean;
}

export interface Translation {
  heroTitle: string;
  heroSubtitle: string;
  reserveBtn: string;
  menuBtn: string;
  orderBtn: string;
  callBtn: string;
  howToEat: string;
  ourStory: string;
  atmosphere: string;
  testimonials: string;
  reservationTitle: string;
  locationTitle: string;
  joinTable: string;
  emailPlaceholder: string;
  subscribe: string;
  categories: { [key: string]: string };
}
