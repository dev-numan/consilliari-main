import cookie from "cookie";
import supabaseAdmin from "../lib/supabaseConfig.js";
import prisma from "../lib/prisma.js";

export const socketAuthMiddleware = async (socket, next) => {
  try {
    const cookiesHeader = socket.handshake.headers.cookie;
    if (!cookiesHeader) {
      return next(new Error("Unauthorized:"));
    }

    const cookies = cookie.parse(cookiesHeader);
    const accessToken = cookies.access_token;

    if (!accessToken) {
      return next(new Error("Unauthorized: Access token missing."));
    }

    // Verify token with Supabase
    const {
      data: { user },
      error,
    } = await supabaseAdmin.auth.getUser(accessToken);

    if (error || !user) {
      return next(new Error("Unauthorized: Invalid or expired token."));
    }

    // Fetch user profile from DB
    const profile = await prisma.user.findUnique({ where: { id: user.id } });

    if (!profile) {
      return next(new Error("Unauthorized: User profile not found."));
    }

    // Attach user and profile to socket
    socket.user = user;
    socket.profile = profile;

    return next();
  } catch (err) {
    return next(new Error("Unauthorized: " + err.message));
  }
};
