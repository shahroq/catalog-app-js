import type { IDbClientService } from "@/common/db-client/db-client-service.interface";
import type { IProduct } from "./types";
import { BaseRepository } from "@/common/repository/base.repository";

export class ProductRepository extends BaseRepository<IProduct> {
  constructor(dbClientService: IDbClientService) {
    super("products", dbClientService);
  }
}
