require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Question = require("./models/Question");
const User = require("./models/User");
const questions = require("./data/questions");

const importData = async () => {
  try {
    await connectDB();

    await Question.deleteMany();
    const inserted = await Question.insertMany(questions);
    console.log(`Questions Imported Successfully (${inserted.length} total)`);

    // Optional admin seeding strictly from environment variables (never hardcoded)
    const adminEmail = process.env.SEED_ADMIN_EMAIL;
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;
    const adminName = process.env.SEED_ADMIN_NAME || "Platform Admin";

    if (adminEmail && adminPassword) {
      const normalizedEmail = adminEmail.trim().toLowerCase();
      const existingAdmin = await User.findOne({ email: normalizedEmail });
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        await User.create({
          name: adminName,
          email: normalizedEmail,
          password: hashedPassword,
          role: "admin",
        });
        console.log(`Admin account created for ${normalizedEmail}`);
      } else if (existingAdmin.role !== "admin") {
        existingAdmin.role = "admin";
        await existingAdmin.save();
        console.log(`Updated ${normalizedEmail} to admin role`);
      }
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeder failed:", error.message);
    process.exit(1);
  }
};

importData();
