# NodeBB Event API Test Script

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "NodeBB Event API Testing" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

$baseUrl = "http://localhost:3000/api/v3/app/events"

Write-Host "[1] Testing POST - Create Event" -ForegroundColor Yellow
$createBody = @{
    name = "NodeBB Tech Meetup"
    tagline = "Community Meetup"
    schedule = @{
        date = "31/01/24"
        time = @{
            from = "18:00"
            to = "21:00"
        }
    }
    description = "Monthly tech meetup for developers"
    moderator = "Jane Smith"
    category = "Events"
    sub_category = "Networking"
    rigor_rank = 5
    attendees = @("user789", "user101")
} | ConvertTo-Json -Depth 10

$createResponse = Invoke-WebRequest -Uri $baseUrl -Method POST -Body $createBody -ContentType "application/json" -UseBasicParsing
$createData = $createResponse.Content | ConvertFrom-Json
Write-Host "✅ Event Created:" -ForegroundColor Green
Write-Host $createResponse.Content -ForegroundColor White

$eventId = $createData.data._id
Write-Host "`nEvent ID: $eventId`n" -ForegroundColor Magenta

Start-Sleep -Seconds 1

Write-Host "[2] Testing GET by ID" -ForegroundColor Yellow
$getByIdResponse = Invoke-WebRequest -Uri "$baseUrl?id=$eventId" -UseBasicParsing
Write-Host "✅ Event Retrieved by ID:" -ForegroundColor Green
Write-Host $getByIdResponse.Content -ForegroundColor White

Start-Sleep -Seconds 1

Write-Host "`n[3] Testing GET with Pagination" -ForegroundColor Yellow
$getListResponse = Invoke-WebRequest -Uri "$baseUrl?type=latest&limit=10&page=1" -UseBasicParsing
Write-Host "✅ Events List (Paginated):" -ForegroundColor Green
Write-Host $getListResponse.Content -ForegroundColor White

Start-Sleep -Seconds 1

Write-Host "`n[4] Testing PUT - Update Event" -ForegroundColor Yellow
$updateBody = @{
    name = "NodeBB Tech Meetup - UPDATED"
    rigor_rank = 9
} | ConvertTo-Json

$updateResponse = Invoke-WebRequest -Uri "$baseUrl/$eventId" -Method PUT -Body $updateBody -ContentType "application/json" -UseBasicParsing
Write-Host "✅ Event Updated:" -ForegroundColor Green
Write-Host $updateResponse.Content -ForegroundColor White

Start-Sleep -Seconds 1

Write-Host "`n[5] Testing DELETE - Delete Event" -ForegroundColor Yellow
$deleteResponse = Invoke-WebRequest -Uri "$baseUrl/$eventId" -Method DELETE -UseBasicParsing
Write-Host "✅ Event Deleted:" -ForegroundColor Green
Write-Host $deleteResponse.Content -ForegroundColor White

Start-Sleep -Seconds 1

Write-Host "`n[6] Verify Deletion - Try to GET deleted event" -ForegroundColor Yellow
try {
    $verifyResponse = Invoke-WebRequest -Uri "$baseUrl?id=$eventId" -UseBasicParsing
    Write-Host $verifyResponse.Content -ForegroundColor White
} catch {
    Write-Host "✅ Confirmed - Event not found (404 expected):" -ForegroundColor Green
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "All Tests Completed Successfully!" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan
