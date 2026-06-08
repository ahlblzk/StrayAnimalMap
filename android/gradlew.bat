@echo off
setlocal

set DIRNAME=%~dp0
set APP_HOME=%DIRNAME%
set WRAPPER_PROPERTIES=%APP_HOME%gradle\wrapper\gradle-wrapper.properties

if not exist "%WRAPPER_PROPERTIES%" (
  echo Missing %WRAPPER_PROPERTIES%
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%APP_HOME%scripts\gradle-bootstrap.ps1" %*
exit /b %ERRORLEVEL%
