// otp.repository.js

import OTP from "./otp.model.js";

export const createOTPRepository = () => ({

  create({ phoneNumber, otp }) {
    return OTP.create({
      phoneNumber,
      otp,
      expiresAt: new Date(
        Date.now() + 5 * 60 * 1000
      )
    });
  },

  findByPhone(phoneNumber) {
    return OTP.findOne({
      phoneNumber
    });
  },

  deleteByPhone(phoneNumber) {
    return OTP.findOneAndDelete({
      phoneNumber
    });
  },

  deleteOTP(id) {
    return OTP.deleteOne({
      _id: id
    });
  }

});