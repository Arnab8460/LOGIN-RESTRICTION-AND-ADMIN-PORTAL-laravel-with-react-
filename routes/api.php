<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\User;
use App\Http\Controllers\Auth\AuthenticatedSessionController;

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

// Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
//     return $request->user();
// });



Route::middleware(['auth:sanctum','is_admin','single.session'])->get('/admin/users', function() {
return User::select('id','name','email','is_admin','created_at')->paginate(50);
});
Route::middleware(['auth','is_admin'])->prefix('admin')->group(function () {
    Route::post('/logout-user/{id}', [AuthenticatedSessionController::class, 'logoutUser']);
});
