import type { PhotoProject } from "../types/project";
export const artDecor: PhotoProject = {
  id: "artdecor",
  title: "Artdecor",
  images: Array.from({ length: 8 }, (_, index) => ({
    src: `/assets/img/projects/artdecor_${index + 1}.webp`,
    alt: `${index + 1} photo of Artdecor by Elena Panasyuk`,
  })),
};

export const twinPeaks: PhotoProject = {
  id: "twin-peaks",
  title: "Twin peaks",
  images: Array.from({ length: 6 }, (_, index) => ({
    src: `/assets/img/projects/twinPeaks_${index + 1}.webp`,
    alt: `${index + 1} photo of Twin Peaks by Elena Panasyuk`,
  })),
};

export const flowers: PhotoProject = {
  id: "flowers",
  title: "Love flowers",
  images: Array.from({ length: 4 }, (_, index) => ({
    src: `/assets/img/projects/flowers_${index + 1}.webp`,
    alt: `${index + 1} photo from Love flowers by Elena Panasyuk`,
  })),
};

export const sobaka: PhotoProject = {
  id: "sobaka",
  title: "Sobaka x Eleonora",

  images: [
    {
      src: "/assets/img/projects/sobaka_1.webp",
      alt: "magazine cover sobaka.ru",
      role: "cover",
    },
    {
      src: "/assets/img/projects/sobaka_2.webp",
      alt: "photo of Eleonora for magazine by Elena Panasyuk",
      role: "portrait",
    },
    ...Array.from({ length: 4 }, (_, index) => ({
      src: `/assets/img/projects/sobaka_${index + 3}.webp`,
      alt: `${index + 1} page with Eleonora for magazine by Elena Panasyuk`,
      role: "magazine" as const,
    })),
  ],

video: {
  src: "/assets/video/panasyuk x sobaka.perm.mp4",
  type: "video/mp4",
  poster: "/assets/img/projects/sobaka-video-poster.webp",
},
};

export const liza: PhotoProject = {
  id: "liza",
  title: "Liza",

  images: [
    {
      src: "/assets/img/projects/liza_1.webp",
      alt: "1 photo of Liza by Elena Panasyuk",
      role: "main",
    },
    {
      src: "/assets/img/projects/liza_2.webp",
      alt: "2 photo of Liza by Elena Panasyuk",
      role: "secondary",
    },
    {
      src: "/assets/img/projects/liza_3.webp",
      alt: "1 b/w photo of Liza by Elena Panasyuk",
      role: "bw-main",
    },
    {
      src: "/assets/img/projects/liza_4.webp",
      alt: "2 b/w photo of Liza by Elena Panasyuk",
      role: "bw-secondary",
    },
  ],
};

export const choice: PhotoProject = {
  id: "choice",
  title: "Choice",

  images: [
    {
      src: "/assets/img/projects/choice_1.webp",
      alt: "1 photo of Choice by Elena Panasyuk",
      role: "main",
    },
    ...Array.from({ length: 3 }, (_, index) => ({
      src: `/assets/img/projects/choice_${index + 2}.webp`,
      alt: `${index + 1} portrait of Choice by Elena Panasyuk`,
      role: "portrait" as const,
    })),
  ],
};

export const kidIt: PhotoProject = {
  id: "kidit",
  title: "KidIt",

  description: `kidult - общее название моделей поведения, распространённых среди современных потребителей: это присвоение взрослыми моделей поведения, приписываемых подросткам и детям. В 1986 году исследователь массмедия Нил Постман отметил, что разделение детского и взрослого миров стало невозможно: поведение взрослых стало более "детским", а детей стало более "взрослым". Начиная с середины ХХ века, постепенно начинается культивирование юности и детства, что, в своё время из одного периода жизни преображается в вечное объяснение инфантильности и проявлении безответственности за свою жизнь.`,

  images: [
    {
      src: "/assets/img/projects/kidIt_1.webp",
      alt: "1 photo of kidIt by Elena Panasyuk",
      role: "main",
    },
    {
      src: "/assets/img/projects/kidIt_2.webp",
      alt: "2 photo of kidIt by Elena Panasyuk",
      role: "secondary",
    },
    {
      src: "/assets/img/projects/kidIt_3.webp",
      alt: "3 photo of kidIt by Elena Panasyuk",
      role: "outside-first",
    },
    {
      src: "/assets/img/projects/kidIt_4.webp",
      alt: "4 photo of kidIt by Elena Panasyuk",
      role: "outside-second",
    },
    {
      src: "/assets/img/projects/kidIt_5.webp",
      alt: "5 photo of kidIt by Elena Panasyuk",
      role: "second-part",
    },
    {
      src: "/assets/img/projects/kidIt_6.webp",
      alt: "6 photo of kidIt by Elena Panasyuk",
      role: "second-part",
    },
    {
      src: "/assets/img/projects/kidIt_7.webp",
      alt: "7 photo of kidIt by Elena Panasyuk",
      role: "third-part-main",
    },
    {
      src: "/assets/img/projects/kidIt_8.webp",
      alt: "8 photo of kidIt by Elena Panasyuk",
      role: "third-part-secondary",
    },
  ],
};

export const yuga: PhotoProject = {
  id: "yuga",
  title: "Yuga",

  images: [
    {
      src: "/assets/img/projects/yuga_1.webp",
      alt: "1 photo of Yuga by Elena Panasyuk",
      role: "left",
    },
    {
      src: "/assets/img/projects/yuga_2.webp",
      alt: "2 photo of Yuga by Elena Panasyuk",
      role: "left",
    },
    {
      src: "/assets/img/projects/yuga_3.webp",
      alt: "3 photo of Yuga by Elena Panasyuk",
      role: "right-title",
    },
    {
      src: "/assets/img/projects/yuga_4.webp",
      alt: "4 photo of Yuga by Elena Panasyuk",
      role: "right-middle",
    },
    {
      src: "/assets/img/projects/yuga_5.webp",
      alt: "5 photo of Yuga by Elena Panasyuk",
      role: "right-mobile",
    },
  ],
};

export const voron: PhotoProject = {
  id: "voron",
  title: "Ворон",

  images: [
    {
      src: "/assets/img/projects/voron_2.webp",
      alt: "1 photo of Voron by Elena Panasyuk",
      role: "main",
    },
    {
      src: "/assets/img/projects/voron_1.webp",
      alt: "2 photo of Voron by Elena Panasyuk",
      role: "secondary",
    },
  ],
};

export const projects: PhotoProject[] = [
  artDecor,
  sobaka,
  flowers,
  liza,
  choice,
  twinPeaks,
  kidIt,
  yuga,
  voron,
];
