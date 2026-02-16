import express from "express";
import type { NextFunction, Response } from "express";
import { config, loggerService, utils } from "@/common/container";

const appRouter = express.Router();

// home
appRouter.get("/", (_: any, res: Response) => {
  loggerService.info(`Here at home!`);
  res.send(`API Sandbox Home: Hello World [${utils.formatISO()}]`);
});

// health
appRouter.get("/health", (req: any, res: Response) => {
  res.json({ ok: true, environment: config.env });
});

export default appRouter;
