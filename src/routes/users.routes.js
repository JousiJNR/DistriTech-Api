// src/routes/users.routes.js
import { Router } from "express";
import { getUsers, createUser } from "../controllers/users.controller.js";

const router = Router();

// GET: Listar todos los usuarios
router.get("/", getUsers);

// POST: Crear usuario
router.post("/", createUser);

export default router;
