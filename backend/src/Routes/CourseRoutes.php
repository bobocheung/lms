<?php

namespace App\Routes;

use Slim\App;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class CourseRoutes
{
    public static function register(App $app): void
    {
        // 獲取特色課程
        $app->get('/api/courses/featured', function (Request $request, Response $response) {
            $courses = [
                [
                    'id' => 1,
                    'title' => 'React 基礎入門',
                    'description' => '學習 React 的核心概念和基本用法',
                    'instructor' => '張老師',
                    'price' => 299,
                    'rating' => 4.8,
                    'students_count' => 1250,
                    'image_url' => '/images/react-course.jpg',
                    'category' => '前端開發',
                    'level' => '初級'
                ],
                [
                    'id' => 2,
                    'title' => 'PHP 後端開發',
                    'description' => '從零開始學習 PHP 後端開發技術',
                    'instructor' => '李老師',
                    'price' => 399,
                    'rating' => 4.6,
                    'students_count' => 980,
                    'image_url' => '/images/php-course.jpg',
                    'category' => '後端開發',
                    'level' => '中級'
                ],
                [
                    'id' => 3,
                    'title' => 'MySQL 資料庫設計',
                    'description' => '掌握資料庫設計和優化技巧',
                    'instructor' => '王老師',
                    'price' => 199,
                    'rating' => 4.9,
                    'students_count' => 2100,
                    'image_url' => '/images/mysql-course.jpg',
                    'category' => '資料庫',
                    'level' => '初級'
                ]
            ];
            
            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => $courses
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });

        // 獲取課程分類
        $app->get('/api/categories', function (Request $request, Response $response) {
            $categories = [
                ['id' => 1, 'name' => '前端開發', 'count' => 15],
                ['id' => 2, 'name' => '後端開發', 'count' => 12],
                ['id' => 3, 'name' => '資料庫', 'count' => 8],
                ['id' => 4, 'name' => '移動開發', 'count' => 10],
                ['id' => 5, 'name' => '雲端運算', 'count' => 6],
                ['id' => 6, 'name' => '人工智慧', 'count' => 9]
            ];
            
            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => $categories
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });

        // 獲取課程列表
        $app->get('/api/courses', function (Request $request, Response $response) {
            $queryParams = $request->getQueryParams();
            $page = (int)($queryParams['page'] ?? 1);
            $perPage = (int)($queryParams['per_page'] ?? 20);
            $search = $queryParams['search'] ?? '';
            $category = $queryParams['category'] ?? '';
            $level = $queryParams['level'] ?? '';
            $price = $queryParams['price'] ?? '';

            // 模擬課程數據
            $allCourses = [
                [
                    'id' => 1,
                    'title' => 'React 基礎入門',
                    'description' => '學習 React 的核心概念和基本用法',
                    'instructor' => '張老師',
                    'price' => 299,
                    'rating' => 4.8,
                    'students_count' => 1250,
                    'image_url' => '/images/react-course.jpg',
                    'category' => '前端開發',
                    'level' => '初級',
                    'duration' => '8 小時',
                    'lessons_count' => 24
                ],
                [
                    'id' => 2,
                    'title' => 'PHP 後端開發',
                    'description' => '從零開始學習 PHP 後端開發技術',
                    'instructor' => '李老師',
                    'price' => 399,
                    'rating' => 4.6,
                    'students_count' => 980,
                    'image_url' => '/images/php-course.jpg',
                    'category' => '後端開發',
                    'level' => '中級',
                    'duration' => '12 小時',
                    'lessons_count' => 36
                ],
                [
                    'id' => 3,
                    'title' => 'MySQL 資料庫設計',
                    'description' => '掌握資料庫設計和優化技巧',
                    'instructor' => '王老師',
                    'price' => 199,
                    'rating' => 4.9,
                    'students_count' => 2100,
                    'image_url' => '/images/mysql-course.jpg',
                    'category' => '資料庫',
                    'level' => '初級',
                    'duration' => '6 小時',
                    'lessons_count' => 18
                ],
                [
                    'id' => 4,
                    'title' => 'Vue.js 進階實戰',
                    'description' => '深入學習 Vue.js 的高級特性和實戰應用',
                    'instructor' => '陳老師',
                    'price' => 499,
                    'rating' => 4.7,
                    'students_count' => 850,
                    'image_url' => '/images/vue-course.jpg',
                    'category' => '前端開發',
                    'level' => '高級',
                    'duration' => '15 小時',
                    'lessons_count' => 45
                ],
                [
                    'id' => 5,
                    'title' => 'Laravel 框架開發',
                    'description' => '使用 Laravel 框架快速開發 Web 應用',
                    'instructor' => '劉老師',
                    'price' => 599,
                    'rating' => 4.5,
                    'students_count' => 720,
                    'image_url' => '/images/laravel-course.jpg',
                    'category' => '後端開發',
                    'level' => '高級',
                    'duration' => '18 小時',
                    'lessons_count' => 54
                ]
            ];

            // 簡單的過濾邏輯
            $filteredCourses = array_filter($allCourses, function($course) use ($search, $category, $level, $price) {
                if ($search && stripos($course['title'], $search) === false && stripos($course['description'], $search) === false) {
                    return false;
                }
                if ($category && $course['category'] !== $category) {
                    return false;
                }
                if ($level && $course['level'] !== $level) {
                    return false;
                }
                if ($price === 'free' && $course['price'] > 0) {
                    return false;
                }
                if ($price === 'paid' && $course['price'] === 0) {
                    return false;
                }
                return true;
            });

            // 分頁
            $total = count($filteredCourses);
            $offset = ($page - 1) * $perPage;
            $courses = array_slice($filteredCourses, $offset, $perPage);

            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => [
                    'courses' => $courses,
                    'pagination' => [
                        'current_page' => $page,
                        'per_page' => $perPage,
                        'total' => $total,
                        'last_page' => ceil($total / $perPage)
                    ]
                ]
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });

        // 獲取單個課程詳情
        $app->get('/api/courses/{id}', function (Request $request, Response $response, array $args) {
            $courseId = (int)$args['id'];
            
            // 模擬課程詳情數據
            $course = [
                'id' => $courseId,
                'title' => 'React 基礎入門',
                'description' => '這是一個完整的 React 基礎課程，涵蓋了 React 的核心概念、組件開發、狀態管理、路由等內容。適合初學者學習。',
                'instructor' => [
                    'id' => 1,
                    'name' => '張老師',
                    'avatar' => '/images/instructor-1.jpg',
                    'bio' => '資深前端開發工程師，有 8 年 React 開發經驗'
                ],
                'price' => 299,
                'rating' => 4.8,
                'students_count' => 1250,
                'image_url' => '/images/react-course.jpg',
                'category' => '前端開發',
                'level' => '初級',
                'duration' => '8 小時',
                'lessons_count' => 24,
                'requirements' => [
                    '基本的 HTML、CSS 和 JavaScript 知識',
                    '了解 ES6+ 語法',
                    '有編程基礎'
                ],
                'what_you_learn' => [
                    'React 核心概念和原理',
                    '組件開發和生命週期',
                    '狀態管理和 Props',
                    '路由和導航',
                    '實際項目開發'
                ],
                'curriculum' => [
                    [
                        'title' => '課程介紹',
                        'lessons' => [
                            ['title' => '課程概述', 'duration' => '5 分鐘', 'type' => 'video'],
                            ['title' => '環境搭建', 'duration' => '15 分鐘', 'type' => 'video']
                        ]
                    ],
                    [
                        'title' => 'React 基礎',
                        'lessons' => [
                            ['title' => 'JSX 語法', 'duration' => '20 分鐘', 'type' => 'video'],
                            ['title' => '組件概念', 'duration' => '25 分鐘', 'type' => 'video'],
                            ['title' => 'Props 和 State', 'duration' => '30 分鐘', 'type' => 'video']
                        ]
                    ]
                ]
            ];
            
            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => $course
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });
    }
}
