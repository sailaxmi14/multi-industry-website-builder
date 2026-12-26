@echo off
rem Starts the backend and the frontend, each in its own window,
rem then opens the website when both are ready.
setlocal

call :listening 5000
if errorlevel 1 (
  start "Backend - keep this open" /D "%~dp0backend by me" cmd /k npm run dev
) else (
  echo Port 5000 is already in use, so the backend was not started again.
)

call :listening 5173
if errorlevel 1 (
  start "Frontend - keep this open" /D "%~dp0frontend\frontend" cmd /k npm run dev
) else (
  echo Port 5173 is already in use, so the frontend was not started again.
)

echo Waiting for both to be ready...
set /a tries=0

:wait
call :listening 5000
if errorlevel 1 goto again
call :listening 5173
if errorlevel 1 goto again
start "" http://localhost:5173
exit /b 0

:again
set /a tries+=1
if %tries% geq 40 goto failed
ping -n 2 127.0.0.1 >nul
goto wait

:failed
echo.
echo Something did not start. Read the error in the Backend or Frontend window.
pause
exit /b 1

:listening
netstat -an | findstr /r /c:":%1 .*LISTENING" >nul
exit /b %errorlevel%
