const KEY = 'omdb_favorites_v1';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(arr) {
  localStorage.setItem(KEY, JSON.stringify(arr));
}

export function isFavorite(id) {
  const list = read();
  for (let i = 0; i < list.length; i++) {
    if (list[i] === id) return true;
  }
  return false;
}

export function toggleFavorite(id) {
  const list = read();
  let foundIndex = -1;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === id) {
      foundIndex = i;
      break;
    }
  }

  if (foundIndex >= 0) {
    // remove by index (avoid Array.filter)
    list.splice(foundIndex, 1);
    write(list);
    return false;
  } else {
    list.push(id);
    write(list);
    return true;
  }
}

export function getFavorites() {
  return read();
}
