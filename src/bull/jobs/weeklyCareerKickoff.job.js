import { getAllOnboardedUsers, getCareerDataForEmailNotification } from "../../services/emailnotification.service.js";
import { weeklyCareerKickoffEmailTemplate } from "../../emailTemplates/weeklyCareerKickoffEmail.template.js";
import { sendEmail } from "../../utils/brevo.service.js";
export const weeklyCareerKickoffJob = async () => {
  console.log("Starting weekly career kickoff email job...");

  const users = await getAllOnboardedUsers();
  if (users.length === 0) {
    console.log("No onboarded users found for weekly kickoff emails");
    return;
  }
  console.log(`Found ${users.length} onboarded users for weekly kickoff emails`);

  let processedCount = 0;
  let errorCount = 0;

  for (const user of users) {
    try {
      console.log(`Sending weekly kickoff email to user: ${user.id}`);

      // Get career data for personalization
      const careerData = await getCareerDataForEmailNotification(user.id);

      const htmlContent = weeklyCareerKickoffEmailTemplate(user.full_name, careerData);
      const subject = "Your career focus for this week";

      await sendEmail({
        to: user.email,
        subject: subject,
        htmlContent: htmlContent,
      });

      processedCount++;
      console.log(`✓ Weekly kickoff email sent to user: ${user.id}`);

      // Add a small delay to avoid overwhelming the email service
      await new Promise((resolve) => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`✗ Error sending weekly kickoff email to user ${user.id}:`, error);
      errorCount++;
    }
  }

  console.log(`Weekly career kickoff emails completed. Success: ${processedCount}, Errors: ${errorCount}`);
};
