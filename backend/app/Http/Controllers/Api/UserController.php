<?php
namespace App\Http\Controllers\Api;

use App\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        try {
            $users = User::where('role', 'driver')->get();
            return response()->json([
                'status' => true,
                'data' => $users,
                'message' => 'Drivers fetched successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'data' => null,
                'message' => 'Something went wrong'
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $user = User::create($request->all());
            return response()->json([
                'status' => true,
                'data' => $user,
                'message' => 'User created successfully'
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'data' => null,
                'message' => 'Failed to create user'
            ], 500);
        }
    }

    public function show($id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json([
                'status' => false,
                'data' => null,
                'message' => 'User not found'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $user,
            'message' => 'User fetched successfully'
        ]);
    }

    public function update(Request $request, $id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json([
                'status' => false,
                'data' => null,
                'message' => 'User not found'
            ], 404);
        }

        $user->update($request->all());

        return response()->json([
            'status' => true,
            'data' => $user,
            'message' => 'User updated successfully'
        ]);
    }

    public function destroy($id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json([
                'status' => false,
                'data' => null,
                'message' => 'User not found'
            ], 404);
        }

        $user->delete();

        return response()->json([
            'status' => true,
            'data' => null,
            'message' => 'User deleted successfully'
        ]);
    }
}
