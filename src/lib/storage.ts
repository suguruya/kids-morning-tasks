import type { ChildProfile, Task } from '../types';

const STORAGE_KEY = 'kids-morning-task::store';

type Store = {
  children: ChildProfile[];
};

const memoryStore: Store = { children: [] };

const defaultTasks: Array<{ title: string; icon: string }> = [
  { title: 'おきがえ', icon: '👕' },
  { title: 'みずとう', icon: '🥤' },
  { title: 'くつをはく', icon: '👟' }
];

const nowIso = () => new Date().toISOString();

const generateId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2)}-${Date.now()}`;
};

const readStore = (): Store => {
  if (typeof window === 'undefined') {
    return memoryStore;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return memoryStore;
  }

  try {
    const parsed = JSON.parse(raw) as Store;
    memoryStore.children = parsed.children;
    return parsed;
  } catch (_err) {
    return memoryStore;
  }
};

const writeStore = (store: Store) => {
  memoryStore.children = store.children;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }
};

const createDefaultTasks = (): Task[] =>
  defaultTasks.map((item, index) => ({
    id: generateId(),
    title: item.title,
    icon: item.icon,
    order: index,
    createdAt: nowIso()
  }));

export const loadOrCreateChild = (name: string, password: string): ChildProfile => {
  const store = readStore();
  const normalizedName = name.trim();
  const normalizedPassword = password.trim();
  const existing = store.children.find(
    (child) => child.name === normalizedName && child.password === normalizedPassword
  );

  if (existing) {
    return existing;
  }

  const profile: ChildProfile = {
    id: generateId(),
    name: normalizedName,
    password: normalizedPassword,
    createdAt: nowIso(),
    tasks: createDefaultTasks(),
    history: {}
  };

  const updatedStore: Store = {
    ...store,
    children: [...store.children, profile]
  };
  writeStore(updatedStore);
  return profile;
};

export const saveChildProfile = (profile: ChildProfile): ChildProfile => {
  const store = readStore();
  const nextChildren = store.children.filter((child) => child.id !== profile.id);
  nextChildren.push(profile);
  const updatedStore: Store = { children: nextChildren };
  writeStore(updatedStore);
  return profile;
};

export const clearLocalOnlyStore = () => {
  memoryStore.children = [];
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
};
