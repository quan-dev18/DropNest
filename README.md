# DropNest

<p align="center">
  <b>Chia sẻ file nhanh trong mạng nội bộ • Fast local file sharing</b>
</p>

<p align="center">
  <img src="docs/screenshot.png" alt="DropNest screenshot" width="900" />
</p>

DropNest là một ứng dụng chia sẻ file nhẹ, chạy ngay trong mạng nội bộ (LAN). Bạn có thể mở app, quét mã QR bằng điện thoại hoặc thiết bị khác, rồi gửi/nhận file qua giao diện web đẹp mắt — không cần cài thêm app trên thiết bị nhận.

DropNest is a lightweight local-network file sharing app. Launch the app, scan the QR code from another device, and upload/download files through a clean web UI — no extra app needed on the receiving device.

## Highlights / Tính năng

- **Native desktop app (Rust)** — không dùng Electron, nhẹ và tiết kiệm RAM.
- **One-click installer** — có bản cài đặt Windows, cài xong mở là dùng.
- **QR connect** — quét QR để mở ngay, không cần nhập IP.
- **Preview** — xem trước ảnh, video, audio, PDF trực tiếp trong trình duyệt.
- **Bilingual UI** — hỗ trợ Tiếng Việt / English (chuyển ngay trên giao diện).
- **Simple sharing** — kéo/chọn nhiều file để tải lên, tải xuống nhanh.
- **Local-first** — file nằm trong thư mục shared_files trên máy bạn.

## Download / Tải xuống

Tải bản phát hành mới nhất tại trang **Releases**:

- DropNest-Setup-1.0.0.exe — bản cài đặt Windows (khuyến nghị)
- DropNest.exe — bản chạy trực tiếp (portable)

> Releases: https://github.com/quan-dev18/DropNest/releases

## How it works / Cách dùng

1. Mở **DropNest** trên máy tính (Windows).
2. App sẽ tự mở giao diện web và hiển thị **mã QR + link**.
3. Các thiết bị khác (cùng Wi-Fi/LAN) quét QR hoặc mở link để truy cập.
4. Tải file lên/xuống trực tiếp. File được lưu tại thư mục shared_files.

### Python quick run (optional / tuỳ chọn)

Nếu bạn muốn chạy bản Python:

`ash
pip install flask
python server.py
`

Sau đó mở địa chỉ được in ra (ví dụ http://<LAN-IP>:5000).

## Build from source / Tự build

Yêu cầu: Rust (stable).

`ash
cd launcher
cargo build --release
`

File chạy sẽ nằm ở launcher/target/release/dropnest.exe (hoặc target tương ứng).

Build installer (Windows, cần NSIS):

`ash
makensis installer/dropnest.nsi
`

## Project structure / Cấu trúc

`	ext
.
├── launcher/            # Ứng dụng desktop Rust (native, no Electron)
├── web/                 # Giao diện web (HTML/CSS/JS, VI/EN)
├── server.py            # Bản chạy nhanh bằng Python (Flask)
├── installer/           # Script đóng gói installer (NSIS)
├── docs/                # Ảnh chụp màn hình / tài liệu
├── shared_files/        # Thư mục chứa file chia sẻ (runtime)
└── qrcode.min.js        # Thư viện tạo QR (offline cho UI)
`

## Security note / Lưu ý bảo mật

DropNest được thiết kế cho **mạng nội bộ tin cậy**. Không đặt app trực tiếp lên Internet công cộng. Nếu Windows Firewall hỏi, chỉ cho phép khi bạn đang ở mạng tin cậy.

## Contributing / Đóng góp

Mọi đóng góp đều được chào đón! Hãy xem [CONTRIBUTING.md](CONTRIBUTING.md).

- Báo lỗi / đề xuất tính năng: mở Issue
- Đóng góp code: tạo Pull Request

## License / Bản quyền

Mã nguồn mở theo giấy phép [MIT](LICENSE).

Copyright (c) 2026 **QuanNhuTa**.
