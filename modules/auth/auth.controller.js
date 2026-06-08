import { authService } from "../../container.js";

export const sendOTP = async (req, res) => {
  try {
    const result = await authService.sendOTP(req.body);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const result = await authService.verifyOTP(req.body);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};