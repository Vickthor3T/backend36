import express from "express";
import checkToken from "../middleware/auth.js";

import {
  getUsers,
  createUser,
  loginUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

//localhost:3001/api/auth/register
router.post("/register", createUser);
router.post("/login", loginUser);

router.get("/getusers", checkToken, getUsers);

export default router;
