<?php

namespace App\Controllers;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Models\User;
use App\Services\JwtService;
use App\Services\PasswordService;
use App\Validators\AuthValidator;
use Exception;

class AuthController
{
    private JwtService $jwtService;
    private PasswordService $passwordService;
    private AuthValidator $validator;

    public function __construct()
    {
        $this->jwtService = new JwtService();
        $this->passwordService = new PasswordService();
        $this->validator = new AuthValidator();
    }

    public function register(Request $request, Response $response): Response
    {
        try {
            $data = $request->getParsedBody();
            
            // Validate input
            $validation = $this->validator->validateRegistration($data);
            if (!$validation['valid']) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validation['errors']
                ], 400);
            }

            // Check if user already exists
            if (User::where('email', $data['email'])->exists()) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'User with this email already exists'
                ], 409);
            }

            // Create user
            $user = User::create([
                'username' => $data['username'],
                'email' => $data['email'],
                'password' => $this->passwordService->hash($data['password']),
                'first_name' => $data['first_name'] ?? '',
                'last_name' => $data['last_name'] ?? '',
                'role' => 'student',
                'is_active' => true
            ]);

            // Generate token
            $token = $this->jwtService->generateToken($user);

            return $this->jsonResponse($response, [
                'success' => true,
                'message' => 'User registered successfully',
                'data' => [
                    'user' => $user->only(['id', 'username', 'email', 'first_name', 'last_name', 'role']),
                    'token' => $token
                ]
            ], 201);

        } catch (Exception $e) {
            return $this->jsonResponse($response, [
                'success' => false,
                'message' => 'Registration failed',
                'error' => $_ENV['APP_DEBUG'] === 'true' ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function login(Request $request, Response $response): Response
    {
        try {
            $data = $request->getParsedBody();
            
            // Validate input
            $validation = $this->validator->validateLogin($data);
            if (!$validation['valid']) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validation['errors']
                ], 400);
            }

            // Find user
            $user = User::where('email', $data['email'])->first();
            if (!$user || !$this->passwordService->verify($data['password'], $user->password)) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Invalid credentials'
                ], 401);
            }

            if (!$user->is_active) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Account is deactivated'
                ], 403);
            }

            // Update last login
            $user->update(['last_login' => now()]);

            // Generate token
            $token = $this->jwtService->generateToken($user);

            return $this->jsonResponse($response, [
                'success' => true,
                'message' => 'Login successful',
                'data' => [
                    'user' => $user->only(['id', 'username', 'email', 'first_name', 'last_name', 'role']),
                    'token' => $token
                ]
            ]);

        } catch (Exception $e) {
            return $this->jsonResponse($response, [
                'success' => false,
                'message' => 'Login failed',
                'error' => $_ENV['APP_DEBUG'] === 'true' ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function getProfile(Request $request, Response $response): Response
    {
        try {
            $user = $request->getAttribute('user');
            
            return $this->jsonResponse($response, [
                'success' => true,
                'data' => [
                    'user' => $user->only(['id', 'username', 'email', 'first_name', 'last_name', 'role', 'avatar', 'created_at'])
                ]
            ]);

        } catch (Exception $e) {
            return $this->jsonResponse($response, [
                'success' => false,
                'message' => 'Failed to get profile',
                'error' => $_ENV['APP_DEBUG'] === 'true' ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function updateProfile(Request $request, Response $response): Response
    {
        try {
            $user = $request->getAttribute('user');
            $data = $request->getParsedBody();
            
            // Validate input
            $validation = $this->validator->validateProfileUpdate($data);
            if (!$validation['valid']) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validation['errors']
                ], 400);
            }

            // Update user
            $user->update([
                'first_name' => $data['first_name'] ?? $user->first_name,
                'last_name' => $data['last_name'] ?? $user->last_name,
                'avatar' => $data['avatar'] ?? $user->avatar
            ]);

            return $this->jsonResponse($response, [
                'success' => true,
                'message' => 'Profile updated successfully',
                'data' => [
                    'user' => $user->only(['id', 'username', 'email', 'first_name', 'last_name', 'role', 'avatar', 'updated_at'])
                ]
            ]);

        } catch (Exception $e) {
            return $this->jsonResponse($response, [
                'success' => false,
                'message' => 'Failed to update profile',
                'error' => $_ENV['APP_DEBUG'] === 'true' ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function changePassword(Request $request, Response $response): Response
    {
        try {
            $user = $request->getAttribute('user');
            $data = $request->getParsedBody();
            
            // Validate input
            $validation = $this->validator->validatePasswordChange($data);
            if (!$validation['valid']) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validation['errors']
                ], 400);
            }

            // Verify current password
            if (!$this->passwordService->verify($data['current_password'], $user->password)) {
                return $this->jsonResponse($response, [
                    'success' => false,
                    'message' => 'Current password is incorrect'
                ], 400);
            }

            // Update password
            $user->update([
                'password' => $this->passwordService->hash($data['new_password'])
            ]);

            return $this->jsonResponse($response, [
                'success' => true,
                'message' => 'Password changed successfully'
            ]);

        } catch (Exception $e) {
            return $this->jsonResponse($response, [
                'success' => false,
                'message' => 'Failed to change password',
                'error' => $_ENV['APP_DEBUG'] === 'true' ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function logout(Request $request, Response $response): Response
    {
        // In a real application, you might want to blacklist the token
        return $this->jsonResponse($response, [
            'success' => true,
            'message' => 'Logged out successfully'
        ]);
    }

    public function refresh(Request $request, Response $response): Response
    {
        try {
            $user = $request->getAttribute('user');
            $token = $this->jwtService->generateToken($user);

            return $this->jsonResponse($response, [
                'success' => true,
                'data' => [
                    'token' => $token
                ]
            ]);

        } catch (Exception $e) {
            return $this->jsonResponse($response, [
                'success' => false,
                'message' => 'Failed to refresh token',
                'error' => $_ENV['APP_DEBUG'] === 'true' ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    private function jsonResponse(Response $response, array $data, int $status = 200): Response
    {
        $response->getBody()->write(json_encode($data));
        return $response
            ->withHeader('Content-Type', 'application/json')
            ->withStatus($status);
    }
}
