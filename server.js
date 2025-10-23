const express = require("express");
const jobRoutes = require("./jobRoutes");
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/jobs", jobRoutes);
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
