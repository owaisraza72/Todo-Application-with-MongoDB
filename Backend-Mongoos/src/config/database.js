const mongoos = require("mongoose");
const url = process.env.MONGO_URL;

const connectDB = async () => {
  await mongoos.connect(url);
};

module.exports = {
  connectDB,
};
