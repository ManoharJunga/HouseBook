
export const createAuthService = ({
    userRepository,
    otpRepository,
    otpGenerator
}) => ({

    async sendOTP(payload) {
        const { name, phoneNumber, roleId } = payload;

        let user = await userRepository.findByPhone(phoneNumber);

        if (!user) {
            user = await userRepository.create({ name, phoneNumber, roleId });
        }

        const otp = otpGenerator();
        await otpRepository.deleteByPhone(phoneNumber);
        await otpRepository.create({ phoneNumber, otp });

        return {
            success: true,
            message: "OTP sent"
        };
    },

    async verifyOTP(payload) {
        const { phoneNumber, otp } = payload;

        const otpRecord = await otpRepository.findByPhone( phoneNumber );

        if (!otpRecord) {
            throw new Error( "OTP Expired");
        }

        if (
            otpRecord.otp !== otp
        ) {
            throw new Error(
                "Invalid OTP"
            );
        }

        await userRepository.verifyPhone(
            phoneNumber
        );

        await otpRepository.deleteOTP(
            otpRecord._id
        );

        return {
            success: true
        };

    }

});