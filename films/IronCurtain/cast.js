// WHO IS IN THE FILM. Data only: colours, clothes, what they hold. See the skill's references/characters.md for every option.
// Give each side its own colour family, so the viewer knows who is who without being told.
(() => {
window.PUPPET_STYLE = 'round';   // round-head cartoon cast (see engine/puppets.js toon()); remove for the ink-puppet people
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
  // ---- Berlin 1961 / Fulton 1946 / border (Iron Curtain film). East side: field-grey uniforms, the GDR's black-red-gold. West side: cool blues and greys.
  schumann: { lead: { dw: 124, cheek: 118, jaw: 72, chin: 142, cw: 34 }, brow: 'worried', col: '#5e6650', sleeve: '#5e6650', leg: '#5e6650', shoe: '#1c1a1c', belt: '#2a2620', gear: 'stahl', hair: '#8a6a40', skin: SKIN[2], buttons: 1, itemF: 'ppsh' },
  vopo1: { col: '#646b56', sleeve: '#646b56', leg: '#4f5446', shoe: '#1c1a1c', belt: '#2a2620', gear: 'peak', hair: '#4a3424', skin: SKIN[0], buttons: 1, itemF: 'ppsh' },
  vopo2: { col: '#5a6150', sleeve: '#5a6150', leg: '#4a4f42', shoe: '#1c1a1c', belt: '#2a2620', gear: 'peak', hair: '#2c2018', skin: SKIN[1], buttons: 1, mous: '#3a2a20' },
  vopo3: { col: '#62695a', sleeve: '#62695a', leg: '#4f5446', shoe: '#1c1a1c', belt: '#2a2620', gear: 'peak', hair: '#6a4a30', skin: SKIN[3], buttons: 1, itemF: 'ppsh' },
  borderguard: { col: '#6a7258', sleeve: '#6a7258', leg: '#545a48', shoe: '#1c1a1c', belt: '#2a2620', gear: 'stahl', metal: '#58604c', hair: '#3a2a20', skin: SKIN[1], buttons: 1, itemF: 'ppsh' },
  man1: { col: '#2f4566', sleeve: '#2f4566', leg: '#2f4566', belt: '#2f4566', shoe: '#1c1a1c', tie: '#8a2f2f', gear: 'fedora', hat: '#3c4250', skin: SKIN[0] },
  man2: { col: '#8fb0c8', sleeve: '#8fb0c8', leg: '#3a4458', belt: '#3a2a20', shoe: '#2a2020', gear: 'crop', hair: '#3a2a1c', skin: SKIN[2] },
  man3: { col: '#6c7484', sleeve: '#6c7484', leg: '#6c7484', belt: '#6c7484', shoe: '#1c1a1c', tie: '#2a3a5a', gear: 'receding', hair: '#8a8478', skin: SKIN[1] },
  woman1w: { col: '#3e6c96', long: 1, sleeve: '#3e6c96', belt: '#2a3a5a', shoe: '#2a2020', gear: 'kerchief', scarf: '#c9b48a', skin: SKIN[0] },
  woman2w: { col: '#4f8a8a', long: 1, sleeve: '#d9cfb8', belt: '#2a4a4a', shoe: '#2a2020', gear: 'modern', hair: '#5a3a22', skin: SKIN[2] },
  boyw: { col: '#7a96b4', sleeve: '#7a96b4', leg: '#3a4458', belt: '#3a2a20', gear: 'crop', hair: '#a8783c', skin: SKIN[2] },
  photographer: { lead: { dw: 126, cheek: 122, jaw: 96, chin: 136, cw: 50 }, col: '#55667a', sleeve: '#55667a', leg: '#3a4050', belt: '#55667a', shoe: '#1c1a1c', tie: '#6a2a2a', gear: 'fedora', hat: '#5a4a3a', skin: SKIN[1], itemF: 'camera' },
  churchill: { lead: { dw: 124, top: -140, cheek: 138, jaw: 116, chin: 148, cw: 62 }, old: 1, col: '#26262e', sleeve: '#26262e', leg: '#26262e', belt: '#26262e', shoe: '#141218', bow: '#2b3f7a', gear: 'receding', hair: '#e2d9c8', skin: '#efc7a8', buttons: 1 },
  student1: { col: '#3a3f4c', sleeve: '#3a3f4c', leg: '#3a3f4c', belt: '#3a3f4c', shoe: '#1c1a1c', tie: '#7a3030', gear: 'crop', hair: '#3a2a1c', skin: SKIN[0] },
  student2: { col: '#4a4038', sleeve: '#4a4038', leg: '#4a4038', belt: '#4a4038', shoe: '#1c1a1c', tie: '#2a4a3a', gear: 'modern', hair: '#7a5230', skin: SKIN[2] },
  prof: { col: '#2f3440', sleeve: '#2f3440', leg: '#2f3440', belt: '#2f3440', shoe: '#1c1a1c', tie: '#5a2a40', gear: 'receding', hair: '#b8b0a2', skin: SKIN[1] },
  official: { lead: { dw: 120, top: -160, cheek: 116, jaw: 84, chin: 152, cw: 46 }, old: 1, col: '#5c6068', sleeve: '#5c6068', leg: '#5c6068', belt: '#5c6068', shoe: '#1c1a1c', tie: '#7a2c2c', gear: 'receding', hair: '#9a968c', skin: SKIN[0], itemF: 'notes' },
  reporter1: { col: '#6a5a48', sleeve: '#6a5a48', leg: '#3a3a40', belt: '#3a2a20', shoe: '#1c1a1c', gear: 'modern', hair: '#3a2a1c', skin: SKIN[2], itemF: 'notes' },
  reporter2: { col: '#3f5a74', sleeve: '#3f5a74', leg: '#3a3a40', belt: '#3a2a20', shoe: '#1c1a1c', gear: 'crop', hair: '#7a5230', skin: SKIN[3], mous: '#4a3020' },
  worker1: { col: '#6a5e48', sleeve: '#6a5e48', leg: '#4a4a42', belt: '#3a2a20', shoe: '#2a2020', gear: 'linen', skin: SKIN[1], itemF: 'pick' },
  worker2: { col: '#57604e', sleeve: '#57604e', leg: '#4a4a42', belt: '#3a2a20', shoe: '#2a2020', gear: 'peak', hat: '#4a4f42', band: '#3a3a30', hair: '#3a2a1c', skin: SKIN[0] },
  eman: { col: '#7a6a50', sleeve: '#7a6a50', leg: '#4a4a52', belt: '#3a2a20', shoe: '#2a2020', gear: 'crop', hair: '#4a3424', skin: SKIN[0] },
  ewoman: { col: '#8a5a4a', long: 1, sleeve: '#8a5a4a', belt: '#5a3a2a', shoe: '#2a2020', gear: 'kerchief', scarf: '#c9a85a', skin: SKIN[2] },
  echild: { col: '#a8783c', sleeve: '#a8783c', leg: '#4a4a52', belt: '#5a3a2a', gear: 'crop', hair: '#c9a060', skin: SKIN[2] },
  // ---- today
  visitor: { col: '#2f7d86', gear: 'modern', pack: '#d06a2c', leg: '#33415c', shoe: '#e8e0d0' }, historian: { col: '#8a9ab0', gear: 'crop', hair: '#2c1c18', leg: '#4a5a78', skin: SKIN[4] } };
// a crowd is an army name + an action: guardsHold, raidersRun, folkWalk ... (actions: engine/cast_core.js)
const armies = { guardsE: ['vopo1', 'vopo2', 'vopo3', 'vopo2'], west: ['man1', 'woman1w', 'man2', 'woman2w', 'man3', 'boyw'], audience: ['student1', 'prof', 'student2', 'student1'], press: ['reporter1', 'photographer', 'reporter2', 'reporter1'], builders: ['worker1', 'worker2', 'worker1'], eastfolk: ['eman', 'ewoman', 'echild'], guards: ['spearman', 'swordsman', 'crossed', 'spearman'], raiders: ['raider1', 'raider2', 'raider3', 'raider1', 'raider2'], folk: ['woman1', 'farmer', 'oldman', 'woman2', 'child'], legion: ['legionary', 'legionary', 'centurion'], gauls: ['gaul', { ...people.gaul, col: '#3f6f8a', check: '#2a5068', hair: '#8a4f24', mous: '#7a4420' }, { ...people.gaul, col: '#b5863a', check: '#8f6a28', gear: 'ghelm', itemF: 'lsword' }] };
// script name -> person, so the right mouth moves. 'h:' means on horseback
const speaks = { GUARD: 'guard', RIDER: 'h:rider', ELDER: 'elder' };
window.CAST = { people, armies, speaks };
})();
