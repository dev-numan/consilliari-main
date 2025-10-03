export const threeWeekInactivityEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Professionals with goals are 42% more likely to succeed</title>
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
        .statistic-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            text-align: center;
        }
        .statistic-text {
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
        .testimonial-section {
            background-color: #f9f9f9;
            padding: 25px;
            border-radius: 10px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
            position: relative;
        }
        .testimonial-icon {
            font-size: 24px;
            color: #766EE4;
            margin-bottom: 10px;
        }
        .testimonial-text {
            color: #333;
            font-size: 16px;
            font-style: italic;
            margin-bottom: 15px;
            line-height: 1.5;
        }
        .testimonial-attribution {
            color: #666;
            font-size: 14px;
            font-weight: 600;
        }
        .urgency-section {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
            border-left: 4px solid #766EE4;
        }
        .urgency-text {
            color: #333;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 10px;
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
        .closing-message {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            text-align: center;
            border-left: 4px solid #766EE4;
        }
        .closing-text {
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
            <p>Did you know? Professionals who set clear career goals are 42% more likely to achieve promotions, salary growth, and long-term career satisfaction.</p>
        </div>

        <div class="statistic-highlight">
            <div class="statistic-text">Goal setters earn 42% more and get promoted faster than those who wing it.</div>
        </div>

        <div class="features-section">
            <h3>That's why Consiliārī makes goal setting simple and powerful:</h3>
            
            <div class="feature-item">
                <div class="feature-title">
                    <div class="feature-icon"></div>
                    <div>Pre-built goal templates based on proven career paths</div>
                </div>
                <div class="feature-description">Skip the guesswork with templates from successful professionals</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">
                    <div class="feature-icon"></div>
                    <div>Progress tracking that shows how each milestone raises your Career Optimization Score</div>
                </div>
                <div class="feature-description">See your career momentum build with every completed goal</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">
                    <div class="feature-icon"></div>
                    <div>Peer success stories from professionals who landed promotions and raises</div>
                </div>
                <div class="feature-description">Learn from others who achieved their career breakthroughs</div>
            </div>
        </div>

        <div class="testimonial-section">
            <div class="testimonial-icon"></div>
            <div class="testimonial-text">"I set one goal in Consiliārī and within 6 months I hit a promotion I'd been chasing for 2 years."</div>
            <div class="testimonial-attribution">— Sarah M., Marketing Director</div>
        </div>

        <div class="urgency-section">
            <div class="urgency-text">Your next move is waiting.</div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/career-goals" class="cta-button" style="color: white !important;">Set My First Goal</a>
             </div>

        <div class="closing-message">
            <div class="closing-text">Don't leave your career to chance — set your goals, then watch Consiliārī guide you step by step.</div>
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
