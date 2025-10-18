@echo off
echo Starting FortiMorph App...
echo Changing to FortiMorph-Clean directory...
cd /d "%~dp0"
echo Current directory: %CD%
echo Checking if package.json exists...
if not exist "package.json" (
    echo ERROR: package.json not found in current directory!
    echo Please ensure you're running this script from the FortiMorph-Clean directory.
    pause
    exit /b 1
)
echo Starting Expo development server...
npm start
pause
