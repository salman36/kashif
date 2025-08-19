<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Passenger;
use App\Models\Trip;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PdfLetterController extends Controller
{
    public function index($driver_id)
    {

        $trips = Trip::with('passengers')
            ->where('created_at', '>=', Carbon::now()->subMonth())
            ->where('driver_id', $driver_id)
            ->orderBy('id', 'desc')
            ->get();

        foreach ($trips as $trip) {
            $trip->latter_url = url($trip->latter_url);

            foreach ($trip->passengers as $passenger) {
                if (! empty($passenger->visa_form_path)) {
                    $passenger->visa_form_path = url('storage/' . $passenger->visa_form_path);
                } else {
                    $passenger->visa_form_path = '';
                }
            }
        }

        if (! empty($trips)) {
            return response()->json([
                'success' => true,
                'message' => 'Driver Latter Data.',
                'data'    => $trips,
            ], 200);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Data Not Found.',
                'data'    => '',
            ], 200);
        }

    }

    public function get_driver_trips($driver_id)
    {

        $trips = Trip::with('passengers'); // eager load passengers
        $trips = $trips->where('driver_id', $driver_id);
        $trips = $trips->orderBy('id', 'desc')->get();
        foreach ($trips as $value) {
            $value->latter_url = url($value->latter_url);
            foreach ($value->passengers as $value1) {

                if (! empty($value1->visa_form_path)) {
                    $value1->visa_form_path = url('storage/' . $value1->visa_form_path);
                }

            }

        }

        if (! empty($trips)) {
            return response()->json([
                'success' => true,
                'message' => 'Driver Latter Data.',
                'data'    => $trips,
            ], 200);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Data Not Found.',
                'data'    => '',
            ], 200);
        }

    }

    public function update_trip(Request $request, $id)
    {
        $trip = Trip::find($id);

        if (! $trip) {
            return response()->json(['message' => 'Trip not found'], 404);
        }

        $trip->from      = $request->from;
        $trip->to        = $request->to;
        $trip->driver_id = $request->driver_id;
        $trip->date      = $request->date;
        $trip->save();

        return response()->json([
            'message' => 'Trip updated successfully',
            'data'    => $trip,
        ]);
    }

    public function destroy($id)
    {
        try {
            // 1. Find the Trip
            $trip = Trip::findOrFail($id);

            // 2. Delete the PDF file from storage if it exists
            if ($trip->latter_url && Storage::exists($trip->latter_url)) {
                Storage::delete($trip->latter_url);
            }

            // 3. Delete all passengers associated with this trip
            Passenger::where('trip_id', $id)->delete();

                             // 4. Delete the trip (soft delete or hard delete depending on your setup)
            $trip->delete(); // If using soft deletes
                             // OR
                             // Trip::where('id', $id)->delete(); // If not using soft deletes

            return response()->json([
                'success' => true,
                'message' => 'Trip and associated passengers deleted successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting trip: ' . $e->getMessage(),
            ], 500);
        }
    }

}
