<?php

namespace App\Routes;

use Slim\App;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class UserRoutes
{
    public static function register(App $app): void
    {
        // 獲取用戶個人資料
        $app->get('/api/user/profile', function (Request $request, Response $response) {
            // 模擬用戶資料
            $user = [
                'id' => 1,
                'username' => 'demo_user',
                'email' => 'demo@example.com',
                'first_name' => '張',
                'last_name' => '小明',
                'avatar' => '/images/avatar.jpg',
                'bio' => '熱愛學習的程式開發者',
                'join_date' => '2024-01-15',
                'courses_enrolled' => 5,
                'courses_completed' => 3,
                'total_learning_time' => '45 小時'
            ];
            
            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => $user
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });

        // 更新用戶個人資料
        $app->put('/api/user/profile', function (Request $request, Response $response) {
            $data = $request->getParsedBody();
            
            // 模擬更新成功
            $response->getBody()->write(json_encode([
                'success' => true,
                'message' => '個人資料更新成功',
                'data' => $data
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });

        // 獲取用戶已註冊的課程
        $app->get('/api/user/enrolled-courses', function (Request $request, Response $response) {
            $enrolledCourses = [
                [
                    'id' => 1,
                    'title' => 'React 基礎入門',
                    'progress' => 75,
                    'last_accessed' => '2024-08-17',
                    'completion_date' => null
                ],
                [
                    'id' => 2,
                    'title' => 'PHP 後端開發',
                    'progress' => 30,
                    'last_accessed' => '2024-08-16',
                    'completion_date' => null
                ],
                [
                    'id' => 3,
                    'title' => 'MySQL 資料庫設計',
                    'progress' => 100,
                    'last_accessed' => '2024-08-10',
                    'completion_date' => '2024-08-10'
                ]
            ];
            
            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => $enrolledCourses
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });
    }
}
