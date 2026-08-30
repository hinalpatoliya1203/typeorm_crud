import { Router } from "express";

import {
  createuser,
  getuser,
  getuserbyid,
  updateuser,
  deleteuser,
} from "../controllers/userController";

const router = Router();
router.post("/", createuser);
router.get("/", getuser);
router.get("/:id", getuserbyid);
//router.post("/:id", updateuser); //temporary
router.patch("/:id", updateuser);
router.delete("/:id", deleteuser);

export default router;
