export type EntityId = number | string;

export interface hasId {
  id?: EntityId;
}

export type CollectionName = "users" | "products" | "reviews";

export type Awaitable<T> = T | Promise<T>;

export interface IMeta {
  page?: number;
  per_page?: number;
  total_pages?: number;
  total_count?: number;
  has_prev_page?: boolean;
  has_next_page?: boolean;
}
