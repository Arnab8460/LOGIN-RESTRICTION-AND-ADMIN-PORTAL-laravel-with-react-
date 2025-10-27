<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth;

class EnsureSingleSession
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    // public function handle(Request $request, Closure $next): Response
    // {
    //     return $next($request);
    // }
    public function handle(Request $request, Closure $next)
    {
        $user = $request->user();
        if ($user) {
        $currentSession = session()->getId();
        if ($user->current_session_id && $user->current_session_id !== $currentSession) {
        // The user's session was replaced elsewhere. Log them out.
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();


        // For SPA/API, return JSON
        if ($request->wantsJson() || $request->is('api/*')) {
        return response()->json(['message' => 'Logged out because your account was signed in from another device.'], 401);
        }


        return redirect('/login')->withErrors(['message' => 'You were logged out because your account was signed in from another device.']);
        }
        }
        return $next($request);
    }
}
