import { getAllOnboardedUsers } from "../../services/emailnotification.service.js";
import { weeklyMidWeekCheckInEmailTemplate } from "../../emailTemplates/weeklyMidWeekCheckInEmail.template.js";
import { sendEmail } from "../../utils/brevo.service.js";

export const weeklyMidWeekCheckInJob = async () => {
  console.log("Starting weekly mid-week check-in email job...");

  const users = await getAllOnboardedUsers();
  if (users.length === 0) {
    console.log("No onboarded users found for weekly mid-week check-in emails");
    return;
  }
  console.log(`Found ${users.length} onboarded users for weekly mid-week check-in emails`);

  let processedCount = 0;
  let errorCount = 0;

  for (const user of users) {
    try {
      console.log(`Sending weekly mid-week check-in email to user: ${user.id}`);

      const htmlContent = weeklyMidWeekCheckInEmailTemplate(user.full_name);
      const subject = "Wednesday check-in: How's your week going?";

      await sendEmail({
        to: user.email,
        subject: subject,
        htmlContent: htmlContent,
      });

      processedCount++;
      console.log(`✓ Weekly mid-week check-in email sent to user: ${user.id}`);

      // Add a small delay to avoid overwhelming the email service
      await new Promise((resolve) => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`✗ Error sending weekly mid-week check-in email to user ${user.id}:`, error);
      errorCount++;
    }
  }

  console.log(`Weekly mid-week check-in emails completed. Success: ${processedCount}, Errors: ${errorCount}`);
};
