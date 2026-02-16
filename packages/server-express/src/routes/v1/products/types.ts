import type { EntityId, IMeta } from "@/common/types";
import type { IReview } from "@/routes/v1/reviews/types";

// raw product
export interface IProduct {
  id: EntityId;
  name: string;
  description: string;
  price: number;
  category: string;
  in_stock: boolean;
  created_at: Date;
  updated_at: Date;
  created_by: number;
  updated_by: number;

  reviews?: IReview[];
  review_count?: number; // number of ...
  average_rating?: number; // average of ...
}

