import type {
  PlanetImage,
  PlanetPhotoSet,
} from "../types/planet";

function createPhotoSeries(prefix: string, description: string) {
  return (index: number): PlanetImage => ({
    src: `/assets/img/planet/${prefix}_${index}.webp`,
    alt: `${index} photo ${description} by Elena Panasyuk`,
  });
}

const oldPhoto = createPhotoSeries("old", "of old person");
const dagestanPhoto = createPhotoSeries("dagestan", "from Dagestan");
const laCorunaPhoto = createPhotoSeries("la-coruna", "from La Coruna");
const madridPhoto = createPhotoSeries("madrid", "from Madrid");
const istanbulPhoto = createPhotoSeries("istanbul", "from Istanbul");
const lisbonPhoto = createPhotoSeries("lisbon", "from Lisbon");
const portoPhoto = createPhotoSeries("porto", "from Porto");

export const oldPhotos = [
  oldPhoto(1),
  oldPhoto(2),
  oldPhoto(3),
];

export const dagestan = {
  ariaLabel: "photo-set from Dagestan by Elena Panasyuk",

  title: {
    text: "Dagestan, April-May",
    year: "2023",
  },

  images: {
    main: dagestanPhoto(1),
    small: dagestanPhoto(2),

    womenLeft: [
      dagestanPhoto(3),
      dagestanPhoto(4),
    ],

    womenRight: dagestanPhoto(5),
    womenMain: dagestanPhoto(6),

    horse: dagestanPhoto(7),
    horseMain: dagestanPhoto(8),

    plane: dagestanPhoto(9),
    field: dagestanPhoto(10),
  },
} satisfies PlanetPhotoSet;

export const laCoruna = {
  ariaLabel: "photo-set from La Coruna by Elena Panasyuk",

  title: {
    text: "La Coruña / March",
    year: "2023",
  },

  images: {
    first: laCorunaPhoto(1),
    right: laCorunaPhoto(2),
    down: laCorunaPhoto(3),
  },
} satisfies PlanetPhotoSet;

export const madrid = {
  ariaLabel: "photo-set from Madrid by Elena Panasyuk",

  title: {
    text: "Madrid / March ",
    day: "8",
    year: "2023",
    suffix: " / demonstrations",
  },

  images: {
    main: madridPhoto(1),
    left: madridPhoto(2),
    right: madridPhoto(3),
  },
} satisfies PlanetPhotoSet;

export const istanbul = {
  ariaLabel: "photo-set from Istanbul by Elena Panasyuk",

  title: {
    text: "Istanbul / March ",
    year: "2023",
  },

  images: {
    main: istanbulPhoto(1),
    secondary: istanbulPhoto(2),
  },
} satisfies PlanetPhotoSet;

export const lisbon = {
  ariaLabel: "photo-set from Lisbon by Elena Panasyuk",

  title: {
    text: "Lisbon / March ",
    year: "2023",
  },

  images: {
    main: lisbonPhoto(1),
    bw: lisbonPhoto(2),
    scale: lisbonPhoto(3),
    left: lisbonPhoto(4),
    right: lisbonPhoto(5),
  },
} satisfies PlanetPhotoSet;

export const porto = {
  ariaLabel: "photo-set from Porto by Elena Panasyuk",

  title: {
    text: "Porto / March",
    year: "2023",
  },

  images: {
    main: portoPhoto(1),

    pair: [
      portoPhoto(2),
      portoPhoto(3),
    ],

    last: portoPhoto(4),
  },
} satisfies PlanetPhotoSet;