export function cosHtmlTemplate(cosData) {
  const style = `
    <style>
      @page {
        size: A4;
        margin: 20mm;
      }

      body {
        font-family: 'Arial', sans-serif;
        color: #000;
        line-height: 1.6;
        font-size: 14px;
        margin: 0;
        padding: 0;
      }

      .page-break {
        page-break-before: always;
      }

      .page {
        min-height: 100vh;
        padding: 20px;
        box-sizing: border-box;
      }

      h1 {
        font-size: 32px;
        text-align: center;
        margin: 0 0 10px 0;
        color: #000;
        font-weight: bold;
      }

      .subtitle {
        text-align: center;
        font-size: 18px;
        margin-bottom: 30px;
        color: #666;
        font-weight: 500;
      }

      .score-header {
        text-align: center;
        margin: 30px 0;
        padding: 30px;
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        border-radius: 12px;
      }

      .main-score {
        font-size: 64px;
        font-weight: bold;
        margin: 0;
        text-shadow: 0 2px 4px rgba(0,0,0,0.3);
      }

      .rating-label {
        font-size: 24px;
        margin: 10px 0;
        font-weight: 600;
      }

      .congratulatory-message {
        font-size: 16px;
        margin-top: 15px;
        font-style: italic;
        opacity: 0.9;
      }

      h2 {
        font-size: 20px;
        margin-bottom: 15px;
        margin-top: 30px;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-weight: bold;
        color: #000;
        border-bottom: 2px solid #2F279C;
        padding-bottom: 8px;
      }

      .score-breakdown {
        display: flex;
        gap: 12px;
        margin: 30px 0;
        width: 100%;
      }

      .pillar-card {
        background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        padding: 20px 12px;
        border-radius: 12px;
        text-align: center;
        border: 2px solid #e9ecef;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        transition: transform 0.2s ease;
        min-height: 140px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex: 1;
        box-sizing: border-box;
        width: 0;
      }

      .pillar-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 12px rgba(0,0,0,0.15);
      }

      .pillar-card .pillar-name {
        font-weight: bold;
        font-size: 10px;
        margin-bottom: 6px;
        color: #2F279C !important;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        background: linear-gradient(to right, #2F279C, #766EE4);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        line-height: 1.1;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
      }

      .pillar-score {
        font-size: 28px;
        font-weight: bold;
        color: #2F279C;
        margin: 8px 0;
        text-shadow: 0 2px 4px rgba(47, 39, 156, 0.1);
        flex-grow: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .pillar-percentage {
        font-size: 10px;
        color: #666;
        font-weight: 600;
        background: #e9ecef;
        padding: 4px 8px;
        border-radius: 12px;
        display: inline-block;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-top: auto;
      }

      .score-means-section {
        background: #ffffff;
        padding: 15px;
        border-radius: 12px;
        margin: 15px 0;
        border: 1px solid #e0e0e0;
      }

      .interpretation-title {
        font-weight: bold;
        font-size: 14px;
        margin-bottom: 10px;
        color: #000;
      }

      .observations-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .observations-list li {
        background: #f8f9fa;
        padding: 10px;
        margin-bottom: 6px;
        border-radius: 6px;
        font-size: 12px;
        line-height: 1.3;
        border-left: 4px solid #2F279C;
      }

      .observations-list li:last-child {
        margin-bottom: 0;
      }

      .distance-section {
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        padding: 15px;
        border-radius: 12px;
        text-align: center;
        margin: 15px 0;
      }

      .distance-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .points-needed {
        font-size: 24px;
        font-weight: bold;
        margin: 8px 0;
      }

      .pillar-analysis {
        margin: 20px 0;
      }

      .pillar-item {
        background: #ffffff;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        margin-bottom: 15px;
        overflow: hidden;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }

      .pillar-header {
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        padding: 15px;
        font-weight: bold;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 16px;
      }

      .pillar-header-left {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
      }

      .pillar-name {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 8px;
        color: white;
      }

      .performance-label {
        font-size: 13px;
        color: rgba(255,255,255,0.9);
        font-weight: 500;
        background: rgba(255,255,255,0.15);
        padding: 4px 8px;
        border-radius: 12px;
        display: inline-block;
      }

      .pillar-score-badge {
        background: rgba(255,255,255,0.9);
        color: #2F279C;
        padding: 12px 16px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: bold;
        text-align: center;
        min-width: 60px;
      }

      .score-label {
        font-size: 11px;
        color: #666;
        margin-top: 2px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .pillar-content {
        padding: 12px;
      }

      .calculation-basis {
        font-size: 11px;
        color: #555;
        margin-bottom: 10px;
        font-style: italic;
        background: #f8f9fa;
        padding: 8px;
        border-radius: 6px;
        border-left: 4px solid #2F279C;
      }

      .strengths-section, .improvements-section {
        margin-bottom: 10px;
      }

      .section-title {
        font-weight: bold;
        font-size: 11px;
        margin-bottom: 6px;
        color: #000;
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        padding: 5px 8px;
        border-radius: 6px;
        display: inline-block;
      }

      .strengths-list, .improvements-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .strengths-list li, .improvements-list li {
        background: #f8f9fa;
        padding: 8px;
        margin-bottom: 5px;
        border-radius: 6px;
        font-size: 11px;
        line-height: 1.2;
        border-left: 4px solid #2F279C;
      }

      .why-matters {
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        padding: 10px;
        border-radius: 8px;
        font-size: 11px;
        margin-top: 10px;
      }

      .why-matters strong {
        font-size: 12px;
        display: block;
        margin-bottom: 5px;
      }

      .career-interpretation {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        margin: 20px 0;
        border: 1px solid #e0e0e0;
      }

      .interpretation-item {
        margin-bottom: 15px;
      }

      .interpretation-item:last-child {
        margin-bottom: 0;
      }

      .interpretation-subtitle {
        font-weight: bold;
        font-size: 14px;
        margin-bottom: 10px;
        color: #000;
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        padding: 6px 12px;
        border-radius: 6px;
        display: inline-block;
      }

      .interpretation-text {
        font-size: 13px;
        line-height: 1.5;
        color: #000;
        margin-top: 8px;
      }

      .page-number {
        position: absolute;
        bottom: 20px;
        right: 20px;
        font-size: 12px;
        color: #666;
      }

      .table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
      }

      .table th, .table td {
        border: 1px solid #ddd;
        padding: 12px;
        text-align: left;
      }

      .table th {
        background: linear-gradient(to right, #2F279C, #766EE4);
        color: white;
        font-weight: bold;
      }

      .table tr:nth-child(even) {
        background-color: #f8f9fa;
      }
    </style>
  `;

  const formatList = (items) => {
    if (!items || !Array.isArray(items)) return "";
    return items.map((item) => `<li>${item}</li>`).join("");
  };

  const getPerformanceLabel = (score) => {
    if (score >= 85) return "Excellent Performance";
    if (score >= 70) return "Very Good";
    if (score >= 55) return "Good";
    if (score >= 40) return "Fair";
    return "Poor";
  };

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Career Optimization Score (COS) Report</title>
  ${style}
</head>
<body>
  <!-- Page 1: COS Overview -->
  <div class="page">
    <h1>Career Optimization Score</h1>
    <div class="subtitle">Comprehensive Career Analysis Report</div>

    <div class="score-header">
      <div class="main-score">${cosData.total_cos_score || 0}</div>
      <div class="rating-label">${cosData.rating_label || "Not Available"}</div>
      ${cosData.congratulatory_message ? `<div class="congratulatory-message">${cosData.congratulatory_message}</div>` : ""}
    </div>

    ${
      cosData.score_breakdown
        ? `
      <h2>Score Breakdown</h2>
      <div class="score-breakdown">
        <div class="pillar-card">
          <div class="pillar-name">Career Capital</div>
          <div class="pillar-score">${cosData.score_breakdown.career_capital || 0}</div>
          <div class="pillar-percentage">20% Weight</div>
        </div>
        <div class="pillar-card">
          <div class="pillar-name">Skills & Readiness</div>
          <div class="pillar-score">${cosData.score_breakdown.skills_and_readiness || 0}</div>
          <div class="pillar-percentage">25% Weight</div>
        </div>
        <div class="pillar-card">
          <div class="pillar-name">Performance & Impact</div>
          <div class="pillar-score">${cosData.score_breakdown.performance_and_impact || 0}</div>
          <div class="pillar-percentage">20% Weight</div>
        </div>
        <div class="pillar-card">
          <div class="pillar-name">Growth Engine</div>
          <div class="pillar-score">${cosData.score_breakdown.growth_engine || 0}</div>
          <div class="pillar-percentage">20% Weight</div>
        </div>
        <div class="pillar-card">
          <div class="pillar-name">Alignment & Market</div>
          <div class="pillar-score">${cosData.score_breakdown.alignment_and_market || 0}</div>
          <div class="pillar-percentage">15% Weight</div>
        </div>
      </div>
    `
        : ""
    }
  </div>

  <!-- Page 2: Score Interpretation -->
  <div class="page page-break">
    <h1>Score Interpretation</h1>
    
    ${
      cosData.what_your_score_means
        ? `
      <h2>What Your Score Means</h2>
      <div class="score-means-section">
        ${cosData.what_your_score_means.opening_line ? `<div class="interpretation-title">${cosData.what_your_score_means.opening_line}</div>` : ""}
        ${
          cosData.what_your_score_means.pillar_observations
            ? `
          <ul class="observations-list">
            ${formatList(cosData.what_your_score_means.pillar_observations)}
          </ul>
        `
            : ""
        }
      </div>
    `
        : ""
    }

    ${
      cosData.distance_from_elite_status
        ? `
      <div class="distance-section">
        <div class="distance-title">Distance from Elite Status</div>
        <div class="points-needed">${cosData.distance_from_elite_status.points_needed || 0} Points Needed</div>
        <div>${cosData.distance_from_elite_status.description || ""}</div>
      </div>
    `
        : ""
    }
  </div>

  ${
    cosData.detailed_pillar_analysis && Array.isArray(cosData.detailed_pillar_analysis)
      ? cosData.detailed_pillar_analysis
          .map(
            (pillar, index) => `
    <!-- Page ${index + 3}: ${pillar.pillar_name} Analysis -->
    <div class="page page-break">
      <h1>${pillar.pillar_name} Analysis</h1>
      
      <div class="pillar-item">
        <div class="pillar-header">
          <div class="pillar-header-left">
            <div class="pillar-name">${pillar.pillar_name}</div>
            <div class="performance-label">Performance: ${getPerformanceLabel(pillar.score || 0)}</div>
          </div>
          <div class="pillar-score-badge">
            <div style="font-size: 20px; font-weight: bold;">${pillar.score || 0}</div>
            <div class="score-label">Score</div>
          </div>
        </div>
        <div class="pillar-content">
          ${pillar.calculation_basis ? `<div class="calculation-basis">${pillar.calculation_basis}</div>` : ""}
          
          ${
            pillar.strengths && pillar.strengths.length > 0
              ? `
            <div class="strengths-section">
              <div class="section-title">Your Strengths</div>
              <ul class="strengths-list">
                ${formatList(pillar.strengths)}
              </ul>
            </div>
          `
              : ""
          }
          
          ${
            pillar.weaknesses && pillar.weaknesses.length > 0
              ? `
            <div class="improvements-section">
              <div class="section-title">Areas for Improvement</div>
              <ul class="improvements-list">
                ${formatList(pillar.weaknesses)}
              </ul>
            </div>
          `
              : ""
          }
          
          ${
            pillar.why_this_matters
              ? `
            <div class="why-matters">
              <strong>Why This Matters:</strong> ${pillar.why_this_matters}
            </div>
          `
              : ""
          }
        </div>
      </div>
    </div>
  `
          )
          .join("")
      : ""
  }

  <!-- Final Page: Career Interpretation -->
  <div class="page page-break">
    <h1>Career Interpretation</h1>
    
    ${
      cosData.career_interpretation
        ? `
      <div class="career-interpretation">
        ${
          cosData.career_interpretation.your_current_position
            ? `
          <div class="interpretation-item">
            <div class="interpretation-subtitle">Your Current Position</div>
            <div class="interpretation-text">${cosData.career_interpretation.your_current_position}</div>
          </div>
        `
            : ""
        }
        ${
          cosData.career_interpretation.your_competitive_position
            ? `
          <div class="interpretation-item">
            <div class="interpretation-subtitle">Your Competitive Position</div>
            <div class="interpretation-text">${cosData.career_interpretation.your_competitive_position}</div>
          </div>
        `
            : ""
        }
        ${
          cosData.career_interpretation.your_growth_trajectory
            ? `
          <div class="interpretation-item">
            <div class="interpretation-subtitle">Your Growth Trajectory</div>
            <div class="interpretation-text">${cosData.career_interpretation.your_growth_trajectory}</div>
          </div>
        `
            : ""
        }
      </div>
    `
        : ""
    }
  </div>
</body>
</html>
  `;
}
