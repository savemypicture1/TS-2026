import { Award } from "../types/award.js";
import { GridFilterValue, GridFilterSetValues } from "../types/filters.js";

export interface Film {
  name: string;
  year: number;
  rating: number;
  awards: Award[];
}

export interface FilmFilters {
  name?: GridFilterValue<string>;
  year?: GridFilterValue<number>;
  rating?: GridFilterValue<number>;
  awards?: GridFilterSetValues<Award>;
}
