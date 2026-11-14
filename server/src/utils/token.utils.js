import jwt from "jsonwebtoken";

export const createAccessToken = (userId) => {
  return jwt.sign({ userID: userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });
};

export const createRefreshToken = (userId) => {
  return jwt.sign({ userID: userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "30d",
  });
};

export const tokensValidation = (accessToken, refreshToken) => {
  try {
    // verifying the access token
    const { userID } = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    if (!userID) throw new Error("Invalid access token");

    return { success: true, userID, level: "a" };
  } catch (error) {
    try {
      // verifying refresh token
      const { userID } = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
      );
      if (!userID) throw new Error("Invalid refresh token");

      // creating new tokens
      const newAccessToken = createAccessToken(userID);
      const newRefreshToken = createRefreshToken(userID);

      return {
        success: true,
        userID,
        level: "b",
        tokens: { newAccessToken, newRefreshToken },
      };
    } catch (error) {
      return { success: false };
    }
  }
};
