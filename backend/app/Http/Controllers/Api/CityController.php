<?php

// app/Http/Controllers/CityController.php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\City;
use Illuminate\Http\Request;

class CityController extends Controller
{

    public function index()
    {

        $cities = City::orderBy('id', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Cites retrieved successfully.',
            'data'    => $cities,
        ], 200);
    }

    // Create new City
    public function store(Request $request)
    {
        $validated = $request->validate([
            'city_name' => 'required|string|max:255',
        ]);

        $city            = new City();
        $city->city_name = $validated['city_name'];
        $city->save();

        return response()->json([
            'success' => true,
            'message' => 'City created successfully.',
            'data'    => $city,
        ], 200);
    }

    // Get single city
    public function show($id)
    {
        $city = City::find($id);

        if (! $city) {
            return response()->json([
                'success' => false,
                'message' => 'City not found.',
                'data'    => null,
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'City retrieved successfully.',
            'data'    => $city,
        ], 200);
    }

    // Update City
    public function update(Request $request, $id)
    {
        $city = City::find($id);

        if (! $city) {
            return response()->json([
                'success' => false,
                'message' => 'City not found.',
                'data'    => null,
            ], 404);
        }

        $validated = $request->validate([
            'city_name' => 'sometimes|required|string|max:255',

        ]);

        if ($request->has('city_name')) {
            $city->city_name = $validated['city_name'];
        }
        $city->save();

        return response()->json([
            'success' => true,
            'message' => 'City updated successfully.',
            'data'    => $city,
        ], 200);
    }

    // Delete city
    public function destroy($id)
    {
        $city = City::find($id);

        if (! $city) {
            return response()->json([
                'success' => false,
                'message' => 'City not found.',
                'data'    => null,
            ], 404);
        }

        $city->delete();

        return response()->json([
            'success' => true,
            'message' => 'City deleted successfully.',
            'data'    => null,
        ], 200);
    }
}
