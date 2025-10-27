<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Providers\RouteServiceProvider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use App\Models\User;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    // public function store(LoginRequest $request): RedirectResponse
    // {
    //     $request->authenticate();

    //     $request->session()->regenerate();

    //     return redirect()->intended(RouteServiceProvider::HOME);
    // }

    // /**
    //  * Destroy an authenticated session.
    //  */
    // public function destroy(Request $request): RedirectResponse
    // {
    //     Auth::guard('web')->logout();

    //     $request->session()->invalidate();

    //     $request->session()->regenerateToken();

    //     return redirect('/');
    // }

public function store(Request $request)
{
    $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required']
    ]);

    $credentials = $request->only('email', 'password');

    // Find user
    $user = User::where('email', $credentials['email'])->first();

    if (! $user || ! Hash::check($credentials['password'], $user->password)) {
        return response()->json(['message' => 'Invalid credentials'], 422);
    }

    // Handle login restriction (single session)
    if (config('session.driver') === 'database') {
        $currentSessionId = session()->getId();
        $previousSessionId = $user->current_session_id;

        if ($previousSessionId && $previousSessionId !== $currentSessionId) {
            $previous = DB::table('sessions')->where('id', $previousSessionId)->first();

            // Conflict: another device active
            if ($previous && ! $request->boolean('force')) {
                return response()->json([
                    'status' => 'conflict',
                    'message' => 'An active session exists on another device.',
                    'previous_session_active' => true
                ], 409);
            }

            // Force logout previous
            if ($previous && $request->boolean('force')) {
                DB::table('sessions')->where('id', $previousSessionId)->delete();
            }
        }
    }

    //  Actually login user (session start)
    Auth::login($user);

    //  Must regenerate session to prevent fixation
    $request->session()->regenerate();

    // Save new session id
    $user->current_session_id = session()->getId();
    $user->save();

    //  Redirect based on role
    $redirectUrl = $user->is_admin ? '/admin/dashboard' : '/dashboard';

    return response()->json([
        'message' => 'Logged in successfully',
        'redirect' => $redirectUrl
    ]);
}

public function destroy(Request $request)
{
    $user = $request->user();
    if ($user) {
    $user->current_session_id = null;
    $user->save();
    }
    Auth::guard('web')->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect('/');
}
public function logoutUser($id)
    {
        $user = User::findOrFail($id);

        // Delete their active session if exists
        if ($user->current_session_id) {
            DB::table('sessions')->where('id', $user->current_session_id)->delete();
            $user->current_session_id = null;
            $user->save();
        }

        return response()->json(['message' => 'User logged out successfully.']);
    }
}
