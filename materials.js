const cabinetFinishes = [
  { name: 'Room finish', hex: '#d4c6b4', original: true },
  // Representative sRGB pixels from the photographed sample faces.
  { name: 'Soft White', hex: '#e3e4e9' },
  { name: 'Slate Blue', hex: '#737a8a' },
  { name: 'Mist Blue', hex: '#dbe4eb' },
  { name: 'Gray Sage', hex: '#a6acab' },
  { name: 'Pale Sage', hex: '#dae0dd' },
  { name: 'Charcoal', hex: '#6b6f72' },
  { name: 'Natural Maple', hex: '#f7e8d3' },
  { name: 'Chestnut', hex: '#654a44' },
  { name: 'Graphite', hex: '#565250' },
  { name: 'Blonde Oak', hex: '#e5c298' },
  { name: 'Smoked Oak', hex: '#474342' },
  { name: 'Honey Oak', hex: '#b5916b' },
  { name: 'Espresso', hex: '#664634', detail: 'Dining table match' },
  { name: 'Dark Espresso Sample', hex: '#34302b' },
  { name: 'Dark Walnut', hex: '#635144' },
  { name: 'Warm White', hex: '#eeede7' },
  { name: 'Deep Olive', hex: '#62635b' },
  { name: 'Near Black', hex: '#444645' },
  { name: 'Golden Oak', hex: '#be9769' },
  { name: 'Deep Navy', hex: '#242d3c' },
  { name: 'Mocha', hex: '#645141' },
  { name: 'Toasted Oak', hex: '#8c745c' },
];

const countertopFinishes = [
  { name: 'Room finish', hex: '#e9ddcb', original: true, texture: 'stone' },
  { name: 'Warm White Quartz', hex: '#eee8da', texture: 'stone' },
  { name: 'Cool White Quartz', hex: '#e4e8e6', texture: 'stone' },
  { name: 'Sand Quartz', hex: '#c8b397', texture: 'stone' },
  { name: 'Concrete Gray', hex: '#a49f98', texture: 'stone' },
  { name: 'Soapstone Gray', hex: '#575c59', texture: 'stone' },
  { name: 'Charcoal Stone', hex: '#343236', texture: 'stone' },
];

const hardwoodFinishes = [
  { name: 'Room finish', hex: '#b38c64', original: true, texture: 'wood' },
  ...[
    ['Littleton', '#75695c', '325448483'],
    ['Quincy', '#ae825b', '325448480'],
    ['Andover', '#9c8d79', '325448481'],
    ['Newbury', '#af8a63', '325448485'],
    ['Fairhaven', '#c6b094', '325448482'],
    ['Prescott', '#846a52', '325448486'],
    ['Amherst', '#cabeae', '325448487'],
    ['Buckland', '#ab8f6f', '325448489'],
  ].map(([name, hex, product]) => ({ name, hex, product, texture: 'wood' })),
];

const surfaces = [
  { id: 'kitchen-cabinets', name: 'Kitchen cabinets', finishes: cabinetFinishes, marker: [357, 203] },
  { id: 'island-cabinets', name: 'Island cabinets', finishes: cabinetFinishes, marker: [222, 429] },
  { id: 'dining-cabinets', name: 'Dining / bar cabinets', finishes: cabinetFinishes, marker: [1006, 182] },
  { id: 'kitchen-counter', name: 'Kitchen countertop', finishes: countertopFinishes, marker: [168, 313] },
  { id: 'island-counter', name: 'Island countertop', finishes: countertopFinishes, marker: [374, 341] },
  { id: 'bar-counter', name: 'Bar countertop', finishes: countertopFinishes, marker: [1043, 364] },
  { id: 'hardwood', name: 'Hardwood flooring', finishes: hardwoodFinishes, marker: [180, 564] },
];
