export const salaryTabNotUsedEmailTemplate = (name, salaryData) => {
  console.log("salary data", salaryData);
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Salary Analytics: We work and we earn (check your market value)</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f9f9f9;
        }
        .container {
            background-color: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #766EE4;
            margin-bottom: 10px;
        }
        h1 {
            color: #333;
            font-size: 24px;
            margin-bottom: 20px;
            line-height: 1.3;
        }
        .greeting {
            font-size: 16px;
            margin-bottom: 25px;
            color: #333;
        }
        .intro-text {
            margin-bottom: 25px;
            font-size: 16px;
            color: #333;
        }
        .salary-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
        }
        .salary-amount {
            font-size: 24px;
            font-weight: bold;
            color: white;
            margin-bottom: 10px;
        }
        .features-section {
            margin: 30px 0;
        }
        .features-section h3 {
            color: #333;
            font-size: 20px;
            margin-bottom: 20px;
            text-align: center;
        }
        .feature-item {
            margin-bottom: 20px;
            padding: 20px;
            background-color: #f9f9f9;
            border-radius: 10px;
            border-left: 4px solid #766EE4;
        }
        .feature-title {
            font-weight: 600;
            color: #333;
            margin-bottom: 8px;
            font-size: 16px;
        }
        .feature-description {
            color: #666;
            font-size: 14px;
        }
        .cta-section {
            text-align: center;
            margin: 35px 0;
            background-color: #f9f9f9;
            padding: 25px;
            border-radius: 10px;
        }
        .cta-button {
            display: inline-block;
            background-color: #766EE4;
            color: white !important;
            padding: 14px 28px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            margin: 8px;
            transition: background-color 0.3s;
            font-size: 16px;
        }
        .cta-button:hover {
            background-color: #6058d3;
        }
        .cta-button.secondary {
            background-color: #766EE4;
            color: white !important;
        }
        .cta-button.secondary:hover {
            background-color: #6058d3;
        }
        .value-proposition {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
          
        }
        .value-text {
            font-size: 18px;
            font-weight: 600;
            color: #333;
        }
        .signature {
            margin-top: 30px;
            padding-top: 20px;
            text-align: left;
            color: #333;
        }
        .signature-name {
            font-weight: 600;
            color: #333;
        }
        .signature-title {
            color: #666;
            font-size: 14px;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 12px;
        }
        
        .footer a {
            color: #766EE4;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="container">
      
        
        <div class="greeting">
            Hi ${name || "there"},
        </div>
        
        <div class="intro-text">
            <p>You last explored the Salary tab — and that's where the numbers tell the real story. Based on your role and experience, our data shows:</p>
        </div>

        <div class="salary-highlight">
            ${
              salaryData.isUnderpaid
                ? `<div class="salary-amount">You could be underpaid by $${salaryData.underpaidAmount}</div>
                   <div style="color: white;">compared to the market.</div>`
                : `<div class="salary-amount" style="color: white;">You're earning $${salaryData.overpaidAmount} above market rate!</div>
                   <div style="color: white;">Great job on your compensation!</div>`
            }
        </div>

        <div class="features-section">
            <h3>Here's what you'll unlock:</h3>
            
            <div class="feature-item">
                <div class="feature-title">Market Data Preview</div>
                <div class="feature-description">Real-time salary benchmarks</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Compensation Breakdown</div>
                <div class="feature-description">See how your base, bonus, and equity compare to peers</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Negotiation Tools</div>
                <div class="feature-description">AI-generated scripts and strategies tailored to your profile</div>
            </div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/salary-analytics" class="cta-button" style="color: white !important;">Check My Market Value</a>
            <a href="${process.env.CLIENT_URL}/salary-negotiation" class="cta-button secondary" style="color: white !important;">Access Negotiation Tools</a>
        </div>

        <div class="value-proposition">
            <div class="value-text">${
              salaryData.isUnderpaid
                ? "Your skills have value. Let's make sure you're paid for them."
                : "You're doing great! Keep leveraging your market position."
            }</div>
        </div>
        
        <div class="signature">
            <div>With you every step,</div>
            <div class="signature-name">Eryck Dzotsi</div>
            <div class="signature-title">Founder, Consiliārī.ai</div>
        </div>
        
        <div class="footer">
            <p>© 2025 Consiliari. All Rights Reserved<br/>
            If you have any questions, feel free to <a href="mailto:careerchoaching@consiliari.ai">contact our support team</a>.</p>
        </div>
    </div>
</body>
</html>
  `;
};
