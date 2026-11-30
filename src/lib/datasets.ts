// Danh mục các bộ dữ liệu dùng trong khoá học (file nằm trong public/datasets/).
// Ô Python trên web đã nạp sẵn các file này, đọc bằng pd.read_csv("<tên file>").
import fs from 'node:fs';
import path from 'node:path';

export type Dataset = { file: string; name: string; weeks: string; about: string; grain: string; source: string };

export const DATASETS: Dataset[] = [
  { file: 'superstore_sample.csv', name: 'Superstore (mẫu)', weeks: 'Tuần 1–16, bộ dữ liệu chính',
    about: 'Dữ liệu bán hàng của một chuỗi bán lẻ văn phòng phẩm, nội thất và thiết bị công nghệ, 2023–2025.',
    grain: 'Một dòng là một sản phẩm trong một đơn hàng (một đơn có thể có nhiều dòng).',
    source: 'Dữ liệu giả lập theo cấu trúc bộ Sample Superstore quen thuộc, tạo bằng scripts/make_sample_superstore.py. Có cài sẵn vài lỗi chất lượng dữ liệu để dùng ở Tuần 5.' },
  { file: 'titanic.csv', name: 'Titanic', weeks: 'Tuần 9',
    about: 'Hành khách tàu Titanic (1912): hạng vé, giới tính, tuổi, giá vé, sống sót hay không.',
    grain: 'Một dòng là một hành khách.', source: 'Bộ dữ liệu công khai, phiên bản của thư viện seaborn.' },
  { file: 'airpassengers.csv', name: 'AirPassengers', weeks: 'Tuần 14',
    about: 'Số hành khách hàng không quốc tế theo tháng, 1949–1960 (nghìn người).',
    grain: 'Một dòng là một tháng.', source: 'Bộ dữ liệu kinh điển Box & Jenkins, công khai.' },
  { file: 'winequality_red.csv', name: 'Wine Quality (vang đỏ)', weeks: 'Tuần 12, 13, 16',
    about: 'Chỉ số hoá học và điểm chất lượng (0–10) của các mẫu vang đỏ.',
    grain: 'Một dòng là một mẫu vang.', source: 'UCI Machine Learning Repository, công khai.' },
];

function parseLine(line: string): string[] {
  const out: string[] = []; let cur = ''; let q = false;
  for (const ch of line) {
    if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur); return out;
}

// Đọc lúc build: số dòng, tên cột và vài dòng đầu để xem trước.
export function peek(file: string, n = 5) {
  const text = fs.readFileSync(path.join(process.cwd(), 'public', 'datasets', file), 'utf8').trim();
  const lines = text.split(/\r?\n/);
  return { columns: parseLine(lines[0]), rows: lines.slice(1, 1 + n).map(parseLine), count: lines.length - 1, kb: Math.round(Buffer.byteLength(text) / 1024) };
}
