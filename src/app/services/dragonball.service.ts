export type DragonBallCharacters = DragonBallCharacter[];


export interface DragonBallCharacter {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  deletedAt: any;
  transformations?: Transformation[];
  originPlanet?: {
    id?: number;
    name?: string;
   
  };
}


export interface Transformation {
  id: number;
  name: string;
  image: string;
}


export interface DragonBallResponse {
  items: DragonBallCharacter[];
  meta: Meta;
  links: Links;
}


export interface Meta {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}


export interface Links {
  first: string;
  previous: string;
  next: string;
  last: string;
}


