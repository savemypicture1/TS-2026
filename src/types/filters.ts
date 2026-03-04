import { GridFilterTypeEnum } from "../enums/grid-filter-type-enum.js";

export type MatchFilter<T extends string | number> = {
  type: GridFilterTypeEnum.MATCH;
  filter: T;
};

export type RangeFilter<T extends number> = {
  type: GridFilterTypeEnum.RANGE;
  filter: T;
  filterTo: T;
};

export type SetFilter<T> = {
  type: GridFilterTypeEnum.SET;
  values: T[];
};

export type GridFilterValue<T extends string | number> = T extends number
  ? MatchFilter<T> | RangeFilter<T>
  : MatchFilter<T>;

export type GridFilterSetValues<T> = SetFilter<T>;
