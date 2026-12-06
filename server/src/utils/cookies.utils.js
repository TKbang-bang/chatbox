export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV == "production",
  sameSite: process.env.NODE_ENV == "production" ? "none" : "lax",
  maxAge: 1000 * 60 * 60 * 24 * 30,
  path: "/",
};

export const clearCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};

export const sendingCookies = (res, accessToken, refreshToken, message) => {
  res.cookie("refreshToken", refreshToken, cookieOptions);
  res.setHeader("access-token", accessToken);
  res.status(201).json({ message });
};
