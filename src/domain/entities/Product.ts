import { ValidationException } from "../exceptions/ValidationException";
import { Money } from "../value-objects/Money";
import { Sku } from "../value-objects/Sku";
import { UniqueId } from "../value-objects/UniqueId";

/**
 * Entity: Product
 *
 * Aggregate root for inventory items. Owns its own invariants —
 * no external service may mutate a Product without going through
 * these methods.
 */
export class Product {
  private readonly _id: UniqueId;
  private _sku: Sku;
  private _name: string;
  private _brand: string;
  private _price: Money;
  private _stock: number;
  private _category: string;
  private _createdAt: Date;
  private _updatedAt: Date;

  /** Stock threshold below which the product is considered critically low. */
  static readonly CRITICAL_STOCK_THRESHOLD = 5;

  constructor(
    id: UniqueId,
    sku: Sku,
    name: string,
    brand: string,
    price: Money,
    stock: number,
    category: string,
    createdAt: Date = new Date(),
    updatedAt: Date = new Date(),
  ) {
    Product.assertName(name);
    Product.assertBrand(brand);
    Product.assertStock(stock);
    Product.assertCategory(category);

    this._id = id;
    this._sku = sku;
    this._name = name.trim();
    this._brand = brand.trim();
    this._price = price;
    this._stock = stock;
    this._category = category.trim();
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  // ── Accessors ────────────────────────────────────────────────────────────────

  get id(): UniqueId {
    return this._id;
  }

  get sku(): Sku {
    return this._sku;
  }

  get name(): string {
    return this._name;
  }

  get brand(): string {
    return this._brand;
  }

  get price(): Money {
    return this._price;
  }

  get stock(): number {
    return this._stock;
  }

  get category(): string {
    return this._category;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ── Derived ──────────────────────────────────────────────────────────────────

  get isCriticalStock(): boolean {
    return this._stock < Product.CRITICAL_STOCK_THRESHOLD;
  }

  // ── Mutation ─────────────────────────────────────────────────────────────────

  adjustStock(newStock: number): void {
    Product.assertStock(newStock);
    this._stock = newStock;
    this._updatedAt = new Date();
  }

  updatePrice(newPrice: Money): void {
    this._price = newPrice;
    this._updatedAt = new Date();
  }

  rename(newName: string): void {
    Product.assertName(newName);
    if (this._name === newName.trim()) {
      throw new ValidationException(
        "New name must be different from the current name.",
        "name",
      );
    }
    this._name = newName.trim();
    this._updatedAt = new Date();
  }

  // ── Equality ─────────────────────────────────────────────────────────────────

  equals(other: Product): boolean {
    return this._id.equals(other._id);
  }

  // ── Private guards ───────────────────────────────────────────────────────────

  private static assertName(name: string): void {
    if (!name?.trim()) {
      throw new ValidationException("Product name cannot be empty.", "name");
    }
  }

  private static assertBrand(brand: string): void {
    if (!brand?.trim()) {
      throw new ValidationException("Product brand cannot be empty.", "brand");
    }
  }

  private static assertStock(stock: number): void {
    if (!Number.isInteger(stock) || stock < 0) {
      throw new ValidationException(
        "Stock must be a non-negative integer.",
        "stock",
      );
    }
  }

  private static assertCategory(category: string): void {
    if (!category?.trim()) {
      throw new ValidationException(
        "Product category cannot be empty.",
        "category",
      );
    }
  }
}
