import SibApiV3Sdk from "@sendinblue/client";
import dotenv from "dotenv";

dotenv.config();

// Create transactional emails API instance directly
const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

// Set API key using the setApiKey method
apiInstance.setApiKey(SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_API_KEY);

/**
 * Sends an email using Brevo (formerly SendinBlue).
 * @param {string} to - Recipient email address
 * @param {string} from - Sender email address (optional, uses env var if not provided)
 * @param {string} subject - Email subject
 * @param {string} htmlContent - HTML content of the email
 * @param {string} textContent - Plain text content (optional)
 * @param {string} senderName - Name of the sender (optional)
 */
export const sendEmail = async ({
  to,
  from = process.env.BREVO_SENDER_EMAIL,
  subject,
  htmlContent,
  textContent = null,
  senderName = process.env.BREVO_SENDER_NAME || "Consiliari",
}) => {
  // Prepare email data
  let sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

  sendSmtpEmail.subject = subject;
  sendSmtpEmail.htmlContent = htmlContent;

  if (textContent) {
    sendSmtpEmail.textContent = textContent;
  }

  sendSmtpEmail.sender = {
    name: senderName,
    email: from,
  };

  sendSmtpEmail.to = [
    {
      email: to,
    },
  ];

  try {
    const response = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log(`✅ Email sent to ${to} successfully.`);
    return response;
  } catch (error) {
    console.error(`❌ Error sending email to ${to}:`, error);
  }
};

/**
 * Batch send emails to multiple recipients
 * @param {Array} emails - Array of email objects with { to, subject, htmlContent, textContent? }
 * @param {string} from - Sender email address (optional)
 * @param {string} senderName - Name of the sender (optional)
 */
export const sendBatchEmails = async ({ emails, from = process.env.BREVO_SENDER_EMAIL, senderName = process.env.BREVO_SENDER_NAME || "Consiliari" }) => {
  const results = [];

  for (const email of emails) {
    try {
      const result = await sendEmail({
        ...email,
        from,
        senderName,
      });
      results.push({ success: true, email: email.to, result });
    } catch (error) {
      results.push({ success: false, email: email.to, error });
    }
  }

  return results;
};
