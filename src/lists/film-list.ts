import { Film, FilmFilters } from "../interfaces/film.js";
import { FilterableList } from "../interfaces/entity-list.js";
import { GridFilterTypeEnum } from "../enums/grid-filter-type-enum.js";

export class FilmList implements FilterableList<Film, FilmFilters> {
  items: Film[] = [];
  filters: FilmFilters = {};

  applySearchValue(value: string): void {
    this.filters.name = {
      type: GridFilterTypeEnum.MATCH,
      filter: value,
    };
  }

  applyFiltersValue(filters: Partial<FilmFilters>): void {
    this.filters = { ...this.filters, ...filters };
  }
}
