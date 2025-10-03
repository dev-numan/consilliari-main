export const onboardingDto = (userSettings) => {
  return {
    resume: JSON.parse(userSettings.resume),
    career_blueprint: JSON.parse(userSettings.career_blueprint),
  };
};
