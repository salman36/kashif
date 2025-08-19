<?php

use App\Http\Controllers\Api\Auth\LoginController;
use App\Http\Controllers\Api\CityController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\DriverController;
use App\Http\Controllers\Api\PassengerController;
use App\Http\Controllers\Api\PdfLetterController;
use Illuminate\Support\Facades\Route;

// routes/api.php
Route::post('/login', [LoginController::class, 'login']);
Route::get('/pdfLatter/{id}', [PassengerController::class, 'pdfLatter']);
Route::post('driver/login', [DriverController::class, 'login']);
Route::prefix('companies')->group(function () {
    Route::get('/', [CompanyController::class, 'index']);
    Route::post('/', [CompanyController::class, 'store']);
    Route::get('/{id}', [CompanyController::class, 'show']);
    Route::post('/{id}', [CompanyController::class, 'update']);
    Route::delete('/{id}', [CompanyController::class, 'destroy']);

});
// Grouped under /api/passengers
Route::prefix('passengers')->group(function () {

    Route::get('/cities', [PassengerController::class, 'getCities']);        // GET /api/passengers
    Route::get('/get_drivers', [PassengerController::class, 'get_drivers']); // GET /api/passengers
    Route::get('/', [PassengerController::class, 'index']);                  // GET /api/passengers
    Route::post('/', [PassengerController::class, 'store']);                 // POST /api/passengers
    Route::get('/{id}', [PassengerController::class, 'show']);               // GET /api/passengers/{id}
    // Route::put('/{id}', [PassengerController::class, 'update']);             // PUT /api/passengers/{id}
    Route::put('/update-with-visa', [PassengerController::class, 'updatePassenger']);             // PUT /api/passengers/{id}
    Route::delete('/{id}', [PassengerController::class, 'destroy']);         // DELETE /api/passengers/{id}

});
Route::prefix('driver')->group(function () {
    Route::post('/update-password', [DriverController::class, 'update_password']);
    Route::get('/dashboard/{id}', [DashboardController::class, 'driver_dashboard']); // Get Driver driver_latter
    Route::get('/latter/{id}', [PdfLetterController::class, 'index']);               // Get Driver driver_latter
    Route::put('/latter/{id}', [PassengerController::class, 'update_trip']);         // Get Driver driver_latter

});
Route::prefix('admin')->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'dashboard']);           // Get Driver driver_latter
    Route::get('/latters/{id}', [PdfLetterController::class, 'get_driver_trips']); // GET /api/passengers
    Route::put('/latter/{id}', [PassengerController::class, 'update_trip']);
    Route::delete('/delete_trip/{id}', [PdfLetterController::class, 'destroy']);
    Route::post('/update-profile', [LoginController::class, 'update_profile']);
    Route::post('/update-password', [LoginController::class, 'update_password']);

});
Route::prefix('admin/cites')->group(function () {

    Route::get('/', [CityController::class, 'index']);
    Route::post('/', [CityController::class, 'store']);
    Route::get('/{id}', [CityController::class, 'show']);
    Route::post('/{id}', [CityController::class, 'update']);
    Route::delete('/{id}', [CityController::class, 'destroy']);

});

Route::prefix('drivers')->group(function () {

    Route::get('/', [DriverController::class, 'index']);
    Route::post('/', [DriverController::class, 'store']);
    Route::get('/{id}', [DriverController::class, 'show']);
    Route::put('/{id}', [DriverController::class, 'update']);
    Route::delete('/{id}', [DriverController::class, 'destroy']);
    Route::get('/search', [DriverController::class, 'search']);
});
// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('/logout', [LoginController::class, 'logout']);
    // Company CRUD routes

});
