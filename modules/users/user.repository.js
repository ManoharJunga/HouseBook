import User from "./user.model.js";

export const createUserRepository = () => ({

  findByPhone(phoneNumber) {
    return User.findOne({
      phoneNumber
    });
  },

  create(data) {
    return User.create(data);
  },

  verifyPhone(phoneNumber) {
    return User.findOneAndUpdate(
      { phoneNumber },
      {
        isPhoneVerified: true
      }
    );
  }

});