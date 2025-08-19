<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Driver;
use App\Models\Trip;

class DashboardController extends Controller
{
    public function dashboard()
    {
        $total_company        = Company::count();
        $total_active_company = Company::where('status', 'Active')->count();

        $total_drivers        = Driver::count();
        $total_active_drivers = Driver::where('status', 'Active')->count();

        $total_trips = Trip::count();

        return response()->json([
            'success' => true,
            'message' => 'Dashboard data fetched successfully.',
            'data'    => [
                'total_company'        => $total_company,
                'total_active_company' => $total_active_company,
                'total_drivers'        => $total_drivers,
                'total_active_drivers' => $total_active_drivers,
                'total_active_trips'   => $total_trips,
            ],
        ], 200);
    }
    public function driver_dashboard($id)
    {

        $total_trips = Trip::where('driver_id', $id)->count();

        $today = date('Y-m-d');

        $total_completed_trip = Trip::where('driver_id', $id)
            ->where('date', '<', $today)
            ->count();
        $total_pending_trip = Trip::where('driver_id', $id)
            ->where('date', '>', $today)
            ->count();

        return response()->json([
            'success' => true,
            'message' => 'Dashboard data fetched successfully.',
            'data'    => [
                'total_pending_trip' => $total_pending_trip,
                'total_completed_trip' => $total_completed_trip,
                'total_trips'          => $total_trips,
            ],
        ], 200);
    }

}
