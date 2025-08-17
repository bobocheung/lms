<?php

use Slim\Factory\AppFactory;
use DI\Container;
use App\Config\Database;
use App\Config\Cors;
use App\Routes\AuthRoutes;
use App\Routes\CourseRoutes;
use App\Routes\UserRoutes;
use App\Routes\FileRoutes;

require_once __DIR__ . '/../vendor/autoload.php';

// Load environment variables
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/..');
$dotenv->load();

// Create Container
$container = new Container();

// Create App
$app = AppFactory::createFromContainer($container);

// Add CORS middleware
$app->add(Cors::class);

// Add Body Parsing Middleware
$app->addBodyParsingMiddleware();

// Add Error Middleware
$app->addErrorMiddleware(true, true, true);

// Database connection
$container->set('db', function () {
    return Database::getInstance();
});

// Register routes
AuthRoutes::register($app);
CourseRoutes::register($app);
UserRoutes::register($app);
FileRoutes::register($app);

// Health check endpoint
$app->get('/health', function ($request, $response) {
    $response->getBody()->write(json_encode(['status' => 'healthy', 'timestamp' => date('Y-m-d H:i:s')]));
    return $response->withHeader('Content-Type', 'application/json');
});

$app->run();
