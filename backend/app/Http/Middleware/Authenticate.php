<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Http\Request;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     */
    protected function redirectTo($request)
    {
        if (!$request->expectsJson()) {
            abort(response()->json([
                'status' => false,
                'data' => null,
                'message' => 'Token expired or unauthenticated. Please log in again.'
            ], 401));
        }
    }
    
}
