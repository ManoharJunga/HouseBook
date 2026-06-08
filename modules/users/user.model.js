import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    phoneNumber: {
      type: String,
      required: true,
      unique: true
    },

    isPhoneVerified: {
      type: Boolean,
      default: false
    },

    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: true
    },

    city: String,

    district: String,

    state: String,

    pincode: String,

    latitude: Number,

    longitude: Number
  },
  {
    timestamps: true
  }
);

export default mongoose.model("User", userSchema);