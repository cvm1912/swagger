import { Request, Response } from "express";
import prisma from "../config/prisma";

export const createUser = async (req: Request, res: Response) => {
  // #swagger.tags = ['Admin']
  // #swagger.security = [{ "bearerAuth": [] }]
  const { name, email } = req.body;
  
  const user = await prisma.user.create({
    data: { name, email }
  });
  
  res.json(user);
};
