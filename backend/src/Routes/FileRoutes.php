<?php

namespace App\Routes;

use Slim\App;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class FileRoutes
{
    public static function register(App $app): void
    {
        // 文件上傳
        $app->post('/api/upload', function (Request $request, Response $response) {
            // 模擬文件上傳成功
            $response->getBody()->write(json_encode([
                'success' => true,
                'message' => '文件上傳成功',
                'data' => [
                    'filename' => 'uploaded_file.jpg',
                    'url' => '/uploads/uploaded_file.jpg',
                    'size' => 1024000,
                    'type' => 'image/jpeg'
                ]
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });

        // 獲取文件列表
        $app->get('/api/files', function (Request $request, Response $response) {
            $files = [
                [
                    'id' => 1,
                    'filename' => 'course_material.pdf',
                    'url' => '/uploads/course_material.pdf',
                    'size' => 2048000,
                    'type' => 'application/pdf',
                    'upload_date' => '2024-08-15'
                ],
                [
                    'id' => 2,
                    'filename' => 'presentation.pptx',
                    'url' => '/uploads/presentation.pptx',
                    'size' => 5120000,
                    'type' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                    'upload_date' => '2024-08-14'
                ]
            ];
            
            $response->getBody()->write(json_encode([
                'success' => true,
                'data' => $files
            ]));
            
            return $response->withHeader('Content-Type', 'application/json');
        });
    }
}
