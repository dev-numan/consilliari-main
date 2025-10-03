export const weeklyCareerReflectionEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>This week in your career: reflection + planning</title>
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
        }
        
        .reflection-section {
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
        
        .reflection-item {
            margin-bottom: 16px;
        }
        
        .reflection-question {
            font-weight: 500;
            color: white;
            margin-bottom: 8px;
        }
        
        .reflection-space {
            color: rgba(255,255,255,0.8);
            font-style: italic;
            font-size: 14px;
            margin-left: 10px;
        }
        
        .planning-section {
            background-color: #f9f9f9;
            border-radius: 8px;
            padding: 24px;
            margin: 20px 0;
            border-left: 4px solid #766EE4;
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
            <p>Sunday nights are the perfect moment to pause, reflect, and set yourself up for the week ahead. Consiliārī is here to guide you.</p>
        </div>

        <div class="reflection-section">
            <div class="section-title">Reflect on the past week:</div>
            
            <div class="reflection-item">
                <div class="reflection-question">1. What's one accomplishment you're proud of?</div>
                <div class="reflection-space">Think about a moment where you made progress...</div>
            </div>
            
            <div class="reflection-item">
                <div class="reflection-question">2. What challenge slowed you down?</div>
                <div class="reflection-space">Consider what you can learn from this...</div>
            </div>
            
            <div class="reflection-item">
                <div class="reflection-question">3. Did you take a step toward your long-term goal?</div>
                <div class="reflection-space">Even small steps count...</div>
            </div>
        </div>

        <div class="planning-section">
            <div class="section-title" style="color: #333;">Plan for the week ahead:</div>
            
            <div class="reflection-item">
                <div class="reflection-question" style="color: #333;">1. Choose 1 skill to strengthen</div>
                <div class="reflection-space" style="color: #666;">What will make you better at your role?</div>
            </div>
            
            <div class="reflection-item">
                <div class="reflection-question" style="color: #333;">2. Set 1 milestone to complete</div>
                <div class="reflection-space" style="color: #666;">What specific outcome will you achieve?</div>
            </div>
            
            <div class="reflection-item">
                <div class="reflection-question" style="color: #333;">3. Identify 1 opportunity to move closer to the next step of your career</div>
                <div class="reflection-space" style="color: #666;">How will you advance your career this week?</div>
            </div>
        </div>

        <div class="intro-text">
            <p>Your dashboard makes it easy to capture these reflections and track your progress.</p>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/career-coach" class="cta-button" style="color: white !important;">Talk to your coach about your reflection</a>
            <a href="${process.env.CLIENT_URL}/career-goals" class="cta-button secondary" style="color: white !important;">Set My Weekly Goals</a>
        </div>

        <div class="closing-message">
            Every week compounds into momentum. Let's make this one count.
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
