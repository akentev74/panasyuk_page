export type ProjectId =
  | "artdecor"
  | "sobaka"
  | "flowers"
  | "liza"
  | "choice"
  | "twin-peaks"
  | "kidit"
  | "yuga"
  | "voron";

export type ImageRole =
  | "cover"
  | "main"
  | "portrait"
  | "magazine"
  | "secondary"
  | "bw-main"
  | "bw-secondary"
  | "outside-first"
  | "outside-second"
  | "second-part"
  | "third-part-main"
  | "third-part-secondary"
  | "left"
  | "right-title"
  | "right-middle"
  | "right-mobile";

export interface ProjectImage {
  src: string;
  alt: string;
  role?: ImageRole;
}

export interface ProjectVideo {
  src: string;
  type: string;
}

export interface PhotoProject {
  id: ProjectId;
  title: string;
  description?: string;
  images: ProjectImage[];
  video?: ProjectVideo;
}
export interface ProjectVideo {
  src: string;
  type: string;
  poster?: string;
}