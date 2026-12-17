"""Cắt nhỏ dữ liệu khoá Big Data BKACAD (Bách Khoa) để dùng trên web.

Chạy: python scripts/make_bkacad_samples.py <thư mục Course_VNA2_2026>
Kết quả ghi vào public/datasets/. Seed cố định để kết quả lặp lại được.
"""
import sys
from pathlib import Path
import pandas as pd

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "public" / "datasets"
SEED = 2026

# 1) Tuần 5: khảo sát hành khách có lỗi thật (Module 5). Giữ mọi dòng lỗi + mẫu ngẫu nhiên.
s = pd.read_csv(SRC / "Module5/ThucHanh/Data/Data_PassengerSurvey.csv")
cols = ["Code", "Gender", "Customer Type", "Age", "Type of Travel", "Class", "Flight Distance",
        "Departure Delay in Minutes", "Arrival Delay in Minutes", "Inflight wifi service",
        "Seat comfort", "Cleanliness", "satisfaction"]
loi = (s["Gender"].isin(["M", "F"]) | s["satisfaction"].isin(["SATISFIED", "NEUTRAL OR DISSATISFIED"])
       | s["satisfaction"].isna() | (s["Age"] > 100) | (s["Departure Delay in Minutes"] < 0)
       | s.duplicated(keep=False))
khac = s[~loi].sample(2000 - loi.sum(), random_state=SEED)
ks = pd.concat([s[loi], khac]).sample(frac=1, random_state=SEED)[cols]
for c in ["Inflight wifi service", "Seat comfort", "Cleanliness"]:
    ks[c] = ks[c].astype("Int64")
ks.to_csv(OUT / "khao_sat_hanh_khach.csv", index=False)

# 2) Tuần 5: ghép 2 nguồn (Module 4). Thông tin hành khách + đánh giá 3 tháng đầu năm.
pax = pd.read_csv(SRC / "Module4/CaseStudy1/Data/Data_Passenger_Airlines.csv")
fb = pd.read_excel(SRC / "Module4/CaseStudy1/Data/Data_Feedback_Month.xlsx", sheet_name=["1", "2", "3"])
fcols = ["Code", "Inflight wifi service", "Seat comfort", "Cleanliness", "satisfaction"]
thang = {k: v.sample(120, random_state=SEED + int(k))[fcols] for k, v in fb.items()}
codes = pd.concat(thang.values())["Code"]
p = pax[pax["Code"].isin(codes)].drop_duplicates("Code")
p = p.drop(p.sample(4, random_state=SEED).index)          # 4 khách không có thông tin: dòng mồ côi
dup = p.sample(1, random_state=SEED + 9)                   # 1 mã khách bị nhập 2 lần: gây fan-out
p = pd.concat([p, dup]).sample(frac=1, random_state=SEED)
p.drop(columns=["Departure Delay in Minutes"]).to_csv(OUT / "hk_thong_tin.csv", index=False)
for k, v in thang.items():
    v.to_csv(OUT / f"hk_danh_gia_t{int(k)}.csv", index=False)

# 3) Tuần 9: Bank Marketing (Module 3). Mẫu ngẫu nhiên 8.000 khách, bỏ cột id, marital, education.
b = pd.read_csv(SRC / "Module3/Project2_BankMarketing_Analysis/Data/Data_Bank_Marketing.csv")
b = b.drop(columns=["id", "marital", "education"]).sample(8000, random_state=SEED)
b.to_csv(OUT / "bank_marketing.csv", index=False)


# 4) Tuần 8: Telco Churn (Capstone, case 2). Giữ nguyên 7.043 khách, bỏ mã khách.
c = pd.read_excel(SRC / "Captone_Project/Case_Study_2/Data/Data_Customer.xlsx")
c.drop(columns=["CustomerID"]).to_csv(OUT / "telco_churn.csv", index=False)

# 5) Tuần 11, 14: giao dịch một cây ATM ở Việt Nam theo ngày, 2015–2025 (Module 8).
a = pd.read_csv(SRC / "Module8/Project1_TimeSeriesData/Data/ATM_Vietnam_2015_2025_VND.csv")
a.columns = ["ngay", "so_lan_rut", "tien_the_noi_mang", "tien_the_lien_ngan_hang", "tong_tien"]
for col in ["tien_the_noi_mang", "tien_the_lien_ngan_hang", "tong_tien"]:
    a[col] = (a[col] / 1e6).round(2)          # đổi sang triệu đồng cho dễ đọc
a.to_csv(OUT / "atm_viet_nam.csv", index=False)
print("Xong đợt 2")
