const moongoose = require("mongoose");

const connectDB = async () => {
  try {
    await moongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connect successfully");
  } catch (error) {
    console.log("Mongodb connection failed", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
