export const generate72HourOnboardingAbandonmentTemplate = (name) => {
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
    .primary-button {
      background-color: #766EE4;
      color: #FFFFFF !important;
      padding: 15px 30px;
      text-decoration: none;
      font-weight: bold;
      border-radius: 5px;
      font-size: 20px;
      display: inline-block;
      margin-bottom: 15px;
    }
    .primary-button:hover {
      background-color: #6058d3;
    }
      .secondary-button,
.secondary-button:link,
.secondary-button:visited {
  color: #766EE4;
  text-decoration: none; 
}
    .secondary-button {
      background-color: transparent;
      color: #766EE4;
      padding: 12px 25px;
      text-decoration: none;
      font-weight: 600;
      border: 2px solid #766EE4;
      border-radius: 5px;
      font-size: 16px;
      display: inline-block;
    }
    .secondary-button:hover {
      background-color: #766EE4;
      color: #FFFFFF;
    }
    .quick-start-section {
      background-color: #f9f9f9;
      padding: 25px;
      border-radius: 8px;
      margin: 25px 0;
      border-left: 4px solid #766EE4;
    }
    .value-highlight {
      background-color: #766EE4;
      color: #FFFFFF;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      text-align: center;
    }
    .value-highlight p {
      color: #FFFFFF;
      margin-bottom: 5px;
      font-weight: 600;
    }
    .three-moves-highlight {
      background-color: #f9f9f9;
      border: 2px solid #766EE4;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      text-align: center;
    }
    .three-moves-highlight h3 {
      color: #766EE4;
      margin-top: 0;
      font-size: 20px;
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
    .momentum-text {
      font-size: 18px;
      font-weight: 600;
      text-align: center;
      color: #766EE4;
      margin: 25px 0;
      padding: 15px;
      background-color: #f9f9f9;
      border-radius: 8px;
    }
    .button-separator {
      margin: 15px 0;
      text-align: center;
      color: #999;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="container">

    <p>Hi ${name},</p>

    <p>Life gets busy — we get it. Instead of waiting until you finish setup, we've unlocked a <strong>Quick Start path</strong> that gives you immediate value.</p>

    <div class="three-moves-highlight">
      <h3>Your "3 Moves" Report</h3>
      <p>Get the top 3 career actions you should take right now — no lengthy setup required. Based on thousands of successful career transitions.</p>
    </div>

    <div class="button-container">
      <a href="${process.env.CLIENT_URL}/onboarding" class="primary-button" style="color: white !important;">Get Your 3 Moves Now (No Setup)</a>
      
      <div class="button-separator">or</div>
      
      <a href="${process.env.CLIENT_URL}/onboarding" style="color: #766EE4; text-decoration: none; border: 2px solid #766EE4; padding: 12px 25px; font-weight: 600; border-radius: 5px; font-size: 16px; display: inline-block; background-color: transparent;">Resume Full Onboarding</a>
    </div>

    <div class="momentum-text">
      <p>Don't lose momentum. Three minutes today could change the next three years.</p>
    </div>

    <div class="quick-start-section">
      <p><strong>Want the full experience?</strong></p>
      <p>Resume onboarding to unlock your complete <strong>Career Asset Report</strong> and <strong>Readiness Score</strong> with personalized insights tailored to your specific situation.</p>
    </div>

    <div style="text-align: left; margin-top: 30px; padding-top: 20px; color: #333;">
      <div>With you every step,</div>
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
