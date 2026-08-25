<?php

use App\Http\Controllers\{AuthController,DashboardController,ExchangeRateController,PlatformCheckInController,PlatformController,StatisticsController,TransactionController};
use Illuminate\Support\Facades\Route;

Route::post('/register',[AuthController::class,'register']);
Route::post('/login',[AuthController::class,'login']);
Route::post('/forgot-password',[AuthController::class,'forgotPassword']);
Route::post('/reset-password',[AuthController::class,'resetPassword']);
Route::middleware('auth:sanctum')->group(function(){
    Route::get('/user',fn(\Illuminate\Http\Request $r)=>$r->user());
    Route::post('/logout',[AuthController::class,'logout']);
    Route::put('/profile',[AuthController::class,'update']);
    Route::get('/dashboard',DashboardController::class);
    Route::get('/statistics',StatisticsController::class);
    Route::apiResource('platforms',PlatformController::class)->except('show');
    Route::post('/platforms/{platform}/check-in',[PlatformCheckInController::class,'toggle']);
    Route::apiResource('transactions',TransactionController::class)->except('show');
    Route::get('/rates',[ExchangeRateController::class,'index']);
    Route::post('/convert',[ExchangeRateController::class,'convert']);
});
