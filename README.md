# DropNest

<p align="center">
  <b>Fast file sharing over your local network • No internet required</b>
</p>

<p align="center">
  <img width="1216" height="915" alt="image" src="https://github.com/user-attachments/assets/128f3804-5ab5-4c98-ac7b-d9bfe54ada42" />
</p>

DropNest is a lightweight local-network file-sharing application. Simply launch the app, scan the QR code with your phone or another device, and upload or download files through a clean, modern web interface — no additional app installation required on the receiving device.

## Highlights / Features

- **Native desktop app (Rust)** — No Electron, lightweight, and memory-efficient.
- **One-click installer** — Available as a Windows installer. Install it and launch the app to get started.
- **QR code connection** — Scan the QR code to connect instantly without manually entering an IP address.
- **File previews** — Preview images, videos, audio files, and PDFs directly in your browser.
- **Bilingual UI** — Supports Vietnamese and English, with instant language switching.
- **Simple file sharing** — Drag and drop or select multiple files for fast uploads and downloads.
- **Local-first** — All shared files are stored locally in the `shared_files` directory on your computer.

## Download

Download the latest release from the **Releases** page:

- `DropNest-Setup-1.0.0.exe` — Windows installer (recommended).
- `DropNest.exe` — Portable version (no installation required).

**Releases:** https://github.com/quan-dev18/DropNest/releases

## How It Works

1. Launch **DropNest** on your Windows computer.
2. The application automatically opens the web interface and displays a QR code and connection link.
3. Other devices connected to the same Wi-Fi network or LAN can scan the QR code or open the link to connect.
4. Upload and download files directly through the browser.

All shared files are stored in the `shared_files` directory on your computer.

### Python Quick Start (Optional)

If you prefer to run the Python version:

```bash
pip install flask
python server.py
```

Then open the address displayed in your terminal (for example, `http://<LAN-IP>:5000`).

## Build from Source

**Requirements:** Rust (stable).

Build the native desktop application:

```bash
cd launcher
cargo build --release
```

The executable will be generated at:

```text
launcher/target/release/dropnest.exe
```

(or the corresponding `target` directory for your platform).

### Build the Windows Installer

**Requirements:** NSIS.

```bash
makensis installer/dropnest.nsi
```

## Project Structure

```text
.
├── launcher/            # Native Rust desktop application (no Electron)
├── web/                 # Web interface (HTML/CSS/JS, VI/EN)
├── server.py            # Python-based quick-start version (Flask)
├── installer/           # Installer packaging scripts (NSIS)
├── docs/                # Screenshots and documentation
├── shared_files/        # Directory for shared files (runtime)
└── qrcode.min.js        # QR code generation library (offline UI support)
```

## Security Notice

DropNest is designed for use within **trusted local networks**.

- Do not expose the application directly to the public internet.
- If Windows Firewall prompts you for permission, only allow network access when connected to a trusted network.

## Contributing

Contributions are always welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before contributing.

- **Bug reports and feature requests:** Open an Issue.
- **Code contributions:** Submit a Pull Request.

## License

This project is open-source software licensed under the [MIT License](LICENSE).

Copyright (c) 2026 **QuanNhuTa**.
