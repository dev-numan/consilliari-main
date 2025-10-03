import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { userDto } from "../dtos/auth.dto.js";
import {
  findUserById,
  createUser,
  updateUserEmailVerification,
  findUserByEmail,
  updateUserProfile,
  updateUserOnboardingStep,
  updateLastLogin,
} from "../services/auth.service.js";
import supabaseAdmin from "../lib/supabaseConfig.js";
import { createUserSettings } from "../services/user.settings.service.js";
import { emptyResumeState, emptyCareerBluePrintState } from "../constants/emptyOnboardingState.js";
import { s3Uploader, deleteS3Object } from "../utils/s3Uploader.js";
import { createFreePlanSubscription } from "../services/payment.service.js";
import {
  scheduleOnboardingEmailSequence,
  reschedule3dInactivityEmail,
  reschedule7dInactivityEmail,
  reschedule14dInactivityEmail,
  reschedule21dInactivityEmail,
} from "../services/emailnotification.service.js";

export const signup = catchAsync(async (req, res, next) => {
  const { email, password, full_name } = req.body;
  const existingUser = await findUserByEmail(email.toLowerCase());
  if (existingUser) {
    return next(createError(400, "Email already in use."));
  }
  const { data: authData, error: authError } = await supabaseAdmin.auth.signUp({
    email: email.toLowerCase(),
    password,
    options: {
      data: {
        full_name: full_name,
      },
      emailRedirectTo: `${process.env.CLIENT_URL}/auth/confirm-email`,
    },
  });
  if (authError) {
    return next(createError(authError.status || 400, authError.message));
  }

  const [userProfile] = await Promise.all([
    createUser({
      id: authData.user.id,
      email: email.toLowerCase(),
      full_name: full_name,
    }),
    createUserSettings(authData.user.id, "this is my resume", JSON.stringify(emptyResumeState), JSON.stringify(emptyCareerBluePrintState)),
    createFreePlanSubscription(authData.user.id),
  ]);

  res.status(201).json({
    success: true,
    message: "Registration successful. Please check your email for verification.",
    data: {
      user: userDto(userProfile),
    },
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  const { data, error: authError } = await supabaseAdmin.auth.signInWithPassword({
    email: email.toLowerCase(),
    password,
  });
  if (authError) {
    return next(createError(authError.status || 400, authError.message));
  }

  const profile = await findUserById(data.user.id);
  if (!profile) {
    return next(createError(404, "User profile not found"));
  }

  res.cookie("access_token", data.session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/",
  });

  res.cookie("refresh_token", data.session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });

  // Update last_login and reschedule inactivity emails
  updateLastLogin(data.user.id);
  reschedule3dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule7dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule14dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule21dInactivityEmail(data.user.id, profile.email, profile.full_name);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: userDto(profile),
    },
  });
});

export const logout = catchAsync(async (req, res, next) => {
  res.clearCookie("access_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  res.clearCookie("refresh_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  const { error } = await supabaseAdmin.auth.signOut();
  if (error) {
    return next(createError(error.status || 400, error.message));
  }

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

export const resetPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email.toLowerCase(), {
    redirectTo: `${process.env.CLIENT_URL}/auth/reset-password`,
  });
  if (error) return next(createError(error.status || 400, error.message));

  res.status(200).json({
    success: true,
    message: "Password reset instructions sent to your email",
  });
});

export const confirmPasswordReset = catchAsync(async (req, res, next) => {
  const { url, newPassword } = req.body;
  if (!url || !newPassword) {
    return next(createError(400, "url and new password are required"));
  }
  const urlObj = new URL(url);
  const hash = urlObj.hash.substring(1);
  const params = new URLSearchParams(hash);
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");

  if (!accessToken || !refreshToken) {
    return next(createError(400, "Invalid or expired token"));
  }

  const { data: sessionData, error: sessionError } = await supabaseAdmin.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  if (sessionError) {
    return next(createError(sessionError.status || 401, sessionError.message));
  }
  const { data: updateData, error: updateError } = await supabaseAdmin.auth.updateUser({
    password: newPassword,
  });

  if (updateError) {
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");
    return next(createError(updateError.status || 400, updateError.message));
  }

  if (!sessionData || !sessionData.session) {
    return next(createError(200, "Password updated successfully"));
  }

  res.cookie("access_token", sessionData.session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/",
  });

  res.cookie("refresh_token", sessionData.session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Password updated successfully",
  });
});

export const confirmEmail = catchAsync(async (req, res, next) => {
  const { url } = req.body;

  if (!url) {
    return next(createError(400, "Confirmation URL is required"));
  }

  const urlObj = new URL(url);
  const hash = urlObj.hash.substring(1);
  const params = new URLSearchParams(hash);
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");

  if (!accessToken || !refreshToken) {
    return next(createError(400, "Invalid or expired confirmation link"));
  }

  const { data: sessionData, error: sessionError } = await supabaseAdmin.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  if (sessionError) {
    return next(createError(sessionError.status || 401, sessionError.message));
  }

  const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(accessToken);

  if (userError) {
    return next(createError(userError.status || 400, userError.message));
  }

  if (!userData.user.email_confirmed_at) {
    return next(createError(400, "Email confirmation failed"));
  }

  const updatedUser = await updateUserEmailVerification(userData.user.id);

  res.cookie("access_token", sessionData.session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/",
  });

  res.cookie("refresh_token", sessionData.session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Email verified successfully",
    data: {
      user: userDto(updatedUser),
    },
  });
  updateUserOnboardingStep(updatedUser.id, 1);
  // Schedule complete onboarding email sequence
  scheduleOnboardingEmailSequence(updatedUser.id, updatedUser.email, updatedUser.full_name);
});

