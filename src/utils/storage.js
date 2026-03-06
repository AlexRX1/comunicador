export const save = (key, data) =>
  localStorage.setItem(key, JSON.stringify(data));

export const load = (key, defaultValue) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};