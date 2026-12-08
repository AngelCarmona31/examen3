import type { Request, Response } from "express"
import { Offer } from "../models/index.ts"
import { generateSixDigitCode } from "../utils/generateCode.util.ts"

type CodeGenerator = () => string

export class OfferController {
  constructor(private readonly generateCode: CodeGenerator = generateSixDigitCode) {}

  public async getOffers(_req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({
        attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
        where: { isUsed: false },
        order: [["id", "ASC"]],
      })

      res.status(200).json(offers)
    } catch (error) {
      console.log('internal server error' + error);
      console.log("internal server error" + error)
      res.status(500).json({ message: "internal server error" })
    }
  }

  public async createOffer(req: Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body ?? {}
      const normalizedName = typeof name === "string" ? name.trim() : ""
      const nameLength = Array.from(normalizedName).length

      if (
        nameLength < 1
        || nameLength > 255
        || typeof discountPercentage !== "number"
        || !Number.isInteger(discountPercentage)
        || discountPercentage < 1
        || discountPercentage > 100
      ) {
        return res.status(400).json({ message: "invalid offer data" })
      }

      const code = this.generateCode()
      if (!/^\d{6}$/.test(code)) {
        throw new Error("generated offer code must contain six digits")
      }

      const offer = await Offer.create({
        name: normalizedName,
        code,
        discountPercentage,
        isUsed: false,
      })

      res.status(201).json(offer)
    } catch (error) {
      console.log('internal server error' + error);
      console.log("internal server error" + error);
      res.status(500).json({ message: "internal server error" });
    }
  }
}
