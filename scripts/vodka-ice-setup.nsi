; Vodka Ice: per-user Windows installer (NSIS 3.x / MUI2), after scripts/vodka-setup.nsi.
; makensis /DVERSION=x.y.z /DPAYLOAD=<folder> /DICON=<icon.ico> /DOUTFILE=<setup.exe>
;          /DUNINSTALL_FILES=<list.nsh> /DART=<welcome.bmp> vodka-ice-setup.nsi
;
; No administrator rights. Nothing is packed or hidden, nothing is downloaded and
; nothing starts by itself: the launcher finds the game when it is first opened.

Unicode True
!include "MUI2.nsh"

!define APP_NAME "Vodka Ice"
!define LAUNCHER "Vodka Ice.exe"
!define UNINSTALL_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}"
!define APP_KEY "Software\${APP_NAME}"

Name "${APP_NAME} ${VERSION}"
OutFile "${OUTFILE}"
InstallDir "$LOCALAPPDATA\${APP_NAME}"
InstallDirRegKey HKCU "${APP_KEY}" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
ManifestDPIAware true

; What Explorer and antivirus programs read about the file.
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "${APP_NAME}"
VIAddVersionKey "CompanyName" "${APP_NAME}"
VIAddVersionKey "FileDescription" "${APP_NAME} Setup"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "Based on Vodka Continued by skuza and contributors, GPL-3.0-or-later"

!define MUI_ABORTWARNING
!define MUI_ICON "${ICON}"
!define MUI_UNICON "${ICON}"
!define MUI_WELCOMEFINISHPAGE_BITMAP "${ART}"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "${ART}"
!define MUI_WELCOMEPAGE_TITLE "$(WelcomeTitle)"
!define MUI_WELCOMEPAGE_TEXT "$(WelcomeText)"
!define MUI_FINISHPAGE_RUN "$INSTDIR\${LAUNCHER}"
!define MUI_FINISHPAGE_RUN_TEXT "$(RunText)"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_LICENSE "${PAYLOAD}\LICENSE"
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_COMPONENTS
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "Russian"

LangString WelcomeTitle ${LANG_ENGLISH} "Install ${APP_NAME}"
LangString WelcomeTitle ${LANG_RUSSIAN} "Установка ${APP_NAME}"
LangString WelcomeText ${LANG_ENGLISH} "This installs ${APP_NAME} into your user folder. No administrator rights are needed.$\r$\n$\r$\nThe game is not included. When the launcher opens for the first time, it looks for your copy on this PC's disks."
LangString WelcomeText ${LANG_RUSSIAN} "${APP_NAME} установится в папку пользователя. Права администратора не нужны.$\r$\n$\r$\nСама игра в комплект не входит. При первом запуске лаунчер сам найдёт её на дисках этого компьютера."
LangString RunText ${LANG_ENGLISH} "Open ${APP_NAME}"
LangString RunText ${LANG_RUSSIAN} "Открыть ${APP_NAME}"
LangString DesktopName ${LANG_ENGLISH} "Desktop shortcut"
LangString DesktopName ${LANG_RUSSIAN} "Ярлык на рабочем столе"
LangString Running ${LANG_ENGLISH} "Close ${APP_NAME} and the game, then press Retry."
LangString Running ${LANG_RUSSIAN} "Закройте ${APP_NAME} и игру, затем нажмите «Повтор»."

; A file that is open for running cannot be opened for writing.
!macro WaitClosed ID FILE
  retry_${ID}:
  IfFileExists "$INSTDIR\${FILE}" 0 free_${ID}
  ClearErrors
  FileOpen $1 "$INSTDIR\${FILE}" a
  IfErrors 0 close_${ID}
  MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "$(Running)" /SD IDCANCEL IDRETRY retry_${ID}
  Abort
  close_${ID}:
  FileClose $1
  free_${ID}:
!macroend

Section "${APP_NAME}" SecInstall
  SectionIn RO
  !insertmacro WaitClosed launcher "${LAUNCHER}"
  !insertmacro WaitClosed core "vodka-ice.exe"
  SetOutPath "$INSTDIR"
  ; Settings, mods and downloaded runtimes of an earlier version stay.
  File /r "${PAYLOAD}\*.*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  SectionGetSize ${SecInstall} $0
  WriteRegStr HKCU "${APP_KEY}" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "Publisher" "${APP_NAME}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayIcon" "$INSTDIR\${LAUNCHER},0"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UNINSTALL_KEY}" "QuietUninstallString" '"$INSTDIR\Uninstall.exe" /S'
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "EstimatedSize" $0
  CreateDirectory "$SMPROGRAMS\${APP_NAME}"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk" "$INSTDIR\${LAUNCHER}"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\Uninstall ${APP_NAME}.lnk" "$INSTDIR\Uninstall.exe"
SectionEnd

Section "$(DesktopName)" SecDesktop
  CreateShortCut "$DESKTOP\${APP_NAME}.lnk" "$INSTDIR\${LAUNCHER}"
SectionEnd

Function .onInit
  !insertmacro MUI_LANGDLL_DISPLAY
FunctionEnd

Section "Uninstall"
  Delete "$DESKTOP\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\Uninstall ${APP_NAME}.lnk"
  RMDir "$SMPROGRAMS\${APP_NAME}"
  ; Only what this installer put here. Saves, settings and mods stay.
  !include "${UNINSTALL_FILES}"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${UNINSTALL_KEY}"
  DeleteRegKey HKCU "${APP_KEY}"
SectionEnd
