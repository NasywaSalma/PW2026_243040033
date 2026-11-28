
export type Hero = {
  id: string;
  name: string;
  realName: string;
  team: string;
  category: string;
  origin: string;
  description: string;
  powers: string[];
  image: string;
};

export const daftarHeroes: Hero[] = [
  {
    id: "iron-man",
    name: "Iron Man",
    realName: "Tony Stark",
    team: "Avengers",
    category: "Technology",
    origin: "New York, United States",
    description:
      "Tony Stark adalah seorang jenius teknologi yang menciptakan armor canggih untuk melindungi dunia sebagai Iron Man.",
    powers: [
      "Advanced Armor",
      "Flight",
      "Repulsor Beams",
      "Artificial Intelligence",
    ],
    image: "/images/iron-man.jpg",
  },
  {
    id: "spider-man",
    name: "Spider-Man",
    realName: "Peter Parker",
    team: "Avengers",
    category: "Superhuman",
    origin: "Queens, New York",
    description:
      "Peter Parker mendapatkan kekuatan laba-laba setelah digigit oleh laba-laba yang telah mengalami mutasi.",
    powers: [
      "Spider-Sense",
      "Wall Crawling",
      "Superhuman Agility",
      "Web Shooting",
    ],
    image: "/images/spider-man.jpg",
  },
  {
    id: "captain-america",
    name: "Captain America",
    realName: "Steve Rogers",
    team: "Avengers",
    category: "Super Soldier",
    origin: "Brooklyn, New York",
    description:
      "Steve Rogers adalah seorang prajurit yang memperoleh kemampuan fisik luar biasa melalui program Super Soldier.",
    powers: [
      "Enhanced Strength",
      "Enhanced Speed",
      "Combat Skills",
      "Vibranium Shield",
    ],
    image: "/images/captain-america.jpg",
  },
  {
    id: "thor",
    name: "Captain Marvel",
    realName: "Carol Danvers",
    team: "Avengers",
    category: "Asgardian",
    origin: "Earth",
    description:
      "Carol Danvers adalah seorang penerbang luar angkasa yang memiliki kekuatan kosmik dan kemampuan bertarung yang luar biasa.",
    powers: [
      "Cosmic Energy",
      "Superhuman Strength",
      "Flight",
      "Energy Projection",
    ],
    image: "/images/captain-marvel.jpg",
  },
  {
    id: "doctor-strange",
    name: "Black Widow",
    realName: "Natasha Romanoff",
    team: "Avengers",
    category: "Superhuman",
    origin: "Russia",
    description:
      "Natasha Romanoff adalah seorang spion yang memiliki kemampuan bertarung yang luar biasa dan keahlian dalam teknik kombat.",
    powers: [
      "Mystic Arts",
      "Spell Casting",
      "Portal Creation",
      "Astral Projection",
    ],
    image: "/images/black-widow.jpg",
  },
  {
    id: "black-panther",
    name: "Black Panther",
    realName: "T'Challa",
    team: "Avengers",
    category: "Superhuman",
    origin: "Wakanda",
    description:
      "T'Challa adalah pelindung Wakanda yang memiliki kemampuan luar biasa dan menggunakan teknologi vibranium.",
    powers: [
      "Enhanced Strength",
      "Enhanced Agility",
      "Vibranium Suit",
      "Combat Skills",
    ],
    image: "/images/black-panther.jpg",
  },
];
