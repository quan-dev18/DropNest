!define APPNAME "DropNest"
!define VERSION "1.0.0"
!define EXE "DropNest.exe"

OutFile "..\dist\DropNest-Setup-1.0.0.exe"
InstallDir "$LOCALAPPDATA\DropNest"
RequestExecutionLevel user
SetCompressor /SOLID lzma

Page directory
Page instfiles

Section "Install"
  SetOutPath "$INSTDIR"
  File "/oname=DropNest.exe" "..\dist\DropNest.exe"
  CreateDirectory "$INSTDIR\shared_files"
  CreateShortcut "$DESKTOP\DropNest.lnk" "$INSTDIR\DropNest.exe"
  CreateDirectory "$SMPROGRAMS\DropNest"
  CreateShortcut "$SMPROGRAMS\DropNest\DropNest.lnk" "$INSTDIR\DropNest.exe"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\DropNest.lnk"
  Delete "$SMPROGRAMS\DropNest\DropNest.lnk"
  RMDir "$SMPROGRAMS\DropNest"
  Delete "$INSTDIR\DropNest.exe"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
