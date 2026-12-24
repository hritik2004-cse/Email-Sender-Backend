import { z, ZodType } from "zod";
import { Request, Response, NextFunction } from "express";

const validate = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const response = z.safeParse(schema, req.body);

    if (response.error) {
      return res
        .status(401)
        .json({
          success: false,
          message: "Validation error",
          error: z.treeifyError,
        });
    }

    req.body = response.data;
    next();
  };
};

export default validate;
