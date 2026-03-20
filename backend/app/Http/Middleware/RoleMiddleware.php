<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $user = $request->user();

        if (! $user || ! $user->role) {
            abort(403, 'Unauthorized.');
        }

        $expected = strtolower(trim($role));
        $actual = strtolower((string) $user->role->role_name);

        if ($expected !== $actual) {
            abort(403, 'Unauthorized.');
        }

        return $next($request);
    }
}

