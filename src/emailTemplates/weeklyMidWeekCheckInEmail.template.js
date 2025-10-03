export const weeklyMidWeekCheckInEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wednesday check-in: How's your week going?</title>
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
            border-radius: 12px;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }
        
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .logo {
            font-size: 24px;
            font-weight: 700;
            color: #766EE4;
            margin-bottom: 10px;
        }
        
        h1 {
            color: #333;
            font-size: 28px;
            font-weight: 700;
            line-height: 1.3;
            margin: 0 0 20px 0;
            text-align: center;
        }
        
        .greeting {
            font-size: 16px;
            margin-bottom: 20px;
            color: #333;
        }
        
        .intro-text {
            font-size: 16px;
            margin-bottom: 30px;
            color: #333;
            text-align: center;
            font-weight: 500;
        }
        
        .checkin-section {
            background-color: #766EE4;
            border-radius: 8px;
            padding: 24px;
            margin: 20px 0;
            border-left: 4px solid #766EE4;
        }
        
        .section-title {
            font-size: 18px;
            font-weight: 600;
            color: white;
            margin-bottom: 16px;
        }
        
        .checkin-item {
            margin-bottom: 16px;
            padding: 12px 0;
            border-bottom: 1px solid rgba(255,255,255,0.2);
        }
        
        .checkin-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
        }
        
        .checkin-question {
            color: white;
            font-size: 15px;
            font-weight: 500;
            margin-bottom: 8px;
        }
        
        .checkin-space {
            color: rgba(255,255,255,0.8);
            font-style: italic;
            font-size: 14px;
            margin-left: 10px;
        }
        
        .motivation-section {
            background-color: #f9f9f9;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: center;
        }
        
        .motivation-text {
            color: #666;
            font-size: 16px;
            font-weight: 500;
        }
        
        .cta-section {
            text-align: center;
            margin: 30px 0;
        }
        
        .cta-button {
            display: inline-block;
            background-color: #766EE4;
            color: white !important;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 6px;
            font-weight: 600;
            margin: 8px;
            transition: background-color 0.2s;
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
            font-size: 16px;
            font-weight: 500;
            text-align: center;
            margin: 30px 0;
            color: #333;
        }
        
        .signature {
            text-align: left;
            margin-top: 30px;
            padding-top: 20px;
            color: #333;
        }
        
        .signature-name {
            font-weight: 600;
            color: #333;
        }
        
        .signature-title {
            font-size: 14px;
            color: #666;
        }
        
        .mid-week-badge {
            display: inline-block;
            background-color: #766EE4;
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 15px;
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
            It's mid-week — the perfect moment to pause and check your career momentum.
        </div>

        <div class="checkin-section">
            <div class="section-title">Quick check-in:</div>
            
            <div class="checkin-item">
                <div class="checkin-question">1. Have you made progress on your weekly goal?</div>
                <div class="checkin-space">Reflect on what you've accomplished so far...</div>
            </div>
            
            <div class="checkin-item">
                <div class="checkin-question">2. Is anything blocking you from moving forward?</div>
                <div class="checkin-space">Identify any obstacles or challenges...</div>
            </div>
            
            <div class="checkin-item">
                <div class="checkin-question">3. Do you need to adjust your focus to finish the week strong?</div>
                <div class="checkin-space">Consider what changes might help...</div>
            </div>
        </div>

        <div class="motivation-section">
            <div class="motivation-text">
                Sometimes a small mid-week shift makes all the difference.
            </div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/career-goals" class="cta-button" style="color: white !important;">Update My Progress</a>
            <a href="${process.env.CLIENT_URL}/career-coach" class="cta-button secondary" style="color: white !important;">Get Coaching Support</a>
        </div>

        <div class="closing-message">
            Remember: consistency compounds. Even one intentional step today can reset the rest of your week.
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
