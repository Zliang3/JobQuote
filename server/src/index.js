import "dotenv/config";
import express from "express";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";

import authRoutes from "./modules/auth/auth.routes.js";
import invoicesRoutes from "./modules/invoices/invoices.routes.js";
import paymentsRoutes from "./modules/payments/payments.routes.js";
import customersRoutes from "./modules/customers/customers.routes.js";
import catalogRoutes from "./modules/catalog/catalog.routes.js";
import estimatesRoutes from "./modules/estimates/estimates.routes.js";
import publicRoutes from "./modules/public/public.routes.js";
import jobsRoutes from "./modules/jobs/jobs.routes.js";
import scheduleRoutes from "./modules/schedule/schedule.routes.js";
import technicianRoutes from "./modules/technician/technician.routes.js";
import photosRoutes from "./modules/photos/photos.routes.js";
import reportsRoutes from "./modules/reports/reports.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Arman
app.use("/api/auth", authRoutes);
app.use("/api/invoices", invoicesRoutes);
app.use("/api/payments", paymentsRoutes);
// Nik
app.use("/api/customers", customersRoutes);
app.use("/api/catalog", catalogRoutes);
app.use("/api/estimates", estimatesRoutes);
// Zack
app.use("/api/public", publicRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/api/schedule", scheduleRoutes);
// Emran
app.use("/api/technician", technicianRoutes);
app.use("/api/photos", photosRoutes);
app.use("/api/reports", reportsRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
