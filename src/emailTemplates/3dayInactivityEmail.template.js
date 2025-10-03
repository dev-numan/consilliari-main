export const threeDayInactivityEmailTemplate = (
  name,
  careerData = { currentRole: "your current role", targetRole: "your target role", isAtCareerPeak: false }
) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>We miss you! Your career goals are waiting...</title>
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
        .miss-you-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            text-align: center;
        }
        .miss-you-text {
            font-size: 18px;
            font-weight: 600;
            color: white;
        }
        .waiting-section {
            margin: 30px 0;
        }
        .waiting-section h3 {
            color: #333;
            font-size: 20px;
            margin-bottom: 20px;
            text-align: center;
        }
        .feature-item {
            margin-bottom: 18px;
            padding: 18px;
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
        .no-pressure {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
        }
        .no-pressure-text {
            color: #333;
            font-weight: 600;
            margin-bottom: 15px;
        }
        .cta-section {
            text-align: center;
            margin: 25px 0;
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
        .motivation-message {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
            border-left: 4px solid #766EE4;
        }
        .motivation-text {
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
            <p>It looks like you haven't logged into Consiliārī for a few days. Don't lose momentum — your career goals are still here, ready for you to take the next step.</p>
        </div>

        <div class="miss-you-highlight">
            <div class="miss-you-text">We miss you!</div>
        </div>

        <div class="waiting-section">
            <h3>Here's what's waiting when you return:</h3>
            
            <div class="feature-item">
                <div class="feature-title">Your Career Optimization Score and progress tracker</div>
                <div class="feature-description">See how much progress you've made and what's next</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Your Roadmap milestones toward ${careerData.isAtCareerPeak ? "excellence" : careerData.targetRole}</div>
                <div class="feature-description">Clear next steps to reach your career goals</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Instant access to the AI Career Coach</div>
                <div class="feature-description">Get answers to any career question, anytime</div>
            </div>
        </div>

        <div class="no-pressure">
            <div class="no-pressure-text">No pressure — just pick the easiest way back in:</div>
            <div class="cta-section">
                <a href="${process.env.CLIENT_URL}/login" class="cta-button" style="color: white !important;">Quick Login</a>
                <a href="${process.env.CLIENT_URL}/career-coach" class="cta-button secondary" style="color: white !important;">Ask the AI Coach One Question</a>
            </div>
        </div>

        <div class="motivation-message">
            <div class="motivation-text">Every step you take compounds into progress. Let's keep you moving forward.</div>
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
