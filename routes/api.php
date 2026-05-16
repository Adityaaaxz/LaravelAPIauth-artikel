<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ==========================================
// 1. PUBLIC ROUTES (Bisa Diakses Tanpa Login)
// ==========================================
// Route untuk Register User Baru
Route::post('/register', [AuthController::class, 'register']);

// Route untuk Login
Route::post('/login', [AuthController::class, 'login']);


// ==========================================
// 2. PROTECTED ROUTES (Wajib Bawa Bearer Token Sanctum)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    
    // Route User Checking: Untuk mengambil profil data user yang sedang login
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Route untuk Logout (Menghapus token token login)
    Route::post('/logout', [AuthController::class, 'logout']);

});


// ==========================================
// 3. POSTS CRUD ROUTES (Resource Controller)
// ==========================================
// Proteksi hak akses 'store', 'update', dan 'destroy' sudah otomatis ditangani 
// oleh method middleware() yang ada di dalam PostController.php lu.
Route::apiResource('posts', PostController::class);