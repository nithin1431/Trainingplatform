export const heading = (title, desc, action = '') => `
  <div class="page-heading"><div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`;

export const stat = (label, number, icon, color, detail) => `
  <div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${color}"><i data-lucide="${icon}"></i></span></div><strong>${number}</strong><small>${detail}</small></div>`;

export const deadline = (day, month, title, detail) => `
  <div class="deadline"><div class="date-box"><b>${day}</b><span>${month}</span></div><div><p>${title}</p><small>${detail}</small></div></div>`;

export const activity = (icon, text, time) => `
  <div class="activity"><span class="activity-icon"><i data-lucide="${icon}"></i></span><div><p>${text}</p><small>Learning activity</small></div><time>${time}</time></div>`;

export const barChart = (data) => `<div class="bar-chart">${data.map(([month, height], index) => `<div class="bar ${index === data.length - 1 ? 'active' : ''}" style="height:${height}%"><span>${month}</span></div>`).join('')}</div>`;

export const trainingCard = (title, description, modules, learners, icon) => `
  <article class="training-card"><div class="training-cover"><i data-lucide="${icon}"></i></div><div class="training-body"><span class="pill green">Published</span><h3>${title}</h3><p>${description}</p><div class="training-meta"><span><i data-lucide="layers"></i> ${modules}</span><span><i data-lucide="users"></i> ${learners}</span></div></div></article>`;

export const trainingCards = () => `<div class="trainings">${trainingCard('Leadership Essentials', 'A practical program for new and emerging managers.', '12 modules', '148 learners', 'book-open')}${trainingCard('Security Awareness 2026', 'Keep your organization secure through everyday decisions.', '8 modules', '326 learners', 'shield-check')}${trainingCard('Customer Excellence', 'A customer-first approach for every client interaction.', '10 modules', '91 learners', 'heart-handshake')}</div>`;
