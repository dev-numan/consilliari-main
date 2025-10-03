export const improvedResumeCompletedEmailTemplate = (name, resumeUrl) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your enhanced resume is ready – download now</title>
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
        h2 {
            color: #766EE4;
            font-size: 20px;
            margin-bottom: 15px;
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
        .completion-highlight {
            background-color: #766EE4;
            border-left: 4px solid #766EE4;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
            text-align: center;
        }
        .completion-text {
            font-size: 18px;
            font-weight: 600;
            color: white;
            margin-bottom: 10px;
        }
        .completion-subtitle {
            color: white;
            font-size: 14px;
        }
        .improvements-section {
            margin: 30px 0;
        }
        .improvements-section h3 {
            color: #333;
            font-size: 18px;
            margin-bottom: 20px;
            text-align: left;
        }
        .improvement-item {
            margin-bottom: 15px;
            padding: 15px;
            background-color: #f9f9f9;
            border-radius: 8px;
            border-left: 4px solid #766EE4;
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }
        .improvement-icon {
            color: #766EE4;
            font-weight: bold;
            margin-top: 2px;
        }
        .improvement-text {
            font-weight: 500;
            color: #333;
            font-size: 15px;
        }
        .download-section {
            background-color: #f9f9f9;
            padding: 25px;
            border-radius: 10px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
            text-align: center;
        }
        .download-title {
            color: #333;
            font-weight: 600;
            margin-bottom: 15px;
            font-size: 18px;
        }
        .download-subtitle {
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
        .next-steps {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
        }
        .next-steps-title {
            color: #333;
            font-weight: 600;
            margin-bottom: 15px;
            font-size: 16px;
        }
        .next-steps-list {
            color: #666;
            font-size: 14px;
            margin: 0;
            padding-left: 20px;
        }
        .next-steps-list li {
            margin-bottom: 8px;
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
            <p>Great news! We've successfully enhanced your resume with AI-powered improvements based on your analysis results.</p>
        </div>

        <div class="completion-highlight">
            <div class="completion-text">Resume Enhancement Complete!</div>
            <div class="completion-subtitle">Your optimized resume is ready for download</div>
        </div>

        <div class="improvements-section">
            <h3>What we've improved in your resume:</h3>
            
            <div class="improvement-item">
                <div class="improvement-icon"></div>
                <div class="improvement-text">Enhanced keyword optimization for better ATS compatibility</div>
            </div>
            
            <div class="improvement-item">
                <div class="improvement-icon"></div>
                <div class="improvement-text">Strengthened achievement statements with measurable results</div>
            </div>
            
            <div class="improvement-item">
                <div class="improvement-icon"></div>
                <div class="improvement-text">Improved formatting and structure for better readability</div>
            </div>
            
            <div class="improvement-item">
                <div class="improvement-icon"></div>
                <div class="improvement-text">Optimized content to highlight your unique value proposition</div>
            </div>
        </div>

        <div class="download-section">
            <div class="download-title">Your enhanced resume is ready!</div>
            <div class="download-subtitle">Click below to download your professionally optimized resume</div>
            
            <div class="cta-section">
                <a href="${resumeUrl}" class="cta-button" style="color: white !important;"> Download Enhanced Resume</a>
                <a href="${process.env.CLIENT_URL}/resume-analysis" class="cta-button secondary" style="color: white !important;"> View Resume Analysis</a>
            </div>
        </div>

        <div class="next-steps">
            <div class="next-steps-title">Next steps to accelerate your career:</div>
            <ul class="next-steps-list">
                <li>Review your complete analysis to understand all improvements</li>
                <li>Update your LinkedIn profile with the enhanced content</li>
                <li>Start applying to roles with confidence using your optimized resume</li>
                <li>Use your Career Roadmap to target the right opportunities</li>
            </ul>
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
