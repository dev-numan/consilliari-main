export const platformTourEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to your career command center – here's your guided tour</title>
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
            margin-bottom: 30px;
            font-size: 16px;
            color: #333;
        }
        .tools-section {
            margin: 30px 0;
        }
        .tools-section h3 {
            color: #333;
            font-size: 20px;
            margin-bottom: 20px;
            padding-bottom: 5px;
        }
        .tool-item {
            margin-bottom: 15px;
            padding: 15px;
            background-color: #f9f9f9;
            border-radius: 8px;
            border-left: 4px solid #766EE4;
        }
        .tool-name {
            font-weight: 600;
            color: #333;
            margin-bottom: 5px;
        }
        .tool-description {
            color: #666;
            font-size: 14px;
        }
        .action-plan {
            background-color: #766EE4;
            padding: 25px;
            border-radius: 10px;
            margin: 30px 0;
        }
        .action-plan h3 {
            color: white;
            font-size: 20px;
            margin-bottom: 20px;
            margin-top: 0;
        }
        .action-item {
            margin-bottom: 12px;
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }
        .checkmark {
            color: white;
            font-weight: bold;
            margin-top: 2px;
        }
        .cta-section {
            text-align: center;
            margin: 30px 0;
        }
        .cta-button {
            display: inline-block;
            background-color: #766EE4;
            color: white !important;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            margin: 8px;
            transition: background-color 0.3s;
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
            font-style: italic;
            color: #333;
        }
        .signature {
            margin-top: 30px;
            padding-top: 20px;
            color: #333;
            text-align: left;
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
    </style>
</head>
<body>
    <div class="container">
      
        <div class="greeting">
            Hi ${name || "there"},
        </div>
        
        <div class="intro-text">
            <p>Congrats — you've completed setup and unlocked your career command center inside Consiliārī. This is where you'll track progress, get guidance, and make your next career moves with confidence.</p>
            <p><strong>Here's your guided tour of what's waiting for you:</strong></p>
        </div>

        <div class="tools-section">
            <h3>Your Career Tools</h3>
            
            <div class="tool-item">
                <div class="tool-name">Resume Analyzer</div>
                <div class="tool-description">ATS score + instant recommendations – job-tailored builder in one click</div>
            </div>
            
            <div class="tool-item">
                <div class="tool-name">Career Optimization Score</div>
                <div class="tool-description">Your strengths & gaps mapped clearly so you know where you are</div>
            </div>
            
            <div class="tool-item">
                <div class="tool-name">Step-by-Step Roadmap</div>
                <div class="tool-description">Promotions, pivots, and growth moves</div>
            </div>
            
            <div class="tool-item">
                <div class="tool-name">Salary Benchmarks</div>
                <div class="tool-description">Real-time market data for your role</div>
            </div>
            
            <div class="tool-item">
                <div class="tool-name">Salary Negotiation Coach</div>
                <div class="tool-description">Practice scripts to land better offers</div>
            </div>
            
            <div class="tool-item">
                <div class="tool-name">AI Career Coach Chat</div>
                <div class="tool-description">On-demand answers, 24/7. You can talk to your coach about any career topic and Consiliari will work with you to understand where you are and what you need to do to move forward</div>
            </div>
        </div>

        <div class="action-plan">
            <h3>Your First Week Action Plan</h3>
            
            <div class="action-item">
                <span class="checkmark"></span>
                <span style="color: white;">Review your Resume Analysis results</span>
            </div>
            
            <div class="action-item">
                <span class="checkmark"></span>
                <span style="color: white;">Explore your Career Optimization Score details</span>
            </div>
            
            <div class="action-item">
                <span class="checkmark"></span>
                <span style="color: white;">Ask the AI Coach one career question that you are struggling</span>
            </div>
            
            <div class="action-item">
                <span class="checkmark"></span>
                <span style="color: white;">Pick one goal in your Roadmap or add one of your own</span>
            </div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}" class="cta-button" style="color: white !important;">Explore My Dashboard</a>
            <a href="${process.env.CLIENT_URL}/career-coach" class="cta-button secondary" style="color: white !important;">Start My First Coaching Session</a>
        </div>

        <div class="closing-message">
            <p><strong>This is your space to take control of your career — think of it as the cockpit and the copilot of your career.</strong></p>
        </div>
        
        <div class="signature">
            <div>With you every step,</div>
            <div class="signature-name">Eryck Dzotsi</div>
            <div class="signature-title">Founder, Consiliārī.ai</div>
        </div>
        
        <div class="footer">
            <p>© 2025 Consiliari. All Rights Reserved<br/>
            If you have any questions, feel free to <a href="mailto:careerchoaching@consiliari.ai" style="color: #766EE4; text-decoration: none;">contact our support team</a>.</p>
        </div>
    </div>
</body>
</html>
  `;
};
