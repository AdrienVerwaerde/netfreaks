interface Card {
  id: number;
  title: string;
  content: string;
}

export const cards: Card[] = [
  {
    id: 1,
    title: "GREAT COLLECTION",
    content: "We have a huge... collection of movies for you to enjoy",
  },
  {
    id: 2,
    title: "WE FAST & FURIOUS",
    content: "No more waiting. We deliver as fast as Vin Diesel",
  },
  {
    id: 3,
    title: "GOOD LOOKING",
    content: "I mean, come on. You know you love it",
  },
];

export type { Card };
