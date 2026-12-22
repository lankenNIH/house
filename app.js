const storageKey = 'finish-studio:v1';
const combinationsKey = 'finish-studio:combinations:v1';
const ui = Object.fromEntries([
  'surfaces', 'hotspots', 'palette-title', 'selection-info', 'swatches', 'product-link',
  'compare', 'markers', 'reset', 'room', 'view-label', 'scene-status', 'stage',
  'open-save', 'open-saved', 'combinations', 'close-combinations', 'combination-form',
  'combination-name', 'combination-status', 'combinations-empty', 'combination-list',
].map(id => [id, document.getElementById(id)]));

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function finishIndex(surface, name) {
  return Math.max(0, surface.finishes.findIndex(finish => finish.name === name));
}

const saved = readStorage(storageKey, {});
const selections = Object.fromEntries(surfaces.map(surface => [
  surface.id, finishIndex(surface, saved[surface.id]),
]));
let active = surfaces[0];
let original = false;
let markers = true;
let preview;
const controls = new Map();
const hotspotButtons = new Map();

function selectedFinishes() {
  return Object.fromEntries(surfaces.map(surface => [
    surface.id, surface.finishes[selections[surface.id]].name,
  ]));
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(selectedFinishes()));
  } catch {
    // Selections remain available for the life of the page.
  }
}

function button(className, label, onClick) {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = className;
  element.setAttribute('aria-label', label);
  element.addEventListener('click', onClick);
  return element;
}

function span(className, text) {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = text;
  return element;
}

function readCombinations() {
  const entries = readStorage(combinationsKey, []);
  if (!Array.isArray(entries)) return [];
  return entries.filter(entry => entry && typeof entry.name === 'string' && entry.finishes);
}

function writeCombinations(entries) {
  try {
    localStorage.setItem(combinationsKey, JSON.stringify(entries));
  } catch {
    ui['combination-status'].textContent = 'Browser storage is unavailable or full. The saved list could not be updated.';
    return false;
  }
  renderCombinations(entries);
  return true;
}

function renderCombinations(entries = readCombinations()) {
  ui['open-saved'].textContent = entries.length ? `Saved combinations (${entries.length})` : 'Saved combinations';
  ui['combinations-empty'].hidden = entries.length > 0;
  ui['combination-list'].replaceChildren(...entries.map(entry => {
    const item = document.createElement('li');
    item.className = 'combination-item';
    const title = document.createElement('strong');
    title.textContent = entry.name;
    const colors = document.createElement('div');
    colors.className = 'combination-colors';
    const labels = surfaces.map(surface => {
      const finish = surface.finishes[finishIndex(surface, entry.finishes[surface.id])];
      const label = `${surface.name} — ${finish.name}`;
      const color = span('', '');
      color.style.backgroundColor = finish.hex;
      color.title = label;
      colors.append(color);
      return label;
    });
    colors.setAttribute('role', 'img');
    colors.setAttribute('aria-label', labels.join(', '));

    const actions = document.createElement('div');
    actions.className = 'combination-actions';
    const load = button('button button-outline', `Load ${entry.name}`, () => {
      for (const surface of surfaces) {
        selections[surface.id] = finishIndex(surface, entry.finishes[surface.id]);
      }
      original = false;
      updateControls();
      renderRoom();
      save();
      ui.combinations.close();
    });
    load.textContent = 'Load';
    const remove = button('button button-subtle', `Remove ${entry.name}`, () => {
      if (!window.confirm(`Remove the saved combination “${entry.name}”?`)) return;
      const remaining = readCombinations().filter(savedEntry => savedEntry.name !== entry.name);
      if (writeCombinations(remaining)) {
        ui['combination-status'].textContent = `Removed “${entry.name}”.`;
        ui['close-combinations'].focus();
      }
    });
    remove.textContent = 'Remove';
    actions.append(load, remove);
    item.append(title, colors, actions);
    return item;
  }));
}

function openCombinations(focusTarget) {
  ui['combination-status'].textContent = '';
  renderCombinations();
  ui.combinations.showModal();
  focusTarget.focus();
}

ui['open-save'].addEventListener('click', () => openCombinations(ui['combination-name']));
ui['open-saved'].addEventListener('click', () => openCombinations(ui['close-combinations']));
ui['combination-form'].addEventListener('submit', event => {
  event.preventDefault();
  const name = ui['combination-name'].value.trim();
  const entries = readCombinations();
  if (!name) {
    ui['combination-status'].textContent = 'Enter a name for this combination.';
  } else if (entries.some(entry => entry.name.toLowerCase() === name.toLowerCase())) {
    ui['combination-status'].textContent = 'That name is already in use. Choose a different name.';
  } else if (writeCombinations([{ name, finishes: selectedFinishes() }, ...entries])) {
    ui['combination-form'].reset();
    ui['combination-status'].textContent = `Saved “${name}” in this browser.`;
  }
});
window.addEventListener('storage', event => {
  if (event.key === combinationsKey || event.key === null) renderCombinations();
});
renderCombinations();

