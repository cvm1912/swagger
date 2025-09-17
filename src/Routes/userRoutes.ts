import { Router } from "express";
import { createUser } from "../Controller/userController";

const router = Router();

router.post("/users", createUser);


export default router;