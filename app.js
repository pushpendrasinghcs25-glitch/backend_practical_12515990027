const express = require("express");
const app = express();
const studentRoutes = require("./routes/students");


app.use(express.json());    


app.use("/students", studentRoutes);


app.use((req, res) => {
  res.status(404).json({ message: "route not found" });
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`); 
});