
$root = "C:\Users\Noor's laptop\Downloads\college-frontend-RBAC (1)"

$backend = Join-Path $root "CollegeManagementAPI"
$frontend = Join-Path $root "college-frontend"

Start-Process -FilePath "powershell.exe" -WorkingDirectory $backend -ArgumentList "-NoExit", "-Command", "dotnet run"

Start-Process -FilePath "powershell.exe" -WorkingDirectory $frontend -ArgumentList "-NoExit", "-Command", "ng serve --open"
