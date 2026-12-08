import { Router } from "express";
import {ProductRoutes} from "./products.routes.ts";
import {UserRoutes} from "./user.routes.ts";
import { AuthRoutes } from "./auth.router.ts";
import { isAuthMiddleware } from "../middlewares/auth.ts";
import { OfferController } from "../controllers/offers.controller.ts"
import { generateSixDigitCode } from "../utils/generateCode.util.ts"

export class AppRoutes {
    static get router(): Router {
        const router = Router();
        const offersRouter = Router()
        const offerController = new OfferController(generateSixDigitCode)
        offersRouter.get("/", (req, res) => offerController.getOffers(req, res))
        offersRouter.post("/", (req, res) => offerController.createOffer(req, res))
        router.use("/v1/auth", AuthRoutes.router);
        router.use("/v1/products", ProductRoutes.router);
        router.use("/v1/offers", offersRouter)
        router.use("/v1/users", UserRoutes.router);
        
        return router;
    }
}
