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
  { file: 'khao_sat_hanh_khach.csv', name: 'Khảo sát hành khách (có lỗi thật)', weeks: 'Tuần 5',
    about: '2.000 phiếu khảo sát hài lòng của hành khách một hãng bay: hạng vé, tuổi, số phút trễ chuyến, điểm 0–5 cho wifi, ghế ngồi, vệ sinh, và mức hài lòng chung. Giữ nguyên các lỗi để tập làm sạch.',
    grain: 'Một dòng là một phiếu khảo sát của một hành khách.', source: 'Khoá Phân tích dữ liệu lớn (Big Data) của BKACAD, Bách Khoa, 2026; cắt nhỏ bằng scripts/make_bkacad_samples.py. Gốc: bộ Airline Passenger Satisfaction công khai.' },
  { file: 'hk_thong_tin.csv', name: 'Thông tin hành khách', weeks: 'Tuần 5',
    about: 'Thông tin của các hành khách đã trả lời khảo sát quý 1: giới tính, loại khách, tuổi, mục đích chuyến đi, hạng vé, quãng đường, số phút trễ khi đến. Dùng để ghép với 3 file đánh giá theo tháng.',
    grain: 'Một dòng là một hành khách (có cài 1 mã khách bị nhập 2 lần).', source: 'Khoá Phân tích dữ liệu lớn (Big Data) của BKACAD, Bách Khoa, 2026; cắt nhỏ bằng scripts/make_bkacad_samples.py.' },
  { file: 'hk_danh_gia_t1.csv', name: 'Đánh giá dịch vụ tháng 1 (và tháng 2, 3)', weeks: 'Tuần 5',
    about: 'Phiếu đánh giá dịch vụ bay theo tháng, mỗi tháng một file: hk_danh_gia_t1.csv, hk_danh_gia_t2.csv, hk_danh_gia_t3.csv, cùng cấu trúc.',
    grain: 'Một dòng là một phiếu đánh giá, nối với thông tin hành khách qua cột Code.', source: 'Khoá Phân tích dữ liệu lớn (Big Data) của BKACAD, Bách Khoa, 2026; cắt nhỏ bằng scripts/make_bkacad_samples.py.' },
  { file: 'bank_marketing.csv', name: 'Bank Marketing', weeks: 'Tuần 9',
    about: 'Mẫu ngẫu nhiên 8.000 khách trong chiến dịch gọi điện mời mở sổ tiết kiệm của một ngân hàng: tuổi, nghề, số dư, khoản vay, kênh liên lạc, tháng gọi, số lần gọi và kết quả.',
    grain: 'Một dòng là một khách hàng được gọi trong chiến dịch.', source: 'Khoá Phân tích dữ liệu lớn (Big Data) của BKACAD, Bách Khoa, 2026; cắt nhỏ bằng scripts/make_bkacad_samples.py. Gốc: bộ Bank Marketing của UCI (Moro và cộng sự, 2014).' },
  { file: 'telco_churn.csv', name: 'Telco Churn', weeks: 'Tuần 8',
    about: '7.043 khách của một công ty viễn thông: giới tính, nhóm tuổi, số tháng gắn bó, dịch vụ điện thoại và Internet, loại hợp đồng, cách thanh toán, cước tháng, và đã rời bỏ hay chưa (Churn).',
    grain: 'Một dòng là một khách hàng.', source: 'Khoá Phân tích dữ liệu lớn (Big Data) của BKACAD, Bách Khoa, 2026; cắt nhỏ bằng scripts/make_bkacad_samples.py. Gốc: bộ Telco Customer Churn mẫu của IBM.' },
  { file: 'atm_viet_nam.csv', name: 'ATM Việt Nam theo ngày', weeks: 'Tuần 0, 11, 14',
    about: 'Giao dịch rút tiền của một cây ATM ở Việt Nam mỗi ngày, 2015–2025: số lần rút, tiền rút bằng thẻ nội mạng, thẻ liên ngân hàng và tổng tiền (triệu đồng).',
    grain: 'Một dòng là một ngày.', source: 'Khoá Phân tích dữ liệu lớn (Big Data) của BKACAD, Bách Khoa, 2026; cắt nhỏ bằng scripts/make_bkacad_samples.py.' },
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
