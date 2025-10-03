export const chatbotNotUsedEmailTemplate = (name) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Having trouble? Let me help you get unstuck</title>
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
        .quick-fixes {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
            border-left: 4px solid #766EE4;
        }
        .quick-fixes h3 {
            color: #333;
            font-size: 18px;
            margin-bottom: 15px;
            margin-top: 0;
        }
        .fix-item {
            margin-bottom: 12px;
            padding-left: 15px;
            position: relative;
        }
        .fix-item::before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #766EE4;
            font-weight: bold;
        }
        .cta-section {
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            margin: 25px 0;
        }
        .cta-button {
            display: inline-block;
            background-color: #766EE4;
            color: white !important;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            margin: 10px 0;
        }
        .cta-button:hover {
            background-color: #6058d3;
        }
        .personal-note {
            margin: 25px 0;
            padding: 20px;
            border-left: 4px solid #766EE4;
            background-color: #f9f9f9;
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
        
        <p style="color: #333;">I noticed you've logged in a few times but haven't been able to use the coach yet. That usually means something's getting in the way — and I don't want you stuck on setup.</p>
        
        <div class="quick-fixes">
            <h3>Here are a few quick fixes that help most users:</h3>
            <div class="fix-item"><strong>Resume Upload not working?</strong> Try PDF under 5MB.</div>
            <div class="fix-item"><strong>Confused about setup questions?</strong> You can skip and adjust later.</div>
            <div class="fix-item"><strong>Not sure where to start?</strong> The coach works even with default settings.</div>
        </div>
        
        <div class="personal-note">
            <p style="color: #333;">If you'd like, I can walk you through it personally — just hit reply and tell me what's blocking you.</p>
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
