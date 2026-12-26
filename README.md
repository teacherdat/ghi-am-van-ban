# Ghi âm máy tính thành văn bản

Mở trang: https://teacherdat.github.io/ghi-am-van-ban/ (dùng Edge, Chrome hoặc Cốc Cốc).

Thu âm thanh máy tính phát ra (YouTube, Zoom, video…) và chuyển thành chữ ngay trên máy, bằng Whisper/PhoWhisper chạy trong trình duyệt. Âm thanh không bị gửi lên mạng.

Mỗi lần cập nhật: sửa `index.html`, tăng `APP_BUILD` trong trang và `build` trong `version.json`.

## Tự học thuyết trình thạc sĩ

Mở trang: https://teacherdat.github.io/ghi-am-van-ban/thuyet-trinh/

Đưa bài thuyết trình (.docx/.txt) vào, chia bài học theo số phút mỗi ngày, ghi âm lúc trả bài, so với bài để chỉ ra chỗ đọc sai (dấu, phụ âm đầu l/n s/x tr/ch, âm cuối n/ng t/c), xuất file Word ghi chú lỗi. Nhận dạng bằng PhoWhisper/Whisper chạy trong trình duyệt.

Mỗi lần cập nhật: sửa `thuyet-trinh/index.html`, tăng `APP_BUILD` và `build` trong `thuyet-trinh/version.json`.

## Sổ calo (app cho iPhone)

Mở trang: https://teacherdat.github.io/ghi-am-van-ban/so-calo/ (trên iPhone dùng Safari, rồi Chia sẻ → Thêm vào MH chính).

Chụp món ăn, app đoán món và tính calo ngay trên máy, không cần mạng sau lần tải đầu. Số liệu nằm trên máy người dùng.

- Mỗi lần cập nhật: sửa `so-calo/index.html`, tăng `APP_BUILD` trong trang và `BUILD` trong `so-calo/sw.js` (cùng một số).
- Danh sách món và calo: `so-calo/may/mon.json` (cùng thứ tự với `mon.bin`: 155 vectơ int8 dài 768, rồi 155 hệ số và 155 độ lệch float32).
- Nhận ảnh: SigLIP 2 base patch16-224, bản ONNX 4-bit của onnx-community (Apache 2.0), cắt thành 8 phần trong `may/model/`. Chạy bằng ONNX Runtime Web 1.31.1 (MIT).
- Vectơ món được chỉnh thêm bằng trung bình đặc trưng của bộ ảnh `TuyenTrungLe/vietnamese_food_images` trên Hugging Face; không có ảnh nào nằm trong kho này.
