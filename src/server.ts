// Start the server
import { app } from "./app";

const port = Number(process.env.PORT) || 5000;

const boostApp = () => {
  try {
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Error starting the server:", err);
  }
};

boostApp();