export const getGoogleAuthUrl = catchAsync(async (req, res, next) => {
  const { data, error } = await supabaseAdmin.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.CLIENT_URL}/auth/google/callback`,
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });

  if (error) {
    return next(createError(error.status || 400, error.message));
  }
  res.status(200).json({
    success: true,
    data: {
      url: data.url,
    },
  });
});

export const handleGoogleCallback = catchAsync(async (req, res, next) => {
  const { url } = req.body;
  if (!url) {
    return next(createError(400, "No URL provided"));
  }

  const urlObj = new URL(url);
  const hash = urlObj.hash.substring(1);
  const params = new URLSearchParams(hash);
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");

  if (!accessToken || !refreshToken) {
    return next(createError(400, "Invalid or expired token"));
  }

  const { data, error } = await supabaseAdmin.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  if (error) {
    return next(createError(error.status || 400, error.message));
  }

  let profile = await findUserById(data.user.id);

  if (!profile) {
    profile = await createUser({
      id: data.user.id,
      email: data.user.email,
      full_name: data.user.user_metadata?.full_name || "",
      email_verified: true,
    });
    await createUserSettings(profile?.id, "this is my resume", JSON.stringify(emptyResumeState), JSON.stringify(emptyCareerBluePrintState));
    await createFreePlanSubscription(data.user.id);
    updateUserOnboardingStep(profile.id, 1);
    // Schedule complete onboarding email sequence for new Google users
    scheduleOnboardingEmailSequence(profile.id, profile.email, data.user.user_metadata?.full_name || profile.full_name);
  }

  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/",
  });

  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });

  // Update last_login and reschedule inactivity emails
  updateLastLogin(data.user.id);
  reschedule3dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule7dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule14dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule21dInactivityEmail(data.user.id, profile.email, profile.full_name);

  res.status(200).json({
    success: true,
    message: "Google authentication successful",
    data: {
      user: userDto(profile),
    },
  });
});

export const getLinkedInAuthUrl = catchAsync(async (req, res, next) => {
  const { data, error } = await supabaseAdmin.auth.signInWithOAuth({
    provider: "linkedin_oidc",
    options: {
      redirectTo: `${process.env.CLIENT_URL}/auth/linkedin/callback`,
      scopes: "openid profile email",
    },
  });

  if (error) {
    return next(createError(error.status || 400, error.message));
  }
  res.status(200).json({
    success: true,
    data: {
      url: data.url,
    },
  });
});

export const handleLinkedInCallback = catchAsync(async (req, res, next) => {
  const { url } = req.body;
  if (!url) {
    return next(createError(400, "No URL provided"));
  }

  const urlObj = new URL(url);
  const hash = urlObj.hash.substring(1);
  const params = new URLSearchParams(hash);
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");

  if (!accessToken || !refreshToken) {
    return next(createError(400, "Invalid or expired token"));
  }

  const { data, error } = await supabaseAdmin.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  if (error) {
    return next(createError(error.status || 400, error.message));
  }

  let profile = await findUserById(data.user.id);
  if (!profile) {
    profile = await createUser({
      id: data.user.id,
      email: data.user.email,
      full_name: data.user.user_metadata?.name || "",
      email_verified: true,
    });
    await createUserSettings(profile?.id, "this is my resume", JSON.stringify(emptyResumeState), JSON.stringify(emptyCareerBluePrintState));
    await createFreePlanSubscription(data.user.id);
    updateUserOnboardingStep(profile.id, 1);
    // Schedule complete onboarding email sequence for new LinkedIn users
    scheduleOnboardingEmailSequence(profile.id, profile.email, data.user.user_metadata?.name || profile.full_name);
  }

  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000, // 1 hour
    path: "/",
  });

  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });

  // Update last_login and reschedule inactivity emails
  updateLastLogin(data.user.id);
  reschedule3dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule7dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule14dInactivityEmail(data.user.id, profile.email, profile.full_name);
  reschedule21dInactivityEmail(data.user.id, profile.email, profile.full_name);

  res.status(200).json({
    success: true,
    message: "LinkedIn authentication successful",
    data: {
      user: userDto(profile),
    },
  });
});

export const getMe = catchAsync(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: userDto(req.profile),
    },
  });
});

export const refreshToken = catchAsync(async (req, res, next) => {
  const refreshToken = req.cookies.refresh_token;
  if (!refreshToken) {
    return next(createError(401, "No refresh token"));
  }

  const { data: refreshData, error: refreshError } = await supabaseAdmin.auth.refreshSession({ refresh_token: refreshToken });

  if (refreshError || !refreshData?.session) {
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");
    console.log("refresh expire", refreshError);
    return next(createError(401, "Session expired. Please log in again."));
  }

  res.cookie("access_token", refreshData.session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000, // 1 h
    path: "/",
  });

  res.cookie("refresh_token", refreshData.session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 d
    path: "/",
  });

  return res.status(200).json({ message: "Tokens refreshed" });
});

export const updateProfile = catchAsync(async (req, res, next) => {
  const { full_name } = req.body;
  const updateData = {};

  if (full_name) {
    updateData.full_name = full_name;
  }

  if (req.file) {
    const currentUser = await findUserById(req.user.id);
    if (currentUser.profile_picture) {
      await deleteS3Object(currentUser.profile_picture);
    }
    const uploadResult = await s3Uploader(req.file);
    if (!uploadResult.success) {
      return next(createError(500, "Failed to upload profile picture"));
    }
    updateData.profile_picture = uploadResult.url;
  }

  const updatedUser = await updateUserProfile(req.user.id, updateData);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: {
      user: userDto(updatedUser),
    },
  });
});
