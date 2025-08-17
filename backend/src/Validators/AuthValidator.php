<?php

namespace App\Validators;

class AuthValidator
{
    public function validateRegistration(array $data): array
    {
        $errors = [];

        // Username validation
        if (empty($data['username'])) {
            $errors['username'] = 'Username is required';
        } elseif (strlen($data['username']) < 3) {
            $errors['username'] = 'Username must be at least 3 characters long';
        } elseif (strlen($data['username']) > 50) {
            $errors['username'] = 'Username must not exceed 50 characters';
        } elseif (!preg_match('/^[a-zA-Z0-9_]+$/', $data['username'])) {
            $errors['username'] = 'Username can only contain letters, numbers, and underscores';
        }

        // Email validation
        if (empty($data['email'])) {
            $errors['email'] = 'Email is required';
        } elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Invalid email format';
        }

        // Password validation
        if (empty($data['password'])) {
            $errors['password'] = 'Password is required';
        } elseif (strlen($data['password']) < 8) {
            $errors['password'] = 'Password must be at least 8 characters long';
        }

        // First name validation
        if (!empty($data['first_name']) && strlen($data['first_name']) > 50) {
            $errors['first_name'] = 'First name must not exceed 50 characters';
        }

        // Last name validation
        if (!empty($data['last_name']) && strlen($data['last_name']) > 50) {
            $errors['last_name'] = 'Last name must not exceed 50 characters';
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }

    public function validateLogin(array $data): array
    {
        $errors = [];

        // Email validation
        if (empty($data['email'])) {
            $errors['email'] = 'Email is required';
        } elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Invalid email format';
        }

        // Password validation
        if (empty($data['password'])) {
            $errors['password'] = 'Password is required';
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }

    public function validateProfileUpdate(array $data): array
    {
        $errors = [];

        // First name validation
        if (!empty($data['first_name'])) {
            if (strlen($data['first_name']) > 50) {
                $errors['first_name'] = 'First name must not exceed 50 characters';
            }
        }

        // Last name validation
        if (!empty($data['last_name'])) {
            if (strlen($data['last_name']) > 50) {
                $errors['last_name'] = 'Last name must not exceed 50 characters';
            }
        }

        // Avatar validation (if provided)
        if (!empty($data['avatar'])) {
            if (!filter_var($data['avatar'], FILTER_VALIDATE_URL)) {
                $errors['avatar'] = 'Avatar must be a valid URL';
            }
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }

    public function validatePasswordChange(array $data): array
    {
        $errors = [];

        // Current password validation
        if (empty($data['current_password'])) {
            $errors['current_password'] = 'Current password is required';
        }

        // New password validation
        if (empty($data['new_password'])) {
            $errors['new_password'] = 'New password is required';
        } elseif (strlen($data['new_password']) < 8) {
            $errors['new_password'] = 'New password must be at least 8 characters long';
        }

        // Confirm password validation
        if (empty($data['confirm_password'])) {
            $errors['confirm_password'] = 'Password confirmation is required';
        } elseif ($data['new_password'] !== $data['confirm_password']) {
            $errors['confirm_password'] = 'Password confirmation does not match';
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }

    public function validateForgotPassword(array $data): array
    {
        $errors = [];

        // Email validation
        if (empty($data['email'])) {
            $errors['email'] = 'Email is required';
        } elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Invalid email format';
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }

    public function validateResetPassword(array $data): array
    {
        $errors = [];

        // Token validation
        if (empty($data['token'])) {
            $errors['token'] = 'Reset token is required';
        }

        // New password validation
        if (empty($data['new_password'])) {
            $errors['new_password'] = 'New password is required';
        } elseif (strlen($data['new_password']) < 8) {
            $errors['new_password'] = 'New password must be at least 8 characters long';
        }

        // Confirm password validation
        if (empty($data['confirm_password'])) {
            $errors['confirm_password'] = 'Password confirmation is required';
        } elseif ($data['new_password'] !== $data['confirm_password']) {
            $errors['confirm_password'] = 'Password confirmation does not match';
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }
}
