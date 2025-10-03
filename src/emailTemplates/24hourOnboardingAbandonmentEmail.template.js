export const generate24HourOnboardingAbandonmentTemplate = (name) => {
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
    .progress-section {
      background-color: #f9f9f9;
      padding: 25px;
      border-radius: 8px;
      margin: 25px 0;
      border-left: 4px solid #766EE4;
    }
    .progress-item {
      margin: 12px 0;
      display: flex;
      align-items: center;
      font-size: 16px;
    }
    .progress-completed {
      color: #766EE4;
      font-weight: bold;
      margin-right: 10px;
      font-size: 18px;
    }
    .progress-pending {
      color: #ccc;
      font-weight: bold;
      margin-right: 10px;
      font-size: 18px;
    }
    .progress-text-completed {
      color: #333;
      text-decoration: line-through;
      opacity: 0.7;
    }
    .progress-text-pending {
      color: #333;
      font-weight: 600;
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
    .highlight-text {
      background-color: #766EE4;
      color: #FFFFFF;
      padding: 15px;
      border-radius: 8px;
      margin: 20px 0;
      text-align: center;
    }
    .highlight-text p {
      color: #FFFFFF;
      margin-bottom: 5px;
    }
    .celebration-emoji {
      font-size: 20px;
    }
    .cta-arrow {
      font-size: 20px;
      margin-left: 5px;
    }
      .boldness{
        color: #FFFFFF;
      }
  </style>
</head>
<body>
  <div class="container">
   

    <p>Hi ${name},</p>

    <p>You are partway through your Consiliārī setup — great start!</p>

    <p><strong>You're closer than you think.</strong> Just one more step and your personalized career insights will be ready.</p>


    <div class="highlight-text">
      <p><strong class="boldness">It takes less than 90 seconds to finish.</strong></p>
    </div>

    <div class="button-container">
      <a href="${process.env.CLIENT_URL}/onboarding" style="color: white !important;">Resume at your exact step </a>
    </div>

    <p>Don't lose the momentum. The sooner you complete onboarding, the sooner you'll see your <strong>Career Asset Report</strong> and <strong>Readiness Score</strong> — your first look at where you stand today and what steps to take next.</p>

    <div style="text-align: left; margin-top: 30px; padding-top: 20px;color: #333;">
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
