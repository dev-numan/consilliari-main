import { getAllOnboardedUsers } from "../../services/emailnotification.service.js";
import { weeklyCareerReflectionEmailTemplate } from "../../emailTemplates/weeklyCareerReflectionEmail.template.js";
import { sendEmail } from "../../utils/brevo.service.js";

export const weeklyCareerReflectionJob = async () => {
  console.log("Starting weekly career reflection email job...");

  const users = await getAllOnboardedUsers();
  if (users.length === 0) {
    console.log("No onboarded users found for weekly reflection emails");
    return;
  }
  console.log(`Found ${users.length} onboarded users for weekly reflection emails`);

  let processedCount = 0;
  let errorCount = 0;

  for (const user of users) {
    try {
      console.log(`Sending weekly reflection email to user: ${user.id}`);

      const htmlContent = weeklyCareerReflectionEmailTemplate(user.full_name);
      const subject = "This week in your career: reflection + planning";
      await sendEmail({
        to: user.email,
        subject: subject,
        htmlContent: htmlContent,
      });

      processedCount++;
      console.log(`✓ Weekly reflection email sent to user: ${user.id}`);

      // Add a small delay to avoid overwhelming the email service
      await new Promise((resolve) => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`✗ Error sending weekly reflection email to user ${user.id}:`, error);
      errorCount++;
    }
  }

  console.log(`Weekly career reflection emails completed. Success: ${processedCount}, Errors: ${errorCount}`);
};
