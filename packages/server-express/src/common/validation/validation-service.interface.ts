import type { Request } from "express";
import type { ValidationAction } from "./types";

export interface IValidationService {
  validate(req: Request, action: ValidationAction): Promise<void>;
}
