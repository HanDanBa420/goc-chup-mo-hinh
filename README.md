# Góc chụp mô hình

Dựng thử cách đặt đèn, phông nền và máy ảnh để chụp mô hình (Gundam, figure) trước khi chụp thật. Đổi vị trí đèn là thấy ngay ảnh chụp ra trông thế nào.

![Giao diện](giao_dien.jpg)

**Mở dùng ngay, máy tính hay điện thoại đều được: https://handanba420.github.io/goc-chup-mo-hinh/**

## Tải về máy tính

1. Bấm nút xanh **Code**, chọn **Download ZIP**, rồi giải nén.
2. Nhấp đúp **`goc_chup_may_tinh.html`**. Mở bằng Chrome, Edge, Firefox hay Brave đều được, không cần cài gì, không cần mạng.

## Cài app trên điện thoại Android

1. Mở trang này trên điện thoại, vào mục [Releases](../../releases/latest), tải file `goc_chup_cong_khai.apk`.
2. Mở file vừa tải. Máy hỏi thì cho phép cài ứng dụng từ nguồn này.

Cần Android 10 trở lên. Không muốn cài thì chép `goc_chup_dien_thoai.html` vào điện thoại rồi mở bằng Chrome.

## Có gì trong đó

- Nhiều thế đèn cho 1 đèn, 2 đèn và nhiều đèn, có khoảng cách và góc đặt cụ thể
- Nhiều phông nền, kèm cách thay khi không có softbox hay phông giấy
- Giải thích từng đèn làm gì, đặt sao cho đúng
- Gợi ý chụp đẹp hơn, có nút sửa giúp
- Bài tập chụp 7 ngày, khung ngắm chụp ngay trong app

Ảnh bạn chụp chỉ nằm trong máy bạn. Mục nối điện thoại với máy tính chỉ dùng được khi có [Xưởng edit mô hình](https://github.com/HanDanBa420/anh-mo-hinh).

## Cho người muốn sửa

Mã nguồn ở thư mục `_tools`. Sửa `goc_chup_3d.html` hoặc các file `goc_chup_dt_*`, rồi chạy `python _tools/tao_ban_dt.py` để tạo lại bản điện thoại. Đóng app bằng `python _tools/tao_apk.py --cong_khai`, cần tự có JDK và Android build-tools đặt ở `_tools/_android`.
