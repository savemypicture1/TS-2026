import { FilmList } from "./lists/film-list.js";
import { CategoryList } from "./lists/category-list.js";
import { GridFilterTypeEnum } from "./enums/grid-filter-type-enum.js";

const filmList = new FilmList();

filmList.items = [
  {
    name: "Inception",
    year: 2010,
    rating: 8.8,
    awards: ["Oscar", "Golden Globe"],
  },
  { name: "The Godfather", year: 1972, rating: 9.2, awards: ["Oscar"] },
  { name: "Pulp Fiction", year: 1994, rating: 8.9, awards: ["Golden Lion"] },
  {
    name: "Interstellar",
    year: 2014,
    rating: 8.6,
    awards: ["Oscar", "Golden Bear"],
  },
];

filmList.applySearchValue("Inception");
console.log(filmList.filters);

filmList.applyFiltersValue({
  year: { type: GridFilterTypeEnum.RANGE, filter: 2000, filterTo: 2020 },
  rating: { type: GridFilterTypeEnum.MATCH, filter: 8 },
  awards: { type: GridFilterTypeEnum.SET, values: ["Oscar", "Golden Globe"] },
});
console.log(filmList.filters);

const categoryList = new CategoryList();

categoryList.items = [
  { name: "Sci-Fi", films: [filmList.items[0], filmList.items[3]] },
  { name: "Crime", films: [filmList.items[1], filmList.items[2]] },
];

categoryList.applySearchValue("Sci-Fi");
console.log(categoryList.filters);
