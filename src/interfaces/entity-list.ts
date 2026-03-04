export interface SearchableList<T, F> {
  items: T[];
  filters: F;
  applySearchValue(value: string): void;
}

export interface FilterableList<T, F> extends SearchableList<T, F> {
  applyFiltersValue(filters: Partial<F>): void;
}
