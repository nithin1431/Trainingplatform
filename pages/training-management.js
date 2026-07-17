import { heading, trainingCards } from './shared.js';

export function renderTrainingManagement() {
  return heading('Training management', 'Create, publish, and manage learning programs.', '<button class="primary" id="create"><i data-lucide="plus"></i> Create training</button>') +
    `<div class="filter-row"><div class="search-input"><i data-lucide="search"></i><input placeholder="Search trainings"></div><button class="secondary"><i data-lucide="sliders-horizontal"></i> Filters</button></div>${trainingCards()}`;
}
