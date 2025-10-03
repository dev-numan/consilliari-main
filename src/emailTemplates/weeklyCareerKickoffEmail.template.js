export const weeklyCareerKickoffEmailTemplate = (
  name,
  careerData = { currentRole: "your current role", targetRole: "your target role", isAtCareerPeak: false }
) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your career focus for this week</title>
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
        
        .priorities-section {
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
        
        .priority-item {
            margin-bottom: 16px;
            padding: 12px 0;
            border-bottom: 1px solid rgba(255,255,255,0.2);
        }
        
        .priority-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
        }
        
        .priority-text {
            color: white;
            font-size: 15px;
            display: flex;
            align-items: flex-start;
        }
        
        .priority-bullet {
            color: white;
            font-weight: 600;
            margin-right: 8px;
            margin-top: 2px;
        }
        
        .motivation-section {
            background-color: #f9f9f9;
            border-radius: 8px;
            padding: 24px;
            margin: 20px 0;
            border-left: 4px solid #766EE4;
        }
        
        .motivation-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-bottom: 12px;
        }
        
        .motivation-text {
            color: #666;
            font-size: 16px;
            line-height: 1.6;
            font-style: italic;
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
        
        .target-role-highlight {
            color: white;
            font-weight: 600;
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
            Mondays set the tone — let's make this week a career-building one.
        </div>

        <div class="priorities-section">
            <div class="section-title">Your Weekly Priorities:</div>
            
            <div class="priority-item">
                <div class="priority-text">
                    <span class="priority-bullet">•</span>
                    <span>Review your roadmap milestones</span>
                </div>
            </div>
            
            <div class="priority-item">
                <div class="priority-text">
                    <span class="priority-bullet">•</span>
                    <span>Revisit your Career Optimization Score to see where to improve</span>
                </div>
            </div>
            
            <div class="priority-item">
                <div class="priority-text">
                    <span class="priority-bullet">•</span>
                    <span>Pick one focus area (skill, project, or relationship) that moves you closer to <span class="target-role-highlight">${
                      careerData.isAtCareerPeak ? "excellence in your leadership role" : careerData.targetRole
                    }</span></span>
                </div>
            </div>
        </div>

        <div class="motivation-section">
            <div class="motivation-title">Motivation for the week:</div>
            <div class="motivation-text">
                ${
                  careerData.isAtCareerPeak
                    ? "Leadership isn't about having all the answers — it's about asking the right questions and empowering others to find solutions. One intentional leadership action this week can inspire your entire team."
                    : "Success isn't built on big leaps alone — it's the small, consistent moves that compound into breakthroughs. One intentional action this week can shift your trajectory."
                }
            </div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/career-goals" class="cta-button" style="color: white !important;">Check My Weekly Goals</a>
            <a href="${process.env.CLIENT_URL}/career-coach" class="cta-button secondary" style="color: white !important;">Ask the AI Coach for Guidance</a>
        </div>

        <div class="closing-message">
            Let's make this week count.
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
