export const generate48HourOnboardingAbandonmentTemplate = (name) => {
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
    .testimonial-section {
      background-color: #f9f9f9;
      padding: 25px;
      border-radius: 8px;
      margin: 25px 0;
      border-left: 4px solid #766EE4;
    }
    .testimonial-item {
      margin: 20px 0;
      padding: 15px;
      background-color: #ffffff;
      border-radius: 8px;
      border-left: 3px solid #766EE4;
      position: relative;
    }
    .testimonial-emoji {
      font-size: 18px;
      margin-right: 8px;
      color: #766EE4;
    }
    .testimonial-text {
      font-style: italic;
      color: #666;
      margin-bottom: 0;
    }
    .social-proof-header {
      background-color: #766EE4;
      color: #FFFFFF;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      text-align: center;
    }
    .social-proof-header p {
      color: #FFFFFF;
      margin-bottom: 5px;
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
    .call-to-action-text {
      text-align: center;
      font-size: 18px;
      font-weight: 600;
      color: #766EE4;
      margin: 20px 0;
    }
    .cta-arrow {
      font-size: 20px;
      margin-left: 5px;
    }
    .reassurance-text {
      background-color: #f9f9f9;
      padding: 15px;
      border-radius: 8px;
      text-align: center;
      margin: 20px 0;
      border: 1px solid #e0e0e0;
    }
  </style>
</head>
<body>
  <div class="container">

    <p>Hi ${name},</p>

    <p>You're not alone — most Consiliārī users pause during onboarding. The difference? They come back, finish in under 3 minutes, and unlock their first <strong>Career Asset Report</strong> and <strong>Readiness Score</strong>.</p>

    <div class="social-proof-header">
      <p>Here's what others are saying:</p>
    </div>

    <div class="testimonial-section">
      <div class="testimonial-item">
        <p class="testimonial-text">
          <span class="testimonial-emoji">💬</span>
          "I thought it would take forever, but I was done in 2 minutes. The insights were worth it."
        </p>
      </div>
      
      <div class="testimonial-item">
        <p class="testimonial-text">
          <span class="testimonial-emoji">💬</span>
          "The Career Readiness Score showed me exactly what to work on next — super practical."
        </p>
      </div>
    </div>

    <div class="reassurance-text">
      <p><strong>Your future self will thank you for spending 3 minutes today.</strong></p>
    </div>

    <div class="button-container">
      <a href="${process.env.CLIENT_URL}/onboarding" style="color: white !important;">Finish in Under 3 Minutes</a>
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
