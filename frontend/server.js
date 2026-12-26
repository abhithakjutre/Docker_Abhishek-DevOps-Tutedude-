const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Flask backend URL
const BACKEND_URL =
  process.env.BACKEND_URL || "http://127.0.0.1:5000";

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home page
app.get("/", (req, res) => {
  res.render("index", { message: null, error: null });
});

// Submit student registration form
app.post("/register", async (req, res) => {
  try {
    const { name, email, course } = req.body;

    const response = await fetch(
      `${BACKEND_URL}/api/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, course })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).render("index", {
        message: null,
        error: result.message
      });
    }

    res.render("index", {
      message: result.message,
      error: null
    });

  } catch (error) {
    console.error("Backend connection error:", error.message);

    res.status(502).render("index", {
      message: null,
      error: "Unable to connect to Flask backend."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend running on port ${PORT}`);
});
