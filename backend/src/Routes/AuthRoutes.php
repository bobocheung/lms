<?php

namespace App\Routes;

use Slim\App;
use App\Controllers\AuthController;
use App\Middleware\JwtMiddleware;

class AuthRoutes
{
    public static function register(App $app): void
    {
        $app->group('/api/auth', function ($group) {
            // Public routes
            $group->post('/register', [AuthController::class, 'register']);
            $group->post('/login', [AuthController::class, 'login']);
            $group->post('/forgot-password', [AuthController::class, 'forgotPassword']);
            $group->post('/reset-password', [AuthController::class, 'resetPassword']);
            
            // Protected routes
            $group->group('', function ($group) {
                $group->post('/logout', [AuthController::class, 'logout']);
                $group->post('/refresh', [AuthController::class, 'refresh']);
                $group->get('/profile', [AuthController::class, 'getProfile']);
                $group->put('/profile', [AuthController::class, 'updateProfile']);
                $group->put('/change-password', [AuthController::class, 'changePassword']);
            })->add(JwtMiddleware::class);
        });
    }
}
