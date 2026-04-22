// Import the Router tool from Express
import { Router } from "express";
// Import all our chefs (functions) from the users controller
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/users.controller";

// Create a new router instance
const router = Router();

// Map specific URLs and HTTP methods to their specific functions.
// Note: We don't write '/users' here because this router will be mounted to '/users' in index.ts later.
router.get("/", getAllUsers);           // GET /users      -> Handled by getAllUsers
router.get("/:id", getUserById);        // GET /users/2    -> Handled by getUserById
router.post("/", createUser);           // POST /users     -> Handled by createUser
router.put("/:id", updateUser);         // PUT /users/2    -> Handled by updateUser
router.delete("/:id", deleteUser);      // DELETE /users/2 -> Handled by deleteUser

// Export the configured router so index.ts can use it.
export default router;