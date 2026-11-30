// Đếm thời gian học thật trên trang tuần (không phải số phút đọc dự kiến), lưu theo ngày
// giờ địa phương trong localStorage. Chỉ đếm khi tab đang hiện và người học có thao tác
// trong 120 giây gần nhất; nhiều tab cùng mở chỉ tab đang hiện được đếm.
const KEY = 'data-lms:activity:v1';
const IDLE_MS = 120_000;
const TICK_MS = 15_000;
export const DEFAULT_GOAL = 20;

export type Activity = { goal: number; days: Record<string, { s: number; goal: number }> };

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function loadActivity(): Activity {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const a = JSON.parse(raw);
      return { goal: a.goal || DEFAULT_GOAL, days: a.days || {} };
    }
  } catch {}
  return { goal: DEFAULT_GOAL, days: {} };
}

function save(a: Activity) {
  try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {}
}

export function setGoal(min: number) {
  const a = loadActivity();
  a.goal = Math.max(5, Math.min(180, Math.round(min)));
  const t = a.days[dayKey()];
  if (t) t.goal = a.goal; // đổi mục tiêu chỉ áp cho hôm nay trở đi, không đổi các ngày đã qua
  save(a);
}

export const minutesOn = (a: Activity, key: string) => Math.floor((a.days[key]?.s || 0) / 60);
export const goalOn = (a: Activity, key: string) => a.days[key]?.goal || a.goal;
export const metOn = (a: Activity, key: string) => minutesOn(a, key) >= goalOn(a, key);

// Chuỗi ngày liên tiếp đạt mục tiêu. Hôm nay chưa đạt thì chưa làm mất chuỗi.
export function streak(a: Activity, now = new Date()): number {
  const d = new Date(now);
  if (!metOn(a, dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (metOn(a, dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function startTracking() {
  let lastInput = Date.now();
  let last = Date.now();
  const bump = () => { lastInput = Date.now(); };
  for (const ev of ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart']) window.addEventListener(ev, bump, { passive: true });
  const flush = () => {
    const now = Date.now();
    const dt = now - last;
    last = now;
    if (document.visibilityState !== 'visible' || now - lastInput > IDLE_MS) return;
    const a = loadActivity();
    const k = dayKey();
    const day = a.days[k] || { s: 0, goal: a.goal };
    day.s += Math.min(dt, TICK_MS * 2) / 1000;
    a.days[k] = day;
    save(a);
  };
  setInterval(flush, TICK_MS);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
    else { last = Date.now(); lastInput = Date.now(); }
  });
}
