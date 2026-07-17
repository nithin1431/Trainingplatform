import { renderTrainingModal } from './components/training-modal.js';
import { renderAdminDashboard } from './pages/admin-dashboard.js';
import { renderAssignments } from './pages/assignments.js';
import { renderCourseDetails } from './pages/course-details.js';
import { renderLearnerOverview } from './pages/learner-overview.js';
import { renderMyTrainings } from './pages/my-trainings.js';
import { renderReports } from './pages/reports.js';
import { renderSettings } from './pages/settings.js';
import { renderTrainingManagement } from './pages/training-management.js';
import { renderUsers } from './pages/users.js';

const $ = (selector) => document.querySelector(selector);
const createIcons = () => window.lucide.createIcons();
const navigation = {
  admin: [['Dashboard', 'layout-dashboard'], ['Users', 'users'], ['Training Management', 'book-open'], ['Assignments', 'clipboard-check'], ['Progress Reports', 'bar-chart-3'], ['Settings', 'settings']],
  user: [['Overview', 'layout-dashboard'], ['My Trainings', 'book-open'], ['My Tasks', 'clipboard-check'], ['Progress Report', 'bar-chart-3'], ['Settings', 'settings']]
};

let role = 'admin';
let page = 'Dashboard';

const pages = {
  Dashboard: renderAdminDashboard,
  Users: renderUsers,
  'Training Management': renderTrainingManagement,
  Assignments: renderAssignments,
  'Progress Reports': renderReports,
  Overview: renderLearnerOverview,
  'My Trainings': renderMyTrainings,
  'My Tasks': renderAssignments,
  'Progress Report': () => renderReports('My progress report', 'Track the learning milestones you have completed.'),
  'Leadership Essentials': renderCourseDetails,
  Settings: renderSettings
};

function renderNavigation() {
  const nav = $('#nav');
  nav.innerHTML = '';
  navigation[role].forEach(([name, icon], index) => {
    if (index === 0) nav.innerHTML += '<div class="nav-label">Workspace</div>';
    if (role === 'admin' && index === 3) nav.innerHTML += '<div class="nav-label">Insights</div>';
    nav.innerHTML += `<button class="nav-item ${name === page ? 'active' : ''}" data-page="${name}"><i data-lucide="${icon}"></i><span>${name}</span></button>`;
  });
  nav.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', () => {
      page = item.dataset.page;
      renderPage();
    });
  });
}

function bindPageEvents() {
  document.querySelectorAll('[data-goto]').forEach((element) => {
    element.addEventListener('click', () => {
      page = element.dataset.goto;
      renderPage();
    });
  });

  $('#create')?.addEventListener('click', () => {
    $('#modal-content').innerHTML = renderTrainingModal();
    $('#modal').classList.remove('hidden');
    createIcons();
    const closeModal = () => $('#modal').classList.add('hidden');
    $('.modal-cancel').addEventListener('click', closeModal);
    $('.modal-close').addEventListener('click', closeModal);
    $('.modal-publish').addEventListener('click', () => {
      closeModal();
      page = 'Training Management';
      renderPage();
    });
  });

  document.querySelectorAll('[data-review]').forEach((button) => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      const status = row.querySelector('.pill');
      status.className = 'pill green';
      status.textContent = button.dataset.review === 'approve' ? 'Approved' : 'Changes requested';
      button.parentElement.innerHTML = '<button class="text-link">View review</button>';
    });
  });
}

function renderPage() {
  $('#view').innerHTML = (pages[page] || renderAdminDashboard)();
  $('#crumb').textContent = page;
  renderNavigation();
  createIcons();
  bindPageEvents();
}

$('#login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  role = $('#role').value;
  page = role === 'admin' ? 'Dashboard' : 'Overview';
  $('#login-screen').classList.add('hidden');
  $('#app').classList.remove('hidden');
  $('#profile-role').textContent = role === 'admin' ? 'Administrator' : 'Learner';
  renderPage();
});

$('#logout').addEventListener('click', () => {
  $('#app').classList.add('hidden');
  $('#login-screen').classList.remove('hidden');
});

$('.eye').addEventListener('click', () => {
  const input = $('.password-field input');
  input.type = input.type === 'password' ? 'text' : 'password';
});

$('.mobile-menu').addEventListener('click', () => $('.sidebar').classList.toggle('show'));
createIcons();
