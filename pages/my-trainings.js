import { heading, trainingCards } from './shared.js';

export function renderMyTrainings() {
  return heading('My trainings', 'Explore your assigned learning programs.') + `<div class="filter-row"><div class="search-input"><i data-lucide="search"></i><input placeholder="Search my trainings"></div><button class="secondary"><i data-lucide="sliders-horizontal"></i> Filters</button></div>${trainingCards()}`;
}
