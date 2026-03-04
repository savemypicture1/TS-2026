import { Category, CategoryFilters } from "../interfaces/category.js";
import { SearchableList } from "../interfaces/entity-list.js";
import { GridFilterTypeEnum } from "../enums/grid-filter-type-enum.js";

export class CategoryList implements SearchableList<Category, CategoryFilters> {
  items: Category[] = [];
  filters: CategoryFilters = {};

  applySearchValue(value: string): void {
    this.filters.name = {
      type: GridFilterTypeEnum.MATCH,
      filter: value,
    };
  }
}
