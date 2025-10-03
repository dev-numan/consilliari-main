export const sevenDayInactivityEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your career insights are getting stale</title>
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
        .urgency-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
        }
        .urgency-text {
            font-size: 16px;
            font-weight: 600;
            color: white;
            margin-bottom: 10px;
        }
        .missing-section {
            margin: 30px 0;
        }
        .missing-section h3 {
            color: #333;
            font-size: 18px;
            margin-bottom: 20px;
            text-align: left;
        }
        .missing-item {
            margin-bottom: 15px;
            padding: 15px;
            background-color: #f9f9f9;
            border-radius: 8px;
            border-left: 4px solid #766EE4;
            display: flex;
            align-items: center;
        }
        .missing-item-icon {
            font-size: 18px;
            margin-right: 12px;
        }
        .missing-item-text {
            font-weight: 500;
            color: #333;
            font-size: 15px;
        }
        .stale-data-warning {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
        }
        .stale-data-text {
            color: #333;
            font-weight: 600;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .quick-wins-section {
            background-color: #f9f9f9;
            padding: 25px;
            border-radius: 10px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
        }
        .quick-wins-title {
            color: #333;
            font-weight: 600;
            margin-bottom: 15px;
            font-size: 18px;
        }
        .quick-wins-subtitle {
            color: #666;
            margin-bottom: 20px;
            font-size: 16px;
        }
        .cta-section {
            text-align: center;
            margin: 30px 0;
        }
        .cta-button {
            display: inline-block;
            background-color: #766EE4;
            color: white !important;
            padding: 16px 32px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            margin: 10px;
            transition: background-color 0.3s;
            font-size: 18px;
        }
        .cta-button:hover {
            background-color: #6058d3;
        }
        .analogy-section {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
        }
        .analogy-text {
            color: #333;
            font-size: 16px;
            font-style: italic;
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
            <p>It's been a week since your last login — and your career dashboard only works if you use it.</p>
        </div>

        <div class="missing-section">
            <h3>Right now, you're missing out on:</h3>
            
            <div class="missing-item">
                <div class="missing-item-icon"></div>
                <div class="missing-item-text">Fresh insights into your Career Optimization Score</div>
            </div>
            
            <div class="missing-item">
                <div class="missing-item-icon"></div>
                <div class="missing-item-text">New recommendations from your AI Career Coach</div>
            </div>
        </div>

        <div class="stale-data-warning">
            <div class="stale-data-text">Every day you wait, your data gets a little less current — and your opportunities can slip past.</div>
        </div>

        <div class="quick-wins-section">
            <div class="quick-wins-title">The good news? It only takes a minute to log back in and get quick wins:</div>
            <div class="cta-section">
                <a href="${process.env.CLIENT_URL}" class="cta-button" style="color: white !important;">Check My Dashboard</a>
            </div>
        </div>

        <div class="analogy-section">
            <div class="analogy-text">Stay on top of your career like you would your finances. The dashboard is your command center — don't let it go stale.</div>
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
