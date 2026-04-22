// Import the main express framework
import express from "express";
// Import the Request and Response types for our 404 catch-all
import type { Request, Response } from "express";

// Import our two route files (The Traffic Cops)
import usersRouter from "./routes/users.routes";
import listingsRouter from "./routes/listings.routes";

// Initialize the Express application
const app = express();
const PORT = 3000;

// ==========================================
// MIDDLEWARE (CRITICAL)
// ==========================================
// This tells Express to translate incoming JSON data from the request body so we can read it.
// MUST be placed BEFORE the routes.
app.use(express.json());


// ==========================================
// MOUNTING ROUTES
// ==========================================
// Any request starting with '/users' gets sent to the usersRouter.
app.use("/users", usersRouter);

// Any request starting with '/listings' gets sent to the listingsRouter.
app.use("/listings", listingsRouter);


// ==========================================
// 404 CATCH-ALL ROUTE
// ==========================================
// If a customer asks for a route that doesn't exist (like /apples), this catches it.
// The '*' means "literally everything else".
app.use("*", (req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});


// ==========================================
// START THE SERVER
// ==========================================
// Turn the server on and make it listen on Port 3000.
app.listen(PORT, () => {
  console.log(`Airbnb API is running on http://localhost:${PORT}`);
});