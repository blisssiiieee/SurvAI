const fs = require('fs');

let code = fs.readFileSync('app.js', 'utf8');

// 1. Wipe INITIAL_RESPONSES
const newResponses = `const INITIAL_RESPONSES = {
  'survey-1': [],
  'survey-2': [],
  'survey-3': [],
  'survey-course-eval': [],
  'survey-csat-academic': [],
  'survey-csat-nonacademic': []
};`;
code = code.replace(/const INITIAL_RESPONSES = \{[\s\S]*?\};\s*\n\/\/ Database Management Class/, newResponses + '\n\n// Database Management Class');

// 2. Add Department Leaderboard Logic to renderDashboard
const leaderboardLogic = `
  // Department Leaderboard Logic
  const leaderboardList = document.getElementById('department-leaderboard-list');
  if (leaderboardList) {
    leaderboardList.innerHTML = '';
    
    // Departments setup (targetOffice values)
    const departments = {};
    const csatAcademic = db.getResponsesForSurvey('survey-csat-academic');
    const csatNonAcademic = db.getResponsesForSurvey('survey-csat-nonacademic');
    const allCsatResponses = [...csatAcademic, ...csatNonAcademic];
    
    // Group responses by targetOffice
    allCsatResponses.forEach(r => {
      if (r['csat-info'] && r['csat-info'].targetOffice) {
        const dept = r['csat-info'].targetOffice;
        if (!departments[dept]) {
          departments[dept] = { name: dept, count: 0, npsTotal: 0 };
        }
        departments[dept].count++;
        if (r['csat-nps-office']) {
           departments[dept].npsTotal += parseInt(r['csat-nps-office']) || 0;
        }
      }
    });
    
    const targetPopulation = 50; // Mock target per dept for response rate
    const rankedDepts = Object.values(departments).map(d => {
       d.rate = Math.min((d.count / targetPopulation) * 100, 100);
       return d;
    }).sort((a, b) => b.rate - a.rate).slice(0, 5); // Top 5
    
    if (rankedDepts.length === 0) {
      leaderboardList.innerHTML = '<div style="font-size:0.85rem; color:var(--text-muted); text-align:center; padding: 1rem 0;">No department data available.</div>';
    } else {
      rankedDepts.forEach((dept, index) => {
        const item = document.createElement('div');
        item.className = 'ranking-item';
        item.innerHTML = \`
          <div class="ranking-rank">#\${index + 1}</div>
          <div class="ranking-details">
            <div class="ranking-name">\${dept.name}</div>
            <div class="ranking-stats">\${dept.count} Responses</div>
          </div>
          <div class="ranking-progress">
            <div class="ranking-progress-text">\${Math.round(dept.rate)}% Rate</div>
            <div class="ranking-progress-bar">
              <div class="ranking-progress-fill" style="width: \${dept.rate}%;"></div>
            </div>
          </div>
        \`;
        leaderboardList.appendChild(item);
      });
    }
  }
`;

code = code.replace(/(\/\/ Draw response timeline graph for the overall application)/, leaderboardLogic + '\n\n  $1');

// 3. Line Graph Enhancements (Tooltip)
// We replace the basic SVG title tooltip with an interactive div-based tooltip.
const tooltipLogic = `
      // Add hover interactions
      node.addEventListener('mouseenter', (e) => {
        let tooltip = document.getElementById('chart-tooltip-hover');
        if (!tooltip) {
          tooltip = document.createElement('div');
          tooltip.id = 'chart-tooltip-hover';
          tooltip.className = 'chart-hover-tooltip';
          document.body.appendChild(tooltip);
        }
        const pct = maxVal > 0 ? Math.round((p.val / maxVal) * 100) : 0;
        tooltip.innerHTML = \\\`
          <div class="tooltip-date">\\\${p.date}</div>
          <div class="tooltip-value">\\\${p.val} Responses</div>
          <div class="tooltip-pct">Peak relative: \\\${pct}%</div>
        \\\`;
        
        const rect = node.getBoundingClientRect();
        tooltip.style.left = (rect.left + window.scrollX) + 'px';
        tooltip.style.top = (rect.top + window.scrollY - 10) + 'px';
        tooltip.classList.add('visible');
        node.setAttribute('r', '6');
        node.setAttribute('fill', 'var(--accent-primary)');
        node.style.cursor = 'pointer';
      });
      
      node.addEventListener('mouseleave', () => {
        const tooltip = document.getElementById('chart-tooltip-hover');
        if (tooltip) {
          tooltip.classList.remove('visible');
        }
        node.setAttribute('r', '4');
        node.setAttribute('fill', 'var(--accent-secondary)');
      });
`;

// It might look like:
// const nodeTitle = document.createElementNS('http://www.w3.org/2000/svg', 'title');
// nodeTitle.textContent = `${p.val} answers on ${p.date}`;
// node.appendChild(nodeTitle);
code = code.replace(/const nodeTitle = document\.createElementNS\('http:\/\/www\.w3\.org\/2000\/svg', 'title'\);\s*nodeTitle\.textContent = `\$\{p\.val\} answers on \$\{p\.date\}`;\s*node\.appendChild\(nodeTitle\);/, tooltipLogic);

fs.writeFileSync('app.js', code, 'utf8');
console.log('Update successful');
