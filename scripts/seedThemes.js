import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import IndustryTheme from "../models/IndustryTheme.js";

dotenv.config();

const themes = [
  {
    industryName: "Healthcare",
    primaryColor: "#1F6D90",
    secondaryColor: "#E3F6FB",
    accentColor: "#3DB3CF",

    bannerImageUrl: "/images/themes/healthcare.jpg",

    fontFamily: "Arial, sans-serif",

    icons: [
      "FaHospital",
      "FaHeartbeat",
      "FaStethoscope",
      "FaUserMd"
    ],

    layout: "medical"
  },

  {
    industryName: "IT & Software",
    primaryColor: "#595653",
    secondaryColor: "#F1EFED",
    accentColor: "#A4A09D",

    bannerImageUrl: "/images/themes/technology.jpg",

    fontFamily: "Arial, sans-serif",

    icons: [
      "FaLaptopCode",
      "FaCode",
      "FaCloud",
      "FaDatabase"
    ],

    layout: "technology"
  },

  {
    industryName: "Real Estate",
    primaryColor: "#B84D08",
    secondaryColor: "#FFF0E3",
    accentColor: "#FF8A25",

    bannerImageUrl: "/images/themes/real-estate.jpg",

    fontFamily: "Georgia, serif",

    icons: [
      "FaBuilding",
      "FaHome",
      "FaKey",
      "FaMapMarkerAlt"
    ],

    layout: "property"
  },

  {
    industryName: "Restaurant",
    primaryColor: "#7E673E",
    secondaryColor: "#F7F0E3",
    accentColor: "#B89B67",

    bannerImageUrl: "/images/themes/restaurant.jpg",

    fontFamily: "Georgia, serif",

    icons: [
      "FaUtensils",
      "FaCoffee",
      "FaPizzaSlice",
      "FaHamburger"
    ],

    layout: "food"
  }
];

const seedThemes = async () => {
  try {
    await connectDB();

    if (
      !process.env.DB_NAME ||
      mongoose.connection.name !== process.env.DB_NAME
    ) {
      throw new Error("Unexpected database connection");
    }

    console.log(
      "Connected database:",
      mongoose.connection.name
    );

    for (const theme of themes) {
      const updatedTheme =
        await IndustryTheme.findOneAndUpdate(
          {
            industryName: theme.industryName
          },
          {
            $set: theme
          },
          {
            upsert: true,
            returnDocument: "after",
            runValidators: true
          }
        );

      console.log(
        `${updatedTheme.industryName} theme saved successfully`
      );
    }

    const savedThemes = await IndustryTheme.find({
      industryName: {
        $in: themes.map((theme) => theme.industryName)
      }
    })
      .select(
        "industryName primaryColor secondaryColor accentColor bannerImageUrl fontFamily icons layout -_id"
      )
      .lean();

    console.log("\nSaved industry themes:");

    console.table(
      savedThemes.map((theme) => ({
        Industry: theme.industryName,
        PrimaryColor: theme.primaryColor,
        AccentColor: theme.accentColor,
        Icons: theme.icons.length,
        Layout: theme.layout
      }))
    );

    console.log(
      `Total industry themes: ${savedThemes.length}`
    );

    console.log(
      "Four industry themes seeded successfully!"
    );

  } catch (error) {
    console.error(
      "Theme seeding failed:",
      error.message
    );

    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

seedThemes();