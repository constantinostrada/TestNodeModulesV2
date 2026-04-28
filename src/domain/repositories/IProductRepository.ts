import { Product } from "../entities/Product";

/**
 * Query filters for product listing.
 * All fields are optional — omitted fields are not applied.
 */
export interface ProductFilters {
  name?: string;
  sku?: string;
  category?: string;
}

export interface IProductRepository {
  findAll(filters?: ProductFilters): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
}
