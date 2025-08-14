import localforage from 'localforage';

export async function saveData(key, data) {
  return localforage.setItem(key, data);
}

export async function loadData(key) {
  return localforage.getItem(key);
}
