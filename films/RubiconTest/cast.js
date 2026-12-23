// WHO IS IN THE FILM. Data only: colours, clothes, what they hold. See the skill's references/characters.md for every option.
// Give each side its own colour family, so the viewer knows who is who without being told.
(() => {
const SKIN = ['#e8b98e', '#d9a47a', '#eec6a0', '#c98f66', '#8f5f40', '#6d4630'], bare = c => ({ fore: c, leg: c, shin: c, skin: c }), STEEL = '#8f95a3', mail = { sleeve: STEEL, leg: STEEL };
const people = {
  // ---- the sample film's own cast
  guard: { col: '#a5382c', gear: 'kettle', ...mail, beard: '#4a3020', itemF: 'spear' },
  rider: { col: '#4a5a34', gear: 'hood', hood: '#6d5a34', cloak: '#4a4030', beard: '#7a4a24', horse: { col: '#4a3228', mane: '#1a1214' } },
  elder: { col: '#5a4a6a', long: 1, trim: '#c9a04a', gear: 'crop', hair: '#cfc6b4', beard: '#d8d0c0', itemF: 'staff' },
  // ---- medieval: change the colours and you have another lord's men
  spearman: { col: '#a5382c', gear: 'kettle', ...mail, itemF: 'spear', itemB: 'shield', shC: '#a5382c' }, swordsman: { col: '#a5382c', gear: 'coif', ...mail, itemF: 'sword', itemB: 'shield', shC: '#8f2a24' }, crossed: { col: '#b8503a', gear: 'nasal', ...mail, itemF: 'spear', itemB: 'shield', shC: '#a5382c' },
  knight: { col: '#2d5f8a', gear: 'helm', ...mail, emblem: 'chev', emC: '#e6b83e', itemF: 'sword', itemB: 'shield', shC: '#2d5f8a' }, king: { col: '#a3232a', long: 1, trim: '#efe6cf', cloak: '#2d4a7a', gear: 'crown', beard: '#7a4a24', emblem: 'lion' },
  raider1: { col: '#3f5f4a', gear: 'nasal', sleeve: '#3f5f4a', leg: '#5a4632', wrap: 1, beard: '#8a4f24', itemF: 'axe', itemB: 'rshield', shC: '#2f5f74', shD: '#e6c060' }, raider2: { col: '#4a5f7a', gear: 'swept', hair: '#c98f3e', beard: '#b97c2f', leg: '#6a5a44', wrap: 1, itemF: 'spear', itemB: 'rshield', shC: '#8f3a2a', shD: '#efe0ba' }, raider3: { col: '#6a5a3a', gear: 'hood', hood: '#4a4030', leg: '#5a4632', wrap: 1, itemF: 'torchLit' },
  farmer: { col: '#7a6238', gear: 'linen', wrap: 1, beard: '#5a3a20' }, woman1: { col: '#a8693f', long: 1, stripe: '#7a4426', trim: '#e2c88a', gear: 'scarf', scarf: '#7a4a5a', sleeve: '#c9a878' }, woman2: { col: '#4f6f6a', long: 1, check: '#345048', gear: 'braid', hair: '#a86a2c', sleeve: '#d9c49a', itemF: 'babe' }, oldman: { col: '#7a6a5a', long: 1, gear: 'swept', hair: '#d8d0c0', mous: '#e0d8c8', beard: '#d8d0c0', mantle: '#5a5040' }, child: { col: '#b98a48', check: '#8a6230', gear: 'swept', hair: '#d9ac5a', leg: '#7a5a3a' },
  // ---- ancient: a Roman legionary, his officer, and a Gaul
  legionary: { col: '#a5382c', sleeve: '#a5382c', ...bare(SKIN[0]), shoe: '#5a3520', shirt: 1, belt: '#5a3520', gear: 'galea', itemF: 'pilum', itemB: 'scutum' }, centurion: { col: '#a5382c', sleeve: '#a5382c', ...bare(SKIN[1]), shoe: '#5a3520', shirt: '#8f2a24', gear: 'cent', itemF: 'gladius', itemB: 'scutum' }, general: { col: '#efe3c8', sleeve: '#efe3c8', ...bare(SKIN[0]), shoe: '#7a2f22', cuirass: '#c9973f', cloak: '#b3202a', gear: 'crop', hair: '#6f5a48' }, gaul: { col: '#7d8f4a', check: '#55652e', leg: '#a8783f', shin: '#a8783f', legCk: '#5f3f24', gear: 'swept', hair: '#c98f3e', mous: '#b97c2f', torque: 1, itemF: 'spear', itemB: 'gshield' },
  // ---- this film: Caesar (bare head, red cloak, bronze cuirass) and his officer (crested helmet, open face)
  caesar: { col: '#efe3c8', sleeve: '#efe3c8', ...bare(SKIN[0]), shoe: '#7a2f22', cuirass: '#c9973f', cloak: '#a3232a', gear: 'crop', hair: '#3a2a20' },
  officer: { col: '#a5382c', sleeve: '#a5382c', ...bare(SKIN[2]), shoe: '#5a3520', shirt: '#8f2a24', gear: 'cent', itemF: 'gladius', beard: '#4a3020' },
  // ---- today
  visitor: { col: '#2f7d86', gear: 'modern', pack: '#d06a2c', leg: '#33415c', shoe: '#e8e0d0' }, historian: { col: '#8a9ab0', gear: 'crop', hair: '#2c1c18', leg: '#4a5a78', skin: SKIN[4] } };
// a crowd is an army name + an action: guardsHold, raidersRun, folkWalk ... (actions: engine/cast_core.js)
const armies = { guards: ['spearman', 'swordsman', 'crossed', 'spearman'], raiders: ['raider1', 'raider2', 'raider3', 'raider1', 'raider2'], folk: ['woman1', 'farmer', 'oldman', 'woman2', 'child'], legion: ['legionary', 'legionary', 'centurion'], gauls: ['gaul', { ...people.gaul, col: '#3f6f8a', check: '#2a5068', hair: '#8a4f24', mous: '#7a4420' }, { ...people.gaul, col: '#b5863a', check: '#8f6a28', gear: 'ghelm', itemF: 'lsword' }] };
// script name -> person, so the right mouth moves. 'h:' means on horseback
const speaks = { CAESAR: 'caesar', OFFICER: 'officer',  GUARD: 'guard', RIDER: 'h:rider', ELDER: 'elder' };
window.CAST = { people, armies, speaks };
})();
