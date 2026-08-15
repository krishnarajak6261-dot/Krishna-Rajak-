export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  emoji: string;
  tags: string[];
  description: string;
};

export const products: Product[] = [
  { id:"p1", name:"StudyPro Wireless Headphones", category:"Study", price:1499, oldPrice:1999, rating:4.6, emoji:"🎧", tags:["study","focus","music","budget"], description:"Comfortable headphones for online classes, study sessions and calls." },
  { id:"p2", name:"Smart Study Lamp", category:"Study", price:899, oldPrice:1199, rating:4.5, emoji:"💡", tags:["study","desk","home"], description:"Adjustable desk light designed for focused study and reading." },
  { id:"p3", name:"Everyday Laptop Stand", category:"Tech", price:1299, rating:4.7, emoji:"💻", tags:["tech","office","study"], description:"Foldable stand for laptops, online work and better desk posture." },
  { id:"p4", name:"FastCharge 20W Power Bank", category:"Tech", price:1099, oldPrice:1499, rating:4.4, emoji:"🔋", tags:["tech","travel","budget"], description:"Compact backup power for your phone while travelling." },
  { id:"p5", name:"Minimal Desk Organizer", category:"Home", price:499, oldPrice:699, rating:4.3, emoji:"🗂️", tags:["home","desk","budget"], description:"Simple organizer for stationery, cables and small accessories." },
  { id:"p6", name:"Daily Fitness Bottle", category:"Fitness", price:599, rating:4.6, emoji:"🥤", tags:["fitness","travel","budget"], description:"Reusable bottle for workouts, college and daily travel." },
  { id:"p7", name:"Resistance Band Set", category:"Fitness", price:799, oldPrice:999, rating:4.5, emoji:"🏋️", tags:["fitness","home","budget"], description:"Portable resistance bands for home workouts." },
  { id:"p8", name:"Gift Box — Self Care", category:"Gifts", price:999, rating:4.8, emoji:"🎁", tags:["gift","gifts","self-care"], description:"A simple gift set for birthdays and special occasions." }
];

export function recommendProducts(need: string, budget: number, category: string) {
  return products
    .filter(p => !category || p.category === category)
    .filter(p => p.price <= budget)
    .map(p => {
      const text = `${p.name} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
      const needScore = need ? p.tags.some(t => text.includes(need.toLowerCase())) ? 30 : 0 : 0;
      const ratingScore = p.rating * 10;
      const budgetScore = Math.max(0, 20 - Math.abs(budget - p.price) / Math.max(budget,1) * 20);
      return { ...p, score: needScore + ratingScore + budgetScore };
    })
    .sort((a,b) => b.score - a.score);
}
