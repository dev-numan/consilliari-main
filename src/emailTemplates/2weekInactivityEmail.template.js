export const twoWeekInactivityEmailTemplate = (
  name,
  careerData = { currentRole: "your current role", targetRole: "your target role", isAtCareerPeak: false }
) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>You're only using 20% of Consiliārī's power (unlock the rest)</title>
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
        .power-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            text-align: center;
        }
        .power-text {
            font-size: 18px;
            font-weight: 600;
            color: white;
        }
        .features-section {
            margin: 30px 0;
        }
        .features-section h3 {
            color: #333;
            font-size: 18px;
            margin-bottom: 20px;
            text-align: left;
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
            display: flex;
            align-items: center;
        }
        .feature-icon {
            margin-right: 10px;
            font-size: 18px;
        }
        .feature-description {
            color: #666;
            font-size: 14px;
            margin-left: 28px;
        }
        .benefits-section {
            background-color: #f9f9f9;
            padding: 25px;
            border-radius: 10px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
        }
        .benefits-title {
            color: #333;
            font-weight: 600;
            margin-bottom: 15px;
            font-size: 18px;
        }
        .benefit-item {
            margin-bottom: 12px;
            color: #333;
            font-size: 15px;
            display: flex;
            align-items: center;
        }
        .benefit-icon {
            color: #333;
            margin-right: 10px;
            font-weight: bold;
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
        .encouragement-section {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
            border-left: 4px solid #766EE4;
        }
        .encouragement-text {
            color: #333;
            font-size: 16px;
            font-weight: 500;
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
            <p>Most users only scratch the surface at first — but Consiliārī was built to be your career command center, not just a single tool.</p>
        </div>

        <div class="features-section">
            <h3>Here's what you might be missing:</h3>
            
            <div class="feature-item">
                <div class="feature-title">
                    <div class="feature-icon"></div>
                    <div>Salary Intelligence</div>
                </div>
                <div class="feature-description">See if you're underpaid and prepare negotiation scripts</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">
                    <div class="feature-icon"></div>
                    <div>Career Roadmap</div>
                </div>
                <div class="feature-description">Your step-by-step path to ${careerData.isAtCareerPeak ? "leadership excellence" : careerData.targetRole}</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">
                    <div class="feature-icon"></div>
                    <div>AI Coach</div>
                </div>
                <div class="feature-description">On-demand answers for interviews, promotions, and pivots</div>
            </div>
        </div>

        <div class="benefits-section">
            <div class="benefits-title">Unlocking these features means:</div>
            
            <div class="benefit-item">
                <div class="benefit-icon">1.</div>
                <div>Clearer visibility on your market value</div>
            </div>
            
            <div class="benefit-item">
                <div class="benefit-icon">2.</div>
                <div>A roadmap that keeps you on track</div>
            </div>
            
            <div class="benefit-item">
                <div class="benefit-icon">3.</div>
                <div>Practical tools to accelerate your next move</div>
            </div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}" class="cta-button" style="color: white !important;">Explore All Features</a>
            <a href="${process.env.CLIENT_URL}" class="cta-button secondary" style="color: white !important;">Take My Feature Tour</a>
        </div>

        <div class="encouragement-section">
            <div class="encouragement-text">You've already started — now let's make sure you're using the full power of Consiliārī to move your career forward.</div>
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
