import app from "./app.js";
import { openDB } from "./settings/database.js";

const PORT = 4000;

openDB().then(() => {
  app.listen(PORT, () =>
    console.log(` Server running at http://localhost:${PORT}`)
  );
});
