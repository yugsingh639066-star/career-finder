require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Career = require("./models/Career");

const app = express();

app.use(cors());
app.use(express.json());

// ==========================
// HOME ROUTE
// ==========================

app.get("/", (req, res) => {
  res.send("Career Finder Backend is Running!");
});

// ==========================
// GET ALL CAREERS
// ==========================

app.get("/api/careers", async (req, res) => {
  try {
    const careers = await Career.find();

    res.json(careers);
  } catch (error) {
    console.log("GET CAREERS ERROR:", error);

    res.status(500).json({
      message: "Failed to get careers",
      error: error.message
    });
  }
});

// ==========================
// ADD NEW CAREER
// ==========================

app.post("/api/careers", async (req, res) => {
  try {
    console.log("New career received:", req.body);

    const { title, description, skills, salary, roadmap } = req.body;

    // Check required fields
    if (
      !title ||
      !description ||
      !skills ||
      !salary ||
      !roadmap
    ) {
      return res.status(400).json({
        message: "Please fill all career fields."
      });
    }

    const newCareer = new Career({
      title,
      description,
      skills,
      salary,
      roadmap
    });

    const savedCareer = await newCareer.save();

    console.log("Career added:", savedCareer.title);

    res.status(201).json({
      message: "Career added successfully!",
      career: savedCareer
    });

  } catch (error) {
    console.log("ADD CAREER ERROR:", error);

    res.status(500).json({
      message: "Failed to add career",
      error: error.message
    });
  }
});

// ==========================
// DELETE CAREER
// ==========================

app.delete("/api/careers/:id", async (req, res) => {
  try {
    const deletedCareer = await Career.findByIdAndDelete(
      req.params.id
    );

    if (!deletedCareer) {
      return res.status(404).json({
        message: "Career not found"
      });
    }

    res.json({
      message: "Career deleted successfully!"
    });

  } catch (error) {
    console.log("DELETE CAREER ERROR:", error);

    res.status(500).json({
      message: "Failed to delete career",
      error: error.message
    });
  }
});

// ==========================
// MONGODB CONNECTION
// ==========================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(5000, () => {
      console.log(
        "Server running on http://localhost:5000"
      );
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:");
    console.log(error.message);
  });