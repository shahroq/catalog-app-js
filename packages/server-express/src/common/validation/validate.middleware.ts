import type { Request, Response, NextFunction } from "express";
import { validationService } from "@/common/container";
import type { ValidationAction, ValidatorHandler } from "./types";

export const validate: ValidatorHandler = (action: ValidationAction) => {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction
  ): Promise<void> => {
    await validationService.validate(req, action);
    next();
  };
};
