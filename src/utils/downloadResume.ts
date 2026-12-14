import {
  EDUCATION_TIMELINE,
  FULL_STORY_TIMELINE,
  PROFESSIONAL_DEVELOPMENT,
  PROFILE,
  RESEARCH_PROJECTS,
  TOP_MOMENTS,
} from '../data/portfolioData';

export function downloadVerifiedResume(): void {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Resume - ${PROFILE.fullName}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; max-width: 820px; margin: 32px auto; padding: 0 20px; line-height: 1.5; }
    h1 { margin: 0; font-size: 24px; letter-spacing: 0.04em; color: #00345b; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; border-bottom: 2px solid #00a8ff; padding-bottom: 4px; margin-top: 22px; color: #020609; }
    .meta { font-size: 13px; color: #333; margin-top: 6px; }
    ul { margin: 8px 0 0 18px; padding: 0; }
    li { margin-bottom: 6px; font-size: 13px; }
  </style>
</head>
<body>
  <h1>${PROFILE.fullName}</h1>
  <div class="meta"><strong>${PROFILE.degreeTitle}</strong> · ${PROFILE.subtitle}</div>
  <div class="meta">Email: ${PROFILE.email} | Mobile: ${PROFILE.mobile} | Location: ${PROFILE.location}</div>

  <h2>Career Objective</h2>
  <p style="font-size:13px;">${PROFILE.careerObjective}</p>

  <h2>Academic Qualifications</h2>
  <ul>
    ${EDUCATION_TIMELINE.map(
      (e) => `<li><strong>${e.degree}</strong> — ${e.institution} (${e.year}${e.score ? `, ${e.score}` : ''}) — ${e.highlight}</li>`
    ).join('')}
  </ul>

  <h2>Experience</h2>
  <ul>
    ${FULL_STORY_TIMELINE.filter((f) => f.kind === 'teaching' || f.kind === 'research' || f.kind === 'industrial')
      .map((f) => `<li><strong>${f.title}</strong> — ${f.organization} (${f.year}): ${f.description}</li>`)
      .join('')}
  </ul>

  <h2>Research Projects &amp; Patent</h2>
  <ul>
    ${RESEARCH_PROJECTS.map((p) => `<li><strong>${p.title}</strong> (${p.category}): ${p.description}</li>`).join('')}
  </ul>

  <h2>Achievements &amp; Professional Development</h2>
  <ul>
    ${TOP_MOMENTS.map((m) => `<li><strong>${m.title}</strong> (${m.metric}): ${m.detail}</li>`).join('')}
    ${PROFESSIONAL_DEVELOPMENT.map((d) => `<li><strong>${d.title}</strong> (${d.organization}): ${d.detail}</li>`).join('')}
  </ul>

  <h2>Personal Information</h2>
  <div class="meta">DOB: ${PROFILE.dob} | Gender: ${PROFILE.gender} | Nationality: ${PROFILE.nationality} | Languages: ${PROFILE.languages.join(', ')}</div>
  <div class="meta">Address: ${PROFILE.fatherName}, ${PROFILE.addressLine1}, ${PROFILE.addressLine2}</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Alex-Arputhanathan-R-Resume.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
