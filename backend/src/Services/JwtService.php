<?php

namespace App\Services;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use App\Models\User;
use Exception;

class JwtService
{
    private string $secret;
    private int $expiry;

    public function __construct()
    {
        $this->secret = $_ENV['JWT_SECRET'] ?? 'default-secret-key';
        $this->expiry = (int)($_ENV['JWT_EXPIRY'] ?? 3600);
    }

    public function generateToken(User $user): string
    {
        $payload = [
            'iss' => 'lms-api',
            'aud' => 'lms-users',
            'iat' => time(),
            'exp' => time() + $this->expiry,
            'user' => [
                'id' => $user->id,
                'email' => $user->email,
                'role' => $user->role
            ]
        ];

        return JWT::encode($payload, $this->secret, 'HS256');
    }

    public function validateToken(string $token): ?array
    {
        try {
            $decoded = JWT::decode($token, new Key($this->secret, 'HS256'));
            return (array) $decoded;
        } catch (Exception $e) {
            return null;
        }
    }

    public function getUserFromToken(string $token): ?User
    {
        $payload = $this->validateToken($token);
        if (!$payload) {
            return null;
        }

        $userId = $payload['user']['id'] ?? null;
        if (!$userId) {
            return null;
        }

        return User::find($userId);
    }

    public function isTokenExpired(string $token): bool
    {
        $payload = $this->validateToken($token);
        if (!$payload) {
            return true;
        }

        return time() > ($payload['exp'] ?? 0);
    }

    public function refreshToken(string $token): ?string
    {
        $payload = $this->validateToken($token);
        if (!$payload) {
            return null;
        }

        $user = User::find($payload['user']['id']);
        if (!$user) {
            return null;
        }

        return $this->generateToken($user);
    }
}
