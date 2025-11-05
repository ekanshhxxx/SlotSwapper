import app from './app.js';
import dotenv from 'dotenv';

import slotRoutes from "./routes/slotRoutes.js";
app.use("/api/slots", slotRoutes);

dotenv.config();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
