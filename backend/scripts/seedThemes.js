import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import IndustryTheme from "../models/IndustryTheme.js";
import { IT_THEME_COLORS } from "../config/industryThemeDefaults.js";

dotenv.config();

const themes = [
  {
    industryName: "Healthcare",
    primaryColor: "#1976D2",
    secondaryColor: "#FFFFFF",
    accentColor: "#009688",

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
    ...IT_THEME_COLORS,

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
    primaryColor: "#166534",
    secondaryColor: "#D4AF37",
    accentColor: "#F59E0B",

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
    primaryColor: "#C2410C",
    secondaryColor: "#FFF7ED",
    accentColor: "#EAB308",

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
