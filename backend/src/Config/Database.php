<?php

namespace App\Config;

use Illuminate\Database\Capsule\Manager as Capsule;
use PDO;

class Database
{
    private static $instance = null;
    private $capsule;

    private function __construct()
    {
        $this->capsule = new Capsule;
        
        $this->capsule->addConnection([
            'driver'    => 'mysql',
            'host'      => $_ENV['DB_HOST'] ?? 'localhost',
            'port'      => $_ENV['DB_PORT'] ?? 3306,
            'database'  => $_ENV['DB_NAME'] ?? 'lms_db',
            'username'  => $_ENV['DB_USER'] ?? 'root',
            'password'  => $_ENV['DB_PASSWORD'] ?? '',
            'charset'   => 'utf8mb4',
            'collation' => 'utf8mb4_unicode_ci',
            'prefix'    => '',
            'options'   => [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ],
        ]);

        $this->capsule->setAsGlobal();
        $this->capsule->bootEloquent();
    }

    public static function getInstance()
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function getCapsule()
    {
        return $this->capsule;
    }

    public function getConnection()
    {
        return $this->capsule->getConnection();
    }

    public function beginTransaction()
    {
        return $this->capsule->getConnection()->beginTransaction();
    }

    public function commit()
    {
        return $this->capsule->getConnection()->commit();
    }

    public function rollback()
    {
        return $this->capsule->getConnection()->rollback();
    }
}