function activate(surface, fromMarker) {
  active = surface;
  updateControls(true);
  if (fromMarker && window.matchMedia('(max-width: 880px)').matches) {
    ui['palette-title'].scrollIntoView({ block: 'end' });
  }
}

surfaces.forEach((surface, index) => {
  const number = index + 1;
  const control = button('surface', surface.name, () => activate(surface, false));
  const finish = span('surface-finish', '');
  const numberLabel = span('surface-number', number);
  numberLabel.setAttribute('aria-hidden', 'true');
  control.append(numberLabel, span('surface-name', surface.name), finish);
  controls.set(surface.id, { control, finish });
  ui.surfaces.append(control);

  const marker = button('hotspot', `Select ${surface.name.toLowerCase()}`, () => activate(surface, true));
  marker.textContent = number;
  marker.title = surface.name;
  marker.style.left = `${surface.marker[0] / roomWidth * 100}%`;
  marker.style.top = `${surface.marker[1] / roomHeight * 100}%`;
  hotspotButtons.set(surface.id, marker);
  ui.hotspots.append(marker);
});

function updateControls(rebuildSwatches = false) {
  for (const surface of surfaces) {
    const isActive = surface === active;
    const selected = surface.finishes[selections[surface.id]];
    const { control, finish } = controls.get(surface.id);
    control.setAttribute('aria-pressed', isActive);
    control.setAttribute('aria-label', `${surface.name}, ${selected.name}`);
    hotspotButtons.get(surface.id).setAttribute('aria-pressed', isActive);
    finish.textContent = selected.name;
  }

  const current = active.finishes[selections[active.id]];
  ui['palette-title'].textContent = active.name;
  const finishLabel = current.product ? `Evergrain ${current.name}` : current.name;
  ui['selection-info'].textContent = current.detail ? `${finishLabel} · ${current.detail}` : finishLabel;
  ui['product-link'].hidden = !current.product;
  if (current.product) {
    ui['product-link'].href = `https://www.homedepot.com/p/${current.product}`;
    ui['product-link'].textContent = `View ${current.name} at Home Depot ↗`;
  }

  if (rebuildSwatches) {
    ui.swatches.replaceChildren(...active.finishes.map((finish, index) => {
      const swatch = button('swatch', finish.name, () => {
        selections[active.id] = index;
        original = false;
        updateControls();
        renderRoom();
        save();
      });
      swatch.title = finish.name;
      swatch.style.setProperty('--swatch', finish.hex);
      if (finish.texture) swatch.dataset.texture = finish.texture;
      if (finish.product) {
        swatch.style.setProperty('--sample', `url("assets/hardwood/${finish.product}.jpg")`);
      }
      return swatch;
    }));
  }

  Array.from(ui.swatches.children).forEach((swatch, index) => {
    swatch.setAttribute('aria-pressed', index === selections[active.id]);
  });
}

function renderRoom() {
  ui.compare.setAttribute('aria-pressed', original);
  ui.compare.textContent = original ? 'Back to selections' : 'Compare with original';
  ui['view-label'].textContent = original ? 'Original finishes' : 'Selected finishes';
  if (!preview) return;
  const finishes = Object.fromEntries(surfaces.map(surface => [
    surface.id, surface.finishes[selections[surface.id]],
  ]));
  preview.render(finishes, original);
}

ui.compare.addEventListener('click', () => {
  original = !original;
  renderRoom();
});

ui.markers.addEventListener('click', () => {
  markers = !markers;
  ui.markers.setAttribute('aria-pressed', markers);
  ui.hotspots.hidden = !markers;
});

ui.reset.addEventListener('click', () => {
  for (const id of Object.keys(selections)) selections[id] = 0;
  original = false;
  updateControls();
  renderRoom();
  save();
});

updateControls(true);
ui.compare.disabled = true;
ui.markers.disabled = true;
ui.hotspots.hidden = true;

const image = new Image();
image.onload = () => {
  try {
    preview = new RoomPreview(ui.room, image);
    renderRoom();
    ui['scene-status'].hidden = true;
    ui.compare.disabled = false;
    ui.markers.disabled = false;
    ui.hotspots.hidden = false;
    ui.stage.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
  } catch (error) {
    console.error(error);
    ui['scene-status'].textContent = 'The interactive room preview could not load.';
  } finally {
    ui.stage.setAttribute('aria-busy', 'false');
  }
};
image.onerror = () => {
  ui['scene-status'].textContent = 'The room image could not load.';
  ui.stage.setAttribute('aria-busy', 'false');
};
image.src = roomImage;
