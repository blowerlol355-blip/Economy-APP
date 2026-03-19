Param()
# Simple PowerShell auth demo: register/login/me against the API
${PSScriptRoot} = $PSScriptRoot

$baseUrl = "http://localhost:5000/api/auth"
$email = "demo.user@example.com"
$password = "DemoPass!123"
$name = "Demo User"

function Invoke-ApiJson {
  param([string]$Method, [string]$Url, [object]$Body)
  $headers = @{ 'Content-Type' = 'application/json' }
  $bodyJson = if ($Body) { $Body | ConvertTo-Json -Depth 5 } else { $null }
  if ($Method -eq 'POST') {
    $resp = Invoke-RestMethod -Method Post -Uri $Url -Headers $headers -Body $bodyJson -ErrorAction Stop
    return $resp
  } else {
    $resp = Invoke-RestMethod -Method Get -Uri $Url -Headers $headers -ErrorAction Stop
    return $resp
  }
}

# Register
$regBody = @{ email = $email; password = $password; name = $name }
try {
  $reg = Invoke-ApiJson -Method Post -Url "$baseUrl/register" -Body $regBody
  $token = $reg.Token
  $user = $reg.User
  Write-Host "Registered as: $($user.Name)"
} catch { Write-Host "Registration failed or already exists"; $token = $null }

# Login if no token yet
if (-not $token) {
  $login = @{ email = $email; password = $password }
  $resp = Invoke-ApiJson -Method Post -Url "$baseUrl/login" -Body $login
  $token = $resp.Token
  $user = $resp.User
  Write-Host "Logged in as: $($user.Name)"
}

if ($token) {
  "Token:" $token | Out-File -FilePath token.txt -Encoding ascii
  $me = Invoke-ApiJson -Method Get -Url "$baseUrl/me" -Body $null
  Write-Host "Me:" $me
} else {
  Write-Host "Authentication failed."
}
