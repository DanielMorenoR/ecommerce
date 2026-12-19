require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/products", require("./routes/productsRoute.js"));
app.use("/users", require("./routes/usersRoute.js"));
app.get("/", (req, res) => {
  res.json({ ok: true, data: "server working" });
});

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado");
    app.listen(process.env.PORT, () =>
      console.log(`http://localhost:${process.env.PORT}`),
    );
  } catch (error) {
    console.error("Error al conectar:", error.message);
    process.exit(1);
  }
};

start();
