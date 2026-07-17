import { heading } from './shared.js';

export function renderSettings() {
  return heading('Settings', 'Manage your workspace preferences.') + '<section class="panel"><h3 style="font:600 16px Poppins;margin-top:0">Workspace settings</h3><label>Workspace name<input value="Blackroth Training Platform"></label><button class="primary" style="margin-top:18px">Save changes</button></section>';
}
