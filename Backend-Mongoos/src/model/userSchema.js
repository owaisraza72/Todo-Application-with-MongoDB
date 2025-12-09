const mongoos = require("mongoose");
const { Schema } = mongoos;

const userSchema = new Schema(
  {
    text: {
      type: String,
      require: true,
    },
    // age: {
    //   type: Number,
    //   require: true,
    // },
    // course: {
    //   type: String,
    //   require: true,
    // },
  },
  {
    collection: "TodoAppUsers",
  }
);

const User = mongoos.model("User", userSchema);

module.exports = {
  User,
};
