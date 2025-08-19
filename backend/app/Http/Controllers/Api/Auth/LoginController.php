<?php
namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class LoginController extends Controller
{
    public function login(Request $request)
    {
        // Get the email and password from the request
        $credentials = $request->only('email', 'password');

        // Attempt to authenticate with the provided credentials
        if (! $token = auth('api')->attempt($credentials)) {
            // Return a JSON response with error if authentication fails
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials, please try again.',
                'data'    => null,
            ], 401); // Unauthorized response
        }

        // If authentication is successful, return the token and user details
        return response()->json([
            'success' => true,
            'message' => 'Login successful.',
            'data'    => [
                'access_token' => $token,
                'token_type'   => 'bearer',
                'expires_in'   => auth('api')->factory()->getTTL() * 60, // Expiration time
                'user'         => auth('api')->user(),                   // User details
            ],
        ], 200); // OK response
    }

    public function update_profile(Request $request)
    {
        // Validate input
        $validator = Validator::make($request->all(), [
            'id'    => 'required|exists:users,id',
            'name'  => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,' . $request->id,
        ]);

        // Handle validation failure
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors'  => $validator->errors(),
            ], 422);
        }

        // Find and update user
        $user = User::find($request->id);

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found.',
            ], 404);
        }

        $user->name  = $request->name;
        $user->email = $request->email;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Profile updated successfully.',
            'data'    => $user,
        ], 200);
    }



public function update_password(Request $request)
{
    // Validate input
    $validator = Validator::make($request->all(), [
        'id' => 'required|exists:users,id',
        'current_password' => 'required',
        'new_password' => 'required', // must match new_password_confirmation
    ]);

    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'message' => 'Validation failed.',
            'errors' => $validator->errors(),
        ], 422);
    }

    // Get user
    $user = User::find($request->id);


    // Check current password
    if (!Hash::check($request->current_password, $user->password)) {
        return response()->json([
            'success' => false,
            'message' => 'The current password is incorrect.',
        ], 401);
    }

    // Update password
    $user->password = Hash::make($request->new_password);
    $user->password_text = $request->new_password;
    $user->save();

    return response()->json([
        'success' => true,
        'message' => 'Password updated successfully.',
    ], 200);
}


}
