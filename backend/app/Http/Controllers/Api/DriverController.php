<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Driver;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class DriverController extends Controller
{
    /**
     * Display a listing of all drivers with pagination.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        try {
            $drivers = Driver::with('company')->paginate(10);

            return response()->json([
                'success' => true,
                'message' => 'Drivers retrieved successfully',
                'data'    => $drivers,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve drivers',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Store a newly created driver in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'akama_number' => 'required|string|max:50|unique:drivers',
            'name'         => 'required|string|max:255',
            'phone_number' => 'required|string|max:20',
            'company_id'   => 'nullable|exists:companies,id',
            'car_number'   => 'required|string|max:50',
            'car_model'    => 'required|string|max:50',
            'password'     => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors'  => $validator->errors(),
            ], 422);
        }

        try {
            $driver = new Driver();

            $driver->name               = $request->name;
            $driver->company_id         = $request->company_id;
            $driver->akama_number       = $request->akama_number;
            $driver->phone_number       = $request->phone_number;
            $driver->car_number         = $request->car_number;
            $driver->car_model          = $request->car_model;            // corrected field name
            $driver->password           = Hash::make($request->password); // fixed hashing
            $driver->password_text      = $request->password;
            $driver->can_generate_kashf = $request->can_generate_kashf ?? 0;
            $driver->can_generate_aqd   = $request->can_generate_aqd ?? 0;
            $driver->status             = $request->status ?? 'active';

            $driver->save(); // call save separately

            return response()->json([
                'success' => true,
                'message' => 'Driver created successfully',
                'data'    => $driver->load('company'), // keep $driver object intact
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create driver',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Display the specified driver.
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function show($id)
    {
        try {
            $driver  = Driver::find($id);
            $baseUrl = config('app.url');
            // Generate JWT token for the driver

            $company = Company::where('id', $driver->company_id)->where('status', 'active')->first();
            if (! empty($company)) {
                $company->letterhead_img = $company->letterhead_img
                ? $baseUrl . Storage::url($company->letterhead_img)
                : null;
                $company->footer_img = $company->footer_img
                ? $baseUrl . Storage::url($company->footer_img) : null;

                $company->ekad = $baseUrl . Storage::url('images/ekad_heading.png');

                $company->kashif = $baseUrl . Storage::url('images/kashif_heading.png');
                $driver->company = $company;
            } else {
                $driver->company = '';
            }

            if (! $driver) {
                return response()->json([
                    'success' => false,
                    'message' => 'Driver not found',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'message' => 'Driver retrieved successfully',
                'data'    => $driver,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve driver',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update the specified driver in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, $id)
    {
        $driver = Driver::find($id);

        if (! $driver) {
            return response()->json([
                'success' => false,
                'message' => 'Driver not found',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'akama_number' => 'sometimes|required|string|max:50|unique:drivers,akama_number,' . $id,
            'name'         => 'sometimes|required|string|max:255',
            'phone_number' => 'sometimes|required|string|max:20',
            'company_id'   => 'nullable|exists:companies,id',
            'car_number'   => 'sometimes|required|string|max:50',
            'car_model'    => 'sometimes|required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors'  => $validator->errors(),
            ], 422);
        }

        try {

            $driver->name               = $request->name;
            $driver->company_id         = $request->company_id;
            $driver->akama_number       = $request->akama_number;
            $driver->phone_number       = $request->phone_number;
            $driver->car_number         = $request->car_number;
            $driver->car_model          = $request->car_model;            // corrected field name
            $driver->password           = Hash::make($request->password); // fixed hashing
            $driver->password_text      = $request->password;
            $driver->can_generate_kashf = $request->can_generate_kashf ?? 0;
            $driver->can_generate_aqd   = $request->can_generate_aqd ?? 0;
            $driver->status             = $request->status ?? 'active';
            $driver->save();

            return response()->json([
                'success' => true,
                'message' => 'Driver updated successfully',
                'data'    => $driver->load('company'),
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update driver',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Remove the specified driver from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy($id)
    {
        $driver = Driver::find($id);

        if (! $driver) {
            return response()->json([
                'success' => false,
                'message' => 'Driver not found',
            ], 404);
        }

        try {
            $driver->delete();

            return response()->json([
                'success' => true,
                'message' => 'Driver deleted successfully',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete driver',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Search drivers by name, akama number, or car number
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function search(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'query' => 'required|string|min:2',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors'  => $validator->errors(),
            ], 422);
        }

        try {
            $query = $request->input('query');

            $drivers = Driver::with('company')
                ->where('name', 'like', "%$query%")
                ->orWhere('akama_number', 'like', "%$query%")
                ->orWhere('car_number', 'like', "%$query%")
                ->paginate(10);

            return response()->json([
                'success' => true,
                'message' => 'Search results',
                'data'    => $drivers,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Search failed',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }



public function login(Request $request)
{
     

    // Validate the request
    $request->validate([
        'car_number' => 'required',
        'password' => 'required',
    ]);

    // Retrieve the driver by car number and status
    $driver = Driver::where('car_number', $request->car_number)
        ->where('status', 'active')
        ->first();

    // Check if driver exists and password matches
        if (! $driver || ! Hash::check($request->password, $driver->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid car number or password.',
                'data'    => null,
            ], 401);
        }


    $baseUrl = config('app.url');

    // Generate JWT token for the driver
    $token = Auth::guard('driver-api')->login($driver);

    $company = Company::where('id', $driver->company_id)
        ->where('status', 'active')
        ->first();

    if ($company) {
        $company->letterhead_img = $company->letterhead_img
            ? $baseUrl . Storage::url($company->letterhead_img)
            : null;
        $company->footer_img = $company->footer_img
            ? $baseUrl . Storage::url($company->footer_img)
            : null;

        $company->ekad = $baseUrl . Storage::url('images/ekad_heading.png');
        $company->kashif = $baseUrl . Storage::url('images/kashif_heading.png');

        $driver->company = $company;
    } else {
        $driver->company = '';
    }

    // Return token and driver details
    return response()->json([
        'success' => true,
        'message' => 'Login successful.',
        'data'    => [
            'access_token' => $token,
            'token_type'   => 'bearer',
            'expires_in'   => Auth::guard('driver-api')->factory()->getTTL() * 60,
            'driver'       => $driver,
        ],
    ], 200);
}

public function update_password(Request $request)
{
    // Validate input
    $validator = Validator::make($request->all(), [
        'id' => 'required|exists:drivers,id',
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
    $user = Driver::find($request->id);
    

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
