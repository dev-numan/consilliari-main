import { createError } from "../utils/createError.js";
import supabaseAdmin from "../lib/supabaseConfig.js";
import prisma from "../lib/prisma.js";
import { updateLastLogin } from "../services/auth.service.js";
import {
  reschedule3dInactivityEmail,
  reschedule7dInactivityEmail,
  reschedule14dInactivityEmail,
  reschedule21dInactivityEmail,
} from "../services/emailnotification.service.js";

export const protect = async (req, res, next) => {
  try {
    const accessToken = req.cookies.access_token;
    const refreshToken = req.cookies.refresh_token;

    if (accessToken) {
      const {
        data: { user },
        error,
      } = await supabaseAdmin.auth.getUser(accessToken);

      // If access token is valid
      if (!error && user) {
        const profile = await prisma.user.findUnique({ where: { id: user.id } });
        if (profile) {
          req.user = user;
          req.profile = profile;

          // Update last_login and reschedule inactivity emails
          updateLastLogin(user.id);
          reschedule3dInactivityEmail(user.id, profile.email, profile.full_name);
          reschedule7dInactivityEmail(user.id, profile.email, profile.full_name);
          reschedule14dInactivityEmail(user.id, profile.email, profile.full_name);
          reschedule21dInactivityEmail(user.id, profile.email, profile.full_name);

          return next();
        } else {
          return next(createError(401, "Not authenticated. User Profile not found"));
        }
      }
    }

    // If we reach here, access token is either missing or invalid
    // Try to refresh using refresh token
    if (!refreshToken) {
      return next(createError(401, "Not authenticated"));
    }

    // Attempt to refresh the session
    const { data: refreshData, error: refreshError } = await supabaseAdmin.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (refreshError || !refreshData?.session) {
      return next(createError(401, "Session expired. Please log in again."));
    }

    // Refresh was successful, set new tokens
    res.cookie("access_token", refreshData.session.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour
      path: "/",
    });

    res.cookie("refresh_token", refreshData.session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/",
    });

    // Get user data with the new access token
    const {
      data: { user: refreshedUser },
      error: userError,
    } = await supabaseAdmin.auth.getUser(refreshData.session.access_token);

    if (userError || !refreshedUser) {
      return next(createError(401, "Not Authenticated. User Auth not found with refreshed access token"));
    }

    const profile = await prisma.user.findUnique({ where: { id: refreshedUser.id } });
    if (!profile) {
      return next(createError(401, "Not Authenticaed. User Profile not found with refreshed token"));
    }

    req.user = refreshedUser;
    req.profile = profile;

    // Update last_login and reschedule inactivity emails for refreshed session
    updateLastLogin(refreshedUser.id);
    console.log("Resechduling inactivity emails for user: ", refreshedUser.id);
    reschedule3dInactivityEmail(refreshedUser.id, profile.email, profile.full_name);
    reschedule7dInactivityEmail(refreshedUser.id, profile.email, profile.full_name);
    reschedule14dInactivityEmail(refreshedUser.id, profile.email, profile.full_name);
    reschedule21dInactivityEmail(refreshedUser.id, profile.email, profile.full_name);

    return next(); // Continue to the original request
  } catch (err) {
    return next(createError(401, "Not authenticated"));
  }
};

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.profile) {
      return next(createError(401, "Not authenticated"));
    }

    if (!roles.includes(req.profile.role)) {
      return next(createError(403, "Not authorized to perform this action"));
    }

    next();
  };
};
