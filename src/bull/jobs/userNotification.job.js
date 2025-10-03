import { sendEmail } from "../../utils/brevo.service.js";
import { generateWelcomeEmailTemplate } from "../../emailTemplates/welcomeEmail.template.js";
import { generate2HourOnboardingAbandonmentTemplate } from "../../emailTemplates/2hourOnboardingAbandonmentEmail.template.js";
import { generate24HourOnboardingAbandonmentTemplate } from "../../emailTemplates/24hourOnboardingAbandonmentEmail.template.js";
import { generate48HourOnboardingAbandonmentTemplate } from "../../emailTemplates/48hourOnboardingAbandonmentEmail.template.js";
import { generate72HourOnboardingAbandonmentTemplate } from "../../emailTemplates/72hourOnboardingAbandonmentEmail.template.js";
import { chatbotNotUsedEmailTemplate } from "../../emailTemplates/chatbotNotUsedEmail.template.js";
import { platformTourEmailTemplate } from "../../emailTemplates/platformTourEmail.template.js";
import { salaryTabNotUsedEmailTemplate } from "../../emailTemplates/salaryTabNotUsedEmail.template.js";
import { careerGoalsTabNotUsedEmailTemplate } from "../../emailTemplates/careerGoalsTabNotUsedEmail.template.js";
import { careerRoadmapTabNotUsedEmailTemplate } from "../../emailTemplates/careerRoadmapTabNotUsedEmail.template.js";
import { threeDayInactivityEmailTemplate } from "../../emailTemplates/3dayInactivityEmail.template.js";
import { sevenDayInactivityEmailTemplate } from "../../emailTemplates/7dayInactivityEmail.template.js";
import { twoWeekInactivityEmailTemplate } from "../../emailTemplates/2weekInactivityEmail.template.js";
import { threeWeekInactivityEmailTemplate } from "../../emailTemplates/3weekInactivityEmail.template.js";
import { improvedResumeCompletedEmailTemplate } from "../../emailTemplates/improvedResumeCompletedEmail.template.js";
import { findUserById } from "../../services/auth.service.js";
import { hasUserSentMessages } from "../../services/chatbot.service.js";
import { getCareerDataForEmailNotification, getSalaryDataForEmailNotification } from "../../services/emailnotification.service.js";

export const userNotificationJob = async (job) => {
  const { userId, email, type, data } = job.data;

  console.log(`==== USER NOTIFICATION JOB EXECUTED ====`);
  console.log(`User ID: ${userId}`);
  console.log(`Email: ${email}`);
  console.log(`Type: ${type}`);
  console.log(`Execution time: ${new Date().toISOString()}`);

  try {
    let htmlContent, subject;
    const { name } = data;

    const user = await findUserById(userId);
    if (!user) {
      console.log(`User ${userId} not found, skipping ${type} email`);
      return;
    }
    // For onboarding abandonment emails, check if user has completed onboarding
    const isOnboardingEmail = [
      "2hour-onboarding-abandonment",
      "24hour-onboarding-abandonment",
      "48hour-onboarding-abandonment",
      "72hour-onboarding-abandonment",
    ].includes(type);

    if (isOnboardingEmail) {
      if (user.is_onboarding_completed) {
        console.log(`User ${userId} has completed onboarding, skipping ${type} email`);
        return;
      }
    }

    // if / else if flow
    if (type === "welcome") {
      htmlContent = generateWelcomeEmailTemplate(name);
      subject = "Welcome to Consiliari! Your career transformation starts now";
    } else if (type === "2hour-onboarding-abandonment") {
      htmlContent = generate2HourOnboardingAbandonmentTemplate(name);
      subject = "Start your career optimization in 5 minutes";
    } else if (type === "24hour-onboarding-abandonment") {
      htmlContent = generate24HourOnboardingAbandonmentTemplate(name);
      subject = `You were onboarding and left off - Finish in 90 seconds.`;
    } else if (type === "48hour-onboarding-abandonment") {
      htmlContent = generate48HourOnboardingAbandonmentTemplate(name);
      subject = "Most users finish in under 3 minutes. Want the shortcut?";
    } else if (type === "72hour-onboarding-abandonment") {
      htmlContent = generate72HourOnboardingAbandonmentTemplate(name);
      subject = `Skip setup. Get your "3 Moves" now.`;
    } else if (type === "7d-login-coach-unused") {
      const hasMessages = await hasUserSentMessages(userId);
      if (hasMessages) {
        console.log(`User ${userId} has already used the coach, skipping 7d coach unused email`);
        return;
      }
      htmlContent = chatbotNotUsedEmailTemplate(name);
      subject = "Having trouble? Let me help you get unstuck";
    } else if (type === "platform-tour") {
      htmlContent = platformTourEmailTemplate(name);
      subject = "Welcome to your career command center – here's your guided tour";
    } else if (type === "14day-login-salary-tab-unused") {
      if (user.salary_tab_last_accessed) {
        console.log(`User ${userId} has already accessed salary tab, skipping 14day salary tab unused email`);
        return;
      }
      const salaryData = await getSalaryDataForEmailNotification(userId);

      htmlContent = salaryTabNotUsedEmailTemplate(name, salaryData);
      subject = "Salary Analytics: We work and we earn (check your market value)";
    } else if (type === "14day-login-career-goals-tab-unused") {
      if (user.career_goals_tab_last_accessed) {
        console.log(`User ${userId} has already accessed career goals tab, skipping 14day career goals tab unused email`);
        return;
      }
      htmlContent = careerGoalsTabNotUsedEmailTemplate(name);
      subject = "The #1 thing successful professionals do differently";
    } else if (type === "14day-login-career-roadmap-tab-unused") {
      if (user.career_roadmap_tab_last_accessed) {
        console.log(`User ${userId} has already accessed career roadmap tab, skipping 14day career roadmap tab unused email`);
        return;
      }
      const careerData = await getCareerDataForEmailNotification(userId);
      htmlContent = careerRoadmapTabNotUsedEmailTemplate(name, careerData);
      subject = careerData.isAtCareerPeak
        ? `You've reached the top! Now excel as ${careerData.currentRole}`
        : `Your personalized path to ${careerData.targetRole} (step-by-step plan inside)`;
    } else if (type === "3d-no-login") {
      const careerData = await getCareerDataForEmailNotification(userId);
      htmlContent = threeDayInactivityEmailTemplate(name, careerData);
      subject = "We miss you! Your career goals are waiting...";
    } else if (type === "7d-no-login") {
      htmlContent = sevenDayInactivityEmailTemplate(name);
      subject = "Your career insights are getting stale";
    } else if (type === "14d-no-login") {
      const careerData = await getCareerDataForEmailNotification(userId);
      htmlContent = twoWeekInactivityEmailTemplate(name, careerData);
      subject = "You're only using 20% of Consiliārī's power (unlock the rest)";
    } else if (type === "21d-no-login") {
      htmlContent = threeWeekInactivityEmailTemplate(name);
      subject = "Professionals with goals are 42% more likely to succeed";
    } else if (type === "improved-resume-completed") {
      const { resumeUrl } = data;
      htmlContent = improvedResumeCompletedEmailTemplate(name, resumeUrl);
      subject = "Your enhanced resume is ready – download now";
    } else {
      console.log(`Unknown email type: ${type}`);
      return;
    }

    // Send email
    await sendEmail({
      to: email,
      subject: subject,
      htmlContent: htmlContent,
    });
  } catch (error) {
    console.error(`❌ Error sending ${type} email to ${email}:`, error);
  }
  console.log(`=========================================`);
};
