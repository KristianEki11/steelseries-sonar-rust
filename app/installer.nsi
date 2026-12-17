!include "MUI2.nsh"

Name "Sonar (Native Rust) 1.0.0"
OutFile "dist\Sonar-v1.0.0-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\Sonar"
InstallDirRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "InstallLocation"
RequestExecutionLevel user
SetCompressor /SOLID lzma

!define MUI_ABORTWARNING
!define MUI_ICON "assets\sonar_negative.ico"
!define MUI_UNICON "assets\sonar_negative.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\sonar.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Launch Sonar now"

Icon "assets\sonar_negative.ico"
UninstallIcon "assets\sonar_negative.ico"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

Section "Install"
  nsExec::ExecToLog 'taskkill /F /IM sonar.exe'
  Sleep 400
  SetOutPath "$INSTDIR"
  File "dist\sonar.exe"
  File "dist\Install-Sonar-Drivers.bat"

  SetOutPath "$INSTDIR\runtime"
  File /r "dist\runtime\*.*"

  CreateShortcut "$DESKTOP\Sonar.lnk" "$INSTDIR\sonar.exe" "" "$INSTDIR\sonar.exe" 0
  CreateShortcut "$SMPROGRAMS\Sonar.lnk" "$INSTDIR\sonar.exe" "" "$INSTDIR\sonar.exe" 0

  WriteUninstaller "$INSTDIR\Uninstall.exe"

  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "DisplayName" "Sonar (Native Rust)"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "DisplayVersion" "1.0.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "Publisher" "KristianEki11"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "DisplayIcon" "$INSTDIR\sonar.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust" "UninstallString" '"$INSTDIR\Uninstall.exe"'

  ; Install bundled WHQL VAD/APO drivers if not already present on the system
  nsExec::ExecToStack 'powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "if (-not (Get-PnpDevice -FriendlyName ''*Sonar*'' -ErrorAction SilentlyContinue)) { exit 1 }"'
  Pop $0
  ${If} $0 != 0
    ExecWait '"$INSTDIR\sonar.exe" --install-drivers'
  ${EndIf}
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\Sonar.lnk"
  Delete "$SMPROGRAMS\Sonar.lnk"
  RMDir /r "$INSTDIR\runtime"
  Delete "$INSTDIR\sonar.exe"
  Delete "$INSTDIR\Install-Sonar-Drivers.bat"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust"
SectionEnd
