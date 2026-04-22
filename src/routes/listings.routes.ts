// Import Router tool
import { Router } from "express";
// Import all controller functions for listings
import {
  getAllListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
} from "../controllers/listings.controller";

// Create a new router instance
const router = Router();

// Map methods to functions
router.get("/", getAllListings);
router.get("/:id", getListingById);
router.post("/", createListing);
router.put("/:id", updateListing);
router.delete("/:id", deleteListing);

// Export the router
export default router;