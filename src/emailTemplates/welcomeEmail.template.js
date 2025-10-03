export const generateWelcomeEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    body {
      font-family: 'Poppins', sans-serif;
      color: #333;
      line-height: 1.6;
      margin: 0;
padding: 0;
      background-color: #f9f9f9;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    }
    h2 {
      color: #766EE4;
      text-align: center;
      font-size: 24px;
      margin-bottom: 20px;
    }
    p {
      font-size: 16px;
      margin-bottom: 15px;
      color: #555;
    }
    .button-container {
      padding: 20px;
      text-align: center;
      margin: 20px 0;
      border-radius: 8px;
    }
    .button-container a {
      background-color: #766EE4;
      color: #FFFFFF;
      padding: 12px 25px;
text-decoration: none;
      font-weight: bold;
      border-radius: 5px;
      font-size: 18px;
      display: inline-block;
    }
    .button-container a:hover {
      background-color: #6058d3;
    }
.checklist-item {
margin: 10px 0;
display: flex;
align-items: center;
}
.checkmark {
      color: #766EE4;
font-weight: bold;
margin-right: 8px;
}
.boldness{
font-weight:bold;
margin-right:8px;
}
    .footer {
      font-size: 12px;
      color: #666;
      text-align: center;
      margin-top: 30px;
    }
    .footer a {
      color: #766EE4;
      text-decoration: none;
    }
    hr {
      margin: 30px 0;
      border: none;
      border-top: 1px solid #eee;
    }
    .cta-section {
      background-color: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
    }
    strong {
      color: #333;
}
</style>
</head>
<body>
  <div class="container">
    <h2>Welcome to Consiliārī!</h2>

    <p>Hi ${name},</p>

    <p>Welcome to Consiliari! You just made one of the smartest decisions for your career.</p>

    <p><strong>Here's what happens next:</strong></p>

    <div class="cta-section">
      <p><strong>In the next 5 minutes, you'll:</strong></p>
      
      <div class="checklist-item">
        <span class="boldness">1.</span>
        <span>Get your personalized Career Optimization Score</span>
      </div>
      
      <div class="checklist-item">
        <span class="boldness">2.</span>
        <span>See exactly where you stand compared to peers in your field</span>
      </div>
      
      <div class="checklist-item">
        <span class="boldness">3.</span>
        <span>Discover the #1 thing holding back your career growth</span>
      </div>
      
      <div class="checklist-item">
        <span class="boldness">4.</span>
        <span>Access to the ultimate AI Career Coach available</span>
      </div>
    </div>

    <p><strong>Your next step:</strong></p>

    <p>Upload your resume and get instant insights on how to make it work harder for you.</p>

    <div class="button-container">
      <a href="${process.env.CLIENT_URL}/onboarding">Upload Resume for Instant Analysis</a>
    </div>

    <p><strong>What makes Consiliari different?</strong></p>

    <p>This isn't generic career advice. Every insight is personalized to your industry, experience level, and career goals. Think of it as having a $300/hour career coach available 24/7.</p>

    <p>Questions? Just reply to this email.<br/>Ready to see what's possible for your career?</p>

    <div class="button-container">
      <a href="${process.env.CLIENT_URL}/onboarding">Get Started Now</a>
    </div>

    <p>To your success,<br/><strong>Eryck Dzotsi, Founder - Consiliari</strong><br/>P.S. Welcome to the club.</p>

    <hr>

    <p class="footer">
      © 2025 Consiliari. All Rights Reserved<br/>
      If you have any questions, feel free to <a href="mailto:careerchoaching@consiliari.ai">contact our support team</a>.
    </p>
  </div>
</body>
</html>
`;
};
