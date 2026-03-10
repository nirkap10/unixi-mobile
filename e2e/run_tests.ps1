$APP_ID = "host.exp.exponent"

function Start-App {
    Write-Host "`n>>> Starting app..."
    adb shell am start -a android.intent.action.VIEW -d "exp://10.0.2.2:8081" $APP_ID | Out-Null
    Write-Host ">>> Waiting for app to load..."
    Start-Sleep -Seconds 30
}

function Stop-App {
    Write-Host ">>> Stopping app..."
    adb shell am force-stop $APP_ID | Out-Null
}

# ── Setup ──────────────────────────────────────────────
Start-App

# ── Test 1 ─────────────────────────────────────────────
Write-Host "`n=== Test 1: Happy path ==="
maestro test e2e/01_happy_path.yaml
Stop-App

# ── Test 2 ─────────────────────────────────────────────
Start-App
Write-Host "`n=== Test 2: Wrong password retry ==="
maestro test e2e/02_wrong_password_retry.yaml
Stop-App

# ── Test 3 ─────────────────────────────────────────────
Start-App
Write-Host "`n=== Test 3: Lockout ==="
maestro test e2e/03_lockout.yaml

# ── Teardown ───────────────────────────────────────────
Stop-App
Write-Host "`n=== All tests done ==="
