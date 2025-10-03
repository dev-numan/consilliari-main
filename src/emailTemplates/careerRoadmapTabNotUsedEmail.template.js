export const careerRoadmapTabNotUsedEmailTemplate = (
  name,
  careerData = { currentRole: "your current role", targetRole: "your target role", isAtCareerPeak: false }
) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${
      careerData.isAtCareerPeak
        ? `You've reached the top! Now excel as ${careerData.currentRole}`
        : `Your personalized path to ${careerData.targetRole} (step-by-step plan inside)`
    }</title>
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
        .roadmap-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
        }
        .roadmap-text {
            font-weight: 600;
            color: white;
            margin-bottom: 15px;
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
        .testimonial {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 10px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
            font-style: italic;
        }
        .testimonial-text {
            color: #333;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .testimonial-author {
            color: #666;
            font-size: 14px;
            font-weight: 600;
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
            border-left: 4px solid #766EE4;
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
            <p>${
              careerData.isAtCareerPeak
                ? "You recently opened your Career Roadmap — congratulations, you've reached the pinnacle of your career path!"
                : "You recently opened your Career Roadmap — this is where your next big move takes shape."
            }</p>
        </div>

        <div class="roadmap-highlight">
            <div class="roadmap-text">${
              careerData.isAtCareerPeak
                ? `You've achieved the top position as ${careerData.currentRole}. Now it's about mastering excellence, mentoring others, and leaving a lasting impact.`
                : `Your roadmap isn't generic. It's built from your profile, resume, and goals to show a step-by-step plan from ${careerData.currentRole} to ${careerData.targetRole}.`
            }</div>
        </div>

        <div class="features-section">
            <h3>${careerData.isAtCareerPeak ? "What you'll focus on:" : "What you'll see inside:"}</h3>
            
            ${
              careerData.isAtCareerPeak
                ? `
            <div class="feature-item">
                <div class="feature-title">Leadership Excellence</div>
                <div class="feature-description">Advanced strategies to master your role and inspire your team</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Mentoring & Knowledge Transfer</div>
                <div class="feature-description">Build the next generation of leaders in your field</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Industry Impact</div>
                <div class="feature-description">Thought leadership and strategic initiatives</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Legacy Building</div>
                <div class="feature-description">Create lasting value and influence in your domain</div>
            </div>
            `
                : `
            <div class="feature-item">
                <div class="feature-title">Clear milestones</div>
                <div class="feature-description">Skills to build, certifications to earn, experiences to target</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">A Next Role Readiness Score</div>
                <div class="feature-description">So you know exactly how close you are</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Suggested timelines</div>
                <div class="feature-description">To keep momentum steady</div>
            </div>
            
            <div class="feature-item">
                <div class="feature-title">Progress tracking</div>
                <div class="feature-description">So you can celebrate wins along the way</div>
            </div>
            `
            }
        </div>

        <div class="testimonial">
            <div class="testimonial-text">${
              careerData.isAtCareerPeak
                ? `"As a ${careerData.currentRole}, Consiliārī helped me focus on what really matters now — leading with impact and building my legacy."`
                : `"I finally saw a clear path from ${careerData.currentRole} to ${careerData.targetRole} — Consiliārī made it feel doable."`
            }</div>
            <div class="testimonial-author">— A User</div>
        </div>

        <div class="cta-section">
            <a href="${process.env.CLIENT_URL}/career-roadmap" class="cta-button" style="color: white !important;"> ${
    careerData.isAtCareerPeak ? "View My Excellence Plan" : "View My Roadmap"
  }</a>
            <a href="${process.env.CLIENT_URL}/career-roadmap" class="cta-button secondary" style="color: white !important;">${
    careerData.isAtCareerPeak ? "Start Leadership Goals" : "Start My First Milestone"
  }</a>
        </div>

        <div class="closing-message">
            ${
              careerData.isAtCareerPeak
                ? "True leadership isn't about climbing higher — it's about lifting others up and leaving a lasting legacy."
                : "Big promotions don't happen by chance. They happen by following a plan. Your roadmap is that plan."
            }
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
