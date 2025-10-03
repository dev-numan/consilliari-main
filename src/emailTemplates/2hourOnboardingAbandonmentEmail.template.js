export const generate2HourOnboardingAbandonmentTemplate = (name) => {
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
      color: #333;
    }
    .button-container {
      padding: 20px;
      text-align: center;
      margin: 20px 0;
      border-radius: 8px;
    }
    .button-container a {
      background-color: #766EE4;
      color: #FFFFFF !important;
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
    .highlight-section {
      background-color: #f9f9f9;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      border-left: 4px solid #766EE4;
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
    strong {
      color: #333;
    }
    .value-proposition {
      background-color: #766EE4;
      color: #FFFFFF;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      text-align: center;
    }
    .value-proposition p {
      color: #FFFFFF;
      margin-bottom: 10px;
    }
    .value-proposition strong {
      color: #FFFFFF !important;
    }
    .help-cta {
      background-color: #f9f9f9;
      padding: 15px;
      border-radius: 8px;
      margin: 20px 0;
      text-align: center;
      border: 2px dashed #766EE4;
    }
  </style>
</head>
<body>
  <div class="container">

    <p>Hi ${name},</p>

    <p>I noticed you signed up for Consiliari a couple hours ago but haven't had a chance to get started yet.</p>

    <p>Totally get it – life gets busy, and sometimes new platforms can feel overwhelming.</p>

    <div class="highlight-section">
      <p><strong>Here's the thing: You don't need to complete everything to get value.</strong></p>
    </div>

    <p><strong>Continue where you left off:</strong> You're already going through the setup. Just a few more steps to unlock your full career insights.</p>

    <div class="button-container">
      <a href="${process.env.CLIENT_URL}/onboarding" style="color: white !important;">Continue</a>
    </div>

    <div class="value-proposition">
      <p><strong>Why this matters:</strong></p>
      <p>Every day you wait is a day your career could be optimizing. Even our Quick Start gives you insights that typically cost $200+ from career consultants.</p>
    </div>

    <div class="help-cta">
      <p><strong>Still not sure?</strong> Just reply with "HELP" and I'll personally walk you through it.</p>
    </div>

    <p>No pressure – just want to make sure you get the career insights you signed up for.</p>

    <div style="text-align: left; margin-top: 30px; padding-top: 20px;  color: #333;">
      <div>Best regards,</div>
      <div style="font-weight: 600; color: #333;">Eryck Dzotsi</div>
      <div style="font-size: 14px; color: #666;">Founder, Consiliārī.ai</div>
    </div>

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
