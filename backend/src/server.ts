//start the server

import app from "./app";
import { PORT } from "./config/env";

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on http://0.0.0.0:5000");
});
