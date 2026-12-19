
const HISTORY_KEY = "fileguard_history";

export const getHistory = () => {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch (error) {
    console.error("Error reading history:", error);
    return [];
  }
};

export const saveToHistory = (file, hash) => {
  const history = getHistory();

  const newEntry = {
    id: crypto.randomUUID(),
    fileName: file.name,
    fileSize: file.size,
    fileType: file.type || "Unknown file type",
    hash: hash,
    date: new Date().toISOString()
  };

  const updatedHistory = [newEntry, ...history];

  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));

  return updatedHistory;
};

export const deleteHistoryEntry = (id) => {
  const history = getHistory();
  const updatedHistory = history.filter(entry => entry.id !== id);

  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));

  return updatedHistory;
};

export const clearHistory = () => {
  localStorage.removeItem(HISTORY_KEY);
};
