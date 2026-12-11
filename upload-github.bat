@echo off
setlocal
set REPO=Tugas-Web-Pemograman-OtoPartID-Week9

echo === Cek GitHub CLI ===
where gh >nul 2>nul
if errorlevel 1 (
  echo GitHub CLI belum terpasang.
  echo Install dulu dengan: winget install --id GitHub.cli
  echo Setelah selesai, tutup CMD ini, buka lagi, lalu jalankan file ini ulang.
  pause
  exit /b 1
)

gh auth status >nul 2>nul
if errorlevel 1 (
  echo Belum login GitHub. Ikuti langkah login berikut:
  gh auth login
)

git config user.email >nul 2>nul
if errorlevel 1 (
  echo Identitas git belum diatur. Jalankan dua perintah ini lalu ulangi:
  echo   git config --global user.name "Muhammad Fauzan Bahri"
  echo   git config --global user.email "EMAIL_AKUN_GITHUB_KAMU"
  pause
  exit /b 1
)

echo === Commit 1: backend NestJS ===
git init
git checkout -b main
git add .gitignore backend
git commit -m "Tambah backend NestJS: resource sparepart, DTO, validasi, dan error handling"

echo === Commit 2: frontend dan dokumentasi ===
git add .
git commit -m "Tambah frontend React yang tersambung ke backend dan dokumentasi"

echo === Buat repository dan push ===
gh repo create %REPO% --public --source=. --remote=origin --push

echo.
echo Selesai. Repo: https://github.com/mfauzanbahri/%REPO%
pause
