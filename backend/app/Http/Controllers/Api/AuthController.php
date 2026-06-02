<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use Exception;

class AuthController extends BaseController
{
    protected AuthService $authService;

    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }

    public function register(RegisterRequest $request)
    {
        try {
            $user = $this->authService->register($request->validated());
            return $this->successResponse(
                new UserResource($user),
                'User registered successfully',
                201
            );
        } catch (Exception $e) {
            return $this->errorResponse('Registration failed', ['error' => $e->getMessage()], 400);
        }
    }

    public function login(LoginRequest $request)
    {
        try {
            $user = $this->authService->login($request->validated());

            if (!$user) {
                return $this->errorResponse('Invalid credentials', [], 401);
            }

            $token = $this->authService->createToken($user);

            return $this->successResponse([
                'user' => new UserResource($user),
                'token' => $token,
            ], 'Login successful', 200);
        } catch (Exception $e) {
            return $this->errorResponse('Login failed', ['error' => $e->getMessage()], 400);
        }
    }

    public function logout()
    {
        try {
            $this->authService->logout(auth()->user());
            return $this->successResponse(null, 'Logged out successfully', 200);
        } catch (Exception $e) {
            return $this->errorResponse('Logout failed', ['error' => $e->getMessage()], 400);
        }
    }

    public function me()
    {
        try {
            $user = auth()->user();
            return $this->successResponse(
                new UserResource($user),
                'User data retrieved',
                200
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve user', ['error' => $e->getMessage()], 400);
        }
    }
}
