# Ô góp ý cho Tổ trưởng (bản dev)

Ô góp ý chỉ hiện trên **bản xem thử** (preview) của Cloudflare Pages, không bao giờ hiện ở bản chính `data-lms.pages.dev`.
Mỗi góp ý thành một issue GitHub có nhãn `gop-y`. Claude đọc issue, hỏi lại nếu chưa rõ, sửa nội dung trong PR,
rồi trả lời "Đã sửa: … (PR #N)" và đóng issue. Trang bài học hiện lại toàn bộ trao đổi đó.

## Bật lên (Hoang làm một lần)

1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
   - Repository access: **Only select repositories** → `Data-LMS`.
   - Permissions → Repository permissions → **Issues: Read and write**. Không cần quyền nào khác.
   - Hạn dùng: 90 ngày (nhắc gia hạn khi hết).
2. Cloudflare → Workers & Pages → `data-lms` → Settings → Variables and Secrets → **Preview** environment →
   Add → Type **Secret**, tên `GITHUB_TOKEN`, dán token. (Chỉ thêm ở Preview, không thêm ở Production.)
3. Deploy lại bản xem thử (đẩy một commit bất kỳ lên nhánh, hoặc Retry deployment).

Không lưu token ở đâu khác. Nếu cần giữ bản sao trên máy, chỉ để trong `D:\VNA\Data LMS\` (thư mục đã gitignore).

## Tổ trưởng dùng thế nào

Mở bản dev, mở trang bài học cần góp ý, kéo xuống ô **"Góp ý cho trang này"** (hoặc bấm nút nổi **💬 Góp ý**), ghi tên và nội dung rồi gửi.
Mỗi trang chỉ hiện góp ý của chính trang đó. Mục lục ghi số góp ý bên cạnh từng trang. Góp ý luôn hiện, kể cả khi đã xử lý.
Phần trả lời nằm trong nút **Xem trả lời**; bấm ra ngoài hoặc phím Esc thì tự đóng.
Trạng thái: *Chờ Claude xử lý* → *Claude đã trả lời, chờ anh/chị xem* (khi Claude hỏi lại hoặc giải thích) → *Đã xử lý*.

Dấu ẩn đầu issue `<!-- gop-y page=tuan-01 block=c-semi name=... -->` quyết định góp ý hiện ở đâu: `page` là tuần, `block` là mã trang
(phần sau dấu # trên địa chỉ, bỏ dấu, tối đa 40 ký tự). `block` rỗng, hoặc trang không còn tồn tại, thì góp ý hiện ở trang đầu tuần.
