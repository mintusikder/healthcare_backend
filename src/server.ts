  // Start the server

import { app } from "./app";

const boostApp = () => {
  try {
    app.listen(5000, () => {
      console.log("Server is running on http://localhost:5000");
    });
  } catch (err) {
    console.error("Error starting the server:", err);
  }
};

boostApp();