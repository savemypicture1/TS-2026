import { Film } from "./film.js";
import { GridFilterValue } from "../types/filters.js";

export interface Category {
  name: string;
  films: Film[];
}

export interface CategoryFilters {
  name?: GridFilterValue<string>;
}
