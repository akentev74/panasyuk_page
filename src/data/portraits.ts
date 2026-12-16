import type { PortraitImage, PortraitRow } from "../types/portrait";

function photo(filename: string, alt: string): PortraitImage {
  return {
    src: `/assets/img/portraits/${filename}.webp`,
    alt,
  };
}

export const photoCardsMain = photo(
  "photo-cards_main",
  "nice lady with cigarette",
);

export const portraitRows: PortraitRow[] = [
  {
    id: "row-1",
    label: "first row of photo",

    cards: [
      {
        id: "pretty-girl",
        mainImage: photo(
          "pretty-girl",
          "photo of small girl by Elena Panasyuk",
        ),
        hiddenImage: photo(
          "pretty-girl_hidden",
          "hidden-photo of small girl by Elena Panasyuk",
        ),
      },
      {
        id: "pretty-women",
        mainImage: photo("pretty-women", "photo of women by Elena Panasyuk"),
        hiddenImage: photo(
          "pretty-women_hidden",
          "hidden-photo of women by Elena Panasyuk",
        ),
        reverse: true,
      },
      {
        id: "pretty-boy",
        mainImage: photo("pretty-boy", "photo of small boy by Elena Panasyuk"),
        hiddenImage: photo(
          "pretty-boy_hidden",
          "hidden-photo of small boy by Elena Panasyuk",
        ),
      },
    ],
  },

  {
    id: "row-2",
    label: "second row of photo",

    cards: [
      {
        id: "eleonora",
        mainImage: photo(
          "eleonora_portrait",
          "photo of Eleonora Shilova by Elena Panasyuk",
        ),
        hiddenImage: photo(
          "eleonora_hidden",
          "hidden-photo of Eleonora Shilova by Elena Panasyuk",
        ),
        reverse: true,
      },
      {
        id: "couple",
        mainImage: photo(
          "couple_portrait",
          "photo of couple by Elena Panasyuk",
        ),
        hiddenImage: photo(
          "couple_hidden",
          "hidden-photo of couple by Elena Panasyuk",
        ),
      },
      {
        id: "pretty-man",
        mainImage: photo(
          "prettyMan_portrait",
          "photo of pretty men by Elena Panasyuk",
        ),
        hiddenImage: photo(
          "prettyMan_hidden",
          "hidden-photo of pretty men by Elena Panasyuk",
        ),
      },
    ],
  },

  {
    id: "row-3",
    label: "third row of photo",

    cards: [
      {
        id: "crazy-man",
        mainImage: photo("crazyMan", "photo of nice man by Elena Panasyuk"),
        hiddenImage: photo(
          "crazyMan_hidden",
          "hidden-photo of nice man by Elena Panasyuk",
        ),
        reverse: true,
      },
      {
        id: "emotion-man",
        mainImage: photo(
          "emotionMan",
          "photo of emotion Man by Elena Panasyuk",
        ),
        hiddenImage: photo(
          "emotionMan_hidden",
          "hidden-photo of emotion Man by Elena Panasyuk",
        ),
        hiddenWidth: 370,
      },
      {
        id: "dance-women",
        mainImage: photo(
          "danceWomen",
          "photo of dance women by Elena Panasyuk",
        ),
        hiddenImage: photo(
          "danceWomen_hidden",
          "hidden-photo of dance women by Elena Panasyuk",
        ),
      },
    ],
  },
];

export const bogdan = {
  firstImage: photo("bogdan_2", "photo of Bogdan by Elena Panasyuk"),

  secondImage: photo("bogdan", "photo 2 of Bogdan by Elena Panasyuk"),

  hiddenImage: photo(
    "bogdan_hidden",
    "hidden-photo of Bogdan by Elena Panasyuk",
  ),
};

export const firstSection = {
  first: photo("first_portrait", "photo of Vladislav Tsenev by Elena Panasyuk"),
  second: photo(
    "second_portrait",
    "photo of Ekaterina Bespalova by Elena Panasyuk",
  ),
};

export const nakedWomen = {
  main: photo("portraits_3", "photo naked women body by Elena Panasyuk"),
  hidden: photo(
    "portraits_4",
    "second photo naked women body by Elena Panasyuk",
  ),
};

export const coupleInLove = {
  first: photo("coupleInLove_1", "photo of couple in Love by Elena Panasyuk"),
  second: photo(
    "coupleInLove_2",
    "active-photo of couple in Love by Elena Panasyuk",
  ),
  third: photo("coupleInLove_3", "photo 3 of couple in Love by Elena Panasyuk"),
};

export const secondBlockPhoto = {
  bay: {
    first: photo("bay_2", "1 photo of man bay by Elena Panasyuk"),
    second: photo("bay_1", "2 photo of man bay by Elena Panasyuk"),
  },

  antohaMC: {
    first: photo("antohaMC_2", "1 photo of antohaMC by Elena Panasyuk"),
    second: photo("antohaMC_3", "2 photo of antohaMC by Elena Panasyuk"),
  },

  photoMan: [
    photo("photoMan_1", "1 photo of Man by Elena Panasyuk"),
    photo("photoMan_2", "2 photo of Man by Elena Panasyuk"),
  ],
};

export const moscowPeople = {
  ironMan: {
    main: photo("bigMan_1", "1 photo of Man by Elena Panasyuk"),
    secondary: photo("bigMan_2", "2 photo of Man by Elena Panasyuk"),
    hidden: photo("bigMan_3", "hidden-photo of Man by Elena Panasyuk"),
  },

  sexyLady: [
    photo("sexyGirl_3", "1 photo of sexy lady by Elena Panasyuk"),
    photo("sexyGirl_4", "1 photo of sexy lady by Elena Panasyuk"),
  ],

  moscowMan: {
    hidden: photo("MoscowMan_1", "1 photo of moscow Man by Elena Panasyuk"),
    main: photo("MoscowMan_3", "2 photo of moscow Man by Elena Panasyuk"),
    secondary: photo("MoscowMan_2", "3 photo of moscow Man by Elena Panasyuk"),
  },
};

export const setInForest = {
  river: {
    hidden: photo(
      "tsenevRiver_1",
      "1 photo on river of Vladislav Tsenev by Elena Panasyuk",
    ),
    main: photo(
      "tsenevRiver_2",
      "2 photo on river of Vladislav Tsenev by Elena Panasyuk",
    ),
  },

  forest: {
    hidden: photo("forestWomen_2", "1 photo women in forest by Elena Panasyuk"),
    main: photo("forestWomen_1", "2 photo women in forest by Elena Panasyuk"),
  },
};

export const studio = {
  main: photo("sexyGirl_1", "main studio photo of girl by Elena Panasyuk"),

  girlTights: {
    hidden: photo(
      "ladyInTights_1",
      "1 photo of lady in tights by Elena Panasyuk",
    ),
    main: photo("sexyGirl_2", "2 photo of lady in tights by Elena Panasyuk"),
  },

  plasticGirl: [
    photo("plasticGirl_1", "1 photo of plastic lady by Elena Panasyuk"),
    photo("plasticGirl_2", "2 photo of plastic lady by Elena Panasyuk"),
    photo("plasticGirl_3", "3 photo of plastic lady by Elena Panasyuk"),
  ],

  studioTsenev: {
    left: photo(
      "studioTsenev_1",
      "1 photo of lady in tights by Elena Panasyuk",
    ),
    right: photo(
      "studioTsenev_2",
      "2 photo of lady in tights by Elena Panasyuk",
    ),
  },
};
