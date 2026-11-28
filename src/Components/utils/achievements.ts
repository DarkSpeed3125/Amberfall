const STORAGE_KEY = "amberfall-achievements";

export function getAchievements(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function unlockAchievement(id: string): void {
  const achievements = getAchievements();

  if (!achievements.includes(id)) {
    achievements.push(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(achievements));
  }
}

export function hasAchievement(id: string): boolean {
  return getAchievements().includes(id);
}