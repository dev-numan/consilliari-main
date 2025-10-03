export const careerGoalsTabNotUsedEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The #1 thing successful professionals do differently</title>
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
        .research-highlight {
            background-color: #f9f9f9;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
        }
        .benefits-list {
            margin: 20px 0;
        }
        .benefit-item {
            margin-bottom: 12px;
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }
        .benefit-icon {
            color: #333;
            font-weight: bold;
            margin-top: 2px;
            margin-right:8px;
        }
        .key-insight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            font-weight: 600;
            text-align: center;
            color: white;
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
        .closing-message {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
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
            <p>You recently visited the Career Goals tab — a smart move. Research shows that professionals who set and track career goals are far more likely to:</p>
        </div>

        <div class="research-highlight">
            <div class="benefits-list">
                <div class="benefit-item">
                    <span class="benefit-icon">1. </span>
                    <span><strong>Earn promotions faster</strong></span>
                </div>
                
                <div class="benefit-item">
                    <span class="benefit-icon">2. </span>
                    <span><strong>Increase their lifetime earnings</strong></span>
                </div>
                
                <div class="benefit-item">
                    <span class="benefit-icon">3. </span>
                    <span><strong>Stay engaged and motivated at work</strong></span>
                </div>
            </div>
        </div>

        <div class="key-insight">
            In fact, setting clear goals is the single most consistent habit of top performers.
        </div>

        <div class="features-section">
            <h3>With Consiliārī, you can:</h3>
            
            <div class="feature-item">
                <div class="feature-title">Set your first career goal in minutes</div>
                <div class="feature-description">Quick, guided setup to get you started on the right track</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Use goal templates built from proven success paths</div>
                <div class="feature-description">Based on real career progressions and industry best practices</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Track progress and watch your Career Optimization Score rise</div>
                <div class="feature-description">See measurable improvement as you move forward with your goals</div>
            </div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/career-goals" class="cta-button" style="color: white !important;">Set My First Goal</a>
    </div>

        <div class="closing-message">
            Every big career leap starts with one small, clear goal. Let's set yours today.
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
