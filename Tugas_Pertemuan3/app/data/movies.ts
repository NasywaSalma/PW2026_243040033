
export type Movie = {
  id: string;
  title: string;
  year: number;
  phase: string;
  genre: string;
  duration: string;
  rating: string;
  description: string;
  synopsis: string;
  image: string;
};

export const daftarMovies: Movie[] = [
  {
    id: "iron-man",
    title: "Iron Man",
    year: 2008,
    phase: "Phase One",
    genre: "Action, Sci-Fi",
    duration: "126 minutes",
    rating: "7.9/10",
    description: "The beginning of a legendary hero.",
    synopsis:
      "Tony Stark, seorang miliarder sekaligus jenius teknologi, membangun baju zirah canggih setelah mengalami peristiwa yang mengubah hidupnya. Dari sinilah perjalanan Iron Man dimulai.",
    image: "/images/iron-man-mv.jpg",
  },
  {
    id: "avengers",
    title: "The Avengers",
    year: 2012,
    phase: "Phase One",
    genre: "Action, Adventure",
    duration: "143 minutes",
    rating: "8.0/10",
    description: "Earth's mightiest heroes unite.",
    synopsis:
      "Nick Fury mengumpulkan para superhero untuk membentuk tim Avengers demi melindungi bumi dari ancaman Loki.",
    image: "/images/the-avengers.jpg",
  },
  {
    id: "guardians",
    title: "Guardians of the Galaxy",
    year: 2014,
    phase: "Phase Two",
    genre: "Action, Sci-Fi",
    duration: "121 minutes",
    rating: "8.0/10",
    description: "A team of unlikely heroes saves the galaxy.",
    synopsis:
      "Peter Quill bersama sekelompok petualang luar angkasa harus bekerja sama untuk menyelamatkan galaksi.",
     image: "/images/guardian-of-the-galaxy.jpg",
  },
  {
    id: "age-of-ultron",
    title: "Avengers: Age of Ultron",
    year: 2015,
    phase: "Phase Two",
    genre: "Action, Sci-Fi",
    duration: "141 minutes",
    rating: "7.3/10",
    description: "A new threat rises against humanity.",
    synopsis:
      "Tim Avengers menghadapi Ultron, sebuah kecerdasan buatan yang memiliki rencana berbahaya bagi umat manusia.",
     image: "/images/avengers_age_of_ultron.jpg",
  },
  {
    id: "doctor-strange",
    title: "Doctor Strange",
    year: 2016,
    phase: "Phase Three",
    genre: "Fantasy, Action",
    duration: "115 minutes",
    rating: "7.5/10",
    description: "Discover the mysterious world of magic.",
    synopsis:
      "Setelah mengalami kecelakaan, Stephen Strange menemukan dunia seni mistik dan mempelajari kekuatan sihir.",
     image: "/images/doctor_strange.jpg",
  },
  {
    id: "endgame",
    title: "Avengers: Endgame",
    year: 2019,
    phase: "Phase Three",
    genre: "Action, Adventure",
    duration: "181 minutes",
    rating: "8.4/10",
    description: "The final battle to restore the universe.",
    synopsis:
      "Para Avengers yang tersisa berjuang untuk mengembalikan keseimbangan alam semesta setelah kehancuran akibat Thanos.",
     image: "/images/avengers_endgame.jpg",
  },
];
