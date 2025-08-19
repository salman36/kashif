<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\City;
use App\Models\Driver;
use App\Models\Passenger;
use App\Models\Trip;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use PDF;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class PassengerController extends Controller
{
    // 🟢 Get all passengers
    public function index()
    {
        $passengers = Passenger::where('is_deleted', false)->get();

        return response()->json([
            'success' => true,
            'message' => 'Passenger list retrieved successfully.',
            'data'    => $passengers,
        ], 200);
    }
    public function get_drivers()
    {
        $drivers = Driver::where('status', 'active')->get();

        return response()->json([
            'success' => true,
            'message' => 'Drivers List successfully.',
            'data'    => $drivers,
        ], 200);

    }
    public function getCities()
    {
        $cities = City::all();

        return response()->json([
            'success' => true,
            'message' => 'Cities List successfully.',
            'data'    => $cities,
        ], 200);
    }

    // 🟢 Store passengers

    public function store(Request $request)
    {

        try {
            // Validate request
            $validated = $request->validate([
                'passengers'               => 'required|array|min:1',
                'passengers.*.driver_id'   => 'required|integer',
                'passengers.*.remarks'     => 'max:1000',
                'passengers.*.id_number'   => 'required|string|max:255',
                'passengers.*.nationality' => 'nullable|string|max:255',
                'passengers.*.full_name'   => 'nullable|string|max:255',
            ]);

            DB::beginTransaction();
            $tripRaw = $request->input('trip');

            // Clean trip keys if they have extra quotes
            $trip = [];
            foreach ($tripRaw as $key => $value) {
                // remove single quotes from key
                $cleanKey        = trim($key, "'");
                $trip[$cleanKey] = $value;
            }
            // Now $trip is correctly formatted
            $trip = Trip::create([
                'from'      => $trip['from'],
                'to'        => $trip['to'],
                'date'      => $trip['date'],
                'driver_id' => $trip['driver_id'],
            ]);
            $createdPassengers = [];
            foreach ($validated['passengers'] as $index => $passengerData) {
                $visaPath = null;

                if ($request->hasFile("passengers.$index.visa_form_path")) {
                    $visaPath = $request->file("passengers.$index.visa_form_path")->store('visa_forms', 'public');
                }

                $passenger = Passenger::create([
                    'trip_id'        => $trip->id,
                    'driver_id'      => $passengerData['driver_id'],
                    'remarks'        => $passengerData['remarks'],
                    'date'           => $trip->date,
                    'id_number'      => $passengerData['id_number'],
                    'nationality'    => $passengerData['nationality'] ?? null,
                    'full_name'      => $passengerData['full_name'] ?? null,
                    'visa_form_path' => $visaPath,
                ]);

                $createdPassengers[] = $passenger;
            }

            DB::commit();
            $this->pdf($trip);
            return response()->json([
                'success' => true,
                'message' => 'Trip and passengers created successfully.',
                'data'    => [
                    'trip'       => $trip,
                    'passengers' => $createdPassengers,
                ],
            ], 201);
        } catch (\Throwable $e) {
            DB::rollBack();

            Log::error('Trip Store Error', [
                'message' => $e->getMessage(),
                'trace'   => $e->getTrace(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to create trip and passengers.',
                'request' => $request,
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    private function pdf($trip)
    {
        set_time_limit(300);

        try {

            $passengers  = Passenger::where('trip_id', $trip->id)->get();
            $driver      = Driver::with('company')->findOrFail($trip->driver_id);
            $company     = $driver->company;
            $companyName = strtoupper(str_replace(' ', '_', $company->name));
            $driverName  = strtoupper(str_replace(' ', '_', $driver->name));
            $carNumber   = strtoupper(str_replace(' ', '_', $driver->car_number));

            $fileName    = "{$companyName}_{$driverName}_{$carNumber}_{$trip->id}.pdf";
            $storagePath = "pdfs/{$fileName}";
            $publicPath  = "storage/{$storagePath}";

            $trip->latter_url = $publicPath;
            $trip->save();
            // Header/Footer Image URLs
            $headerImg = $company->letterhead_img
            ? $this->imageToBase64(storage_path('app/public/' . $company->letterhead_img))
            : asset('images/default_header.png');

            $footerImg = $company->footer_img
            ? $this->imageToBase64(storage_path('app/public/' . $company->footer_img))
            : asset('images/default_footer.png');

            $ekadBase64   = $this->imageToBase64(storage_path('images/ekad_heading.png'));
            $kashifBase64 = $this->imageToBase64(storage_path('images/kashif_heading.png'));

            // QR Code generation
            $pdfUrl         = url($publicPath);
            $qrHash         = md5($pdfUrl);
            $qrRelativePath = "qrcodes/{$qrHash}.jpg";
            $qrStoragePath  = storage_path("app/public/{$qrRelativePath}");
            $qrUrl          = url("api/pdfLatter/" . $trip->id);

            if (! Storage::disk('public')->exists($qrRelativePath)) {
                Storage::disk('public')->makeDirectory('qrcodes');

                $tempPng = storage_path("app/public/qrcodes/temp_{$qrHash}.png");

                QrCode::format('png')->size(150)->margin(10)->generate($pdfUrl, $tempPng);

                $png   = imagecreatefrompng($tempPng);
                $jpg   = imagecreatetruecolor(imagesx($png), imagesy($png));
                $white = imagecolorallocate($jpg, 255, 255, 255);
                imagefilledrectangle($jpg, 0, 0, imagesx($png), imagesy($png), $white);
                imagecopy($jpg, $png, 0, 0, 0, 0, imagesx($png), imagesy($png));
                imagejpeg($jpg, $qrStoragePath, 100);
                imagedestroy($png);
                imagedestroy($jpg);
                unlink($tempPng);
            }

            $pdfData = [
                'ekadBase64'   => $ekadBase64,
                'kashifBase64' => $kashifBase64,
                'passengers'   => $passengers,
                'driver'       => $driver,
                'trip'         => $trip,
                'company'      => $company,
                'currentDate'  => now()->format('d/m/Y'),
                'headerImg'    => $headerImg,
                'footerImg'    => $footerImg,
                'qrUrl'        => $qrUrl,
                'isPdf'        => true,
            ];
            // Load HTML with proper encoding
            $pdf = PDF::loadView('pdf.contract', $pdfData);
            $pdf->save($publicPath);
            $urlToDownload = Storage::disk('public')->url($publicPath);
            return response()->json([
                'success' => true,
                'url'     => $urlToDownload,
            ]);

        } catch (\Exception $e) {
            Log::error("PDF Generation Error: " . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'PDF generation failed',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }
    public function pdfLatter($id)
    {

        $trip       = Trip::find($id);
        $passengers = Passenger::where('trip_id', $trip->id)->get();
        $driver     = Driver::with('company')->findOrFail($trip->driver_id);
        $company    = $driver->company;

        // Header/Footer Image URLs
        $headerImg = $company->letterhead_img
        ? $this->imageToBase64(storage_path('app/public/' . $company->letterhead_img))
        : asset('images/default_header.png');

        $footerImg = $company->footer_img
        ? $this->imageToBase64(storage_path('app/public/' . $company->footer_img))
        : asset('images/default_footer.png');

        $ekadBase64   = $this->imageToBase64(storage_path('images/ekad_heading.png'));
        $kashifBase64 = $this->imageToBase64(storage_path('images/kashif_heading.png'));

        // QR Code generation

        $pdfData = [
            'ekadBase64'   => $ekadBase64,
            'kashifBase64' => $kashifBase64,
            'passengers'   => $passengers,
            'driver'       => $driver,
            'trip'         => $trip,
            'company'      => $company,
            'currentDate'  => now()->format('d/m/Y'),
            'headerImg'    => $headerImg,
            'footerImg'    => $footerImg,
            'isPdf'        => true,
        ];
        // Load HTML with proper encoding
        return View('pdf.pdf', $pdfData);

    }

    public function imageToBase64($imagePath)
    {
        if (! file_exists($imagePath)) {
            return '';
        }

        $imageData = file_get_contents($imagePath);
        $base64    = base64_encode($imageData);
        $type      = pathinfo($imagePath, PATHINFO_EXTENSION);

        return 'data:image/' . $type . ';base64,' . $base64;
    }

    // 🟢 Show single passenger
    public function show($id)
    {
        $passenger = Passenger::find($id);

        if (! $passenger || $passenger->is_deleted) {
            return response()->json([
                'success' => false,
                'message' => 'Passenger not found.',
                'data'    => null,
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Passenger retrieved successfully.',
            'data'    => $passenger,
        ], 200);
    }

    // 🟢 Update a passenger
    public function update(Request $request, $id)
    {
        $passenger = Passenger::find($id);

        if (! $passenger || $passenger->is_deleted) {
            return response()->json([
                'success' => false,
                'message' => 'Passenger not found.',
                'data'    => null,
            ], 404);
        }

        $passenger->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Passenger updated successfully.',
            'data'    => $passenger,
        ], 200);
    }

    public function updatePassenger(Request $request)
    {
        $passenger              = Passenger::findOrFail($request->id);
        $passenger->full_name   = $request->full_name;
        $passenger->id_number   = $request->id_number;
        $passenger->nationality = $request->nationality;
        $passenger->remarks     = $request->remarks ?? '';

        if ($request->hasFile('visa_form')) {
            $file                      = $request->file('visa_form');
            $path                      = $file->store('visa_forms', 'public');
            $passenger->visa_form_path = $path;
        }

        $passenger->save();
        $trip = Trip::find($passenger->trip_id);
        $this->pdf($trip);

        return response()->json(['message' => 'Updated']);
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
        $this->pdf($trip);

        return response()->json([
            'message' => 'Trip updated successfully',
            'data'    => $trip,
        ]);
    }

    // 🔴 Soft Delete Passenger
    public function destroy($id): JsonResponse
    {
        $passenger = Passenger::find($id);

        if (! $passenger || $passenger->is_deleted) {
            return response()->json([
                'success' => false,
                'message' => 'Passenger not found.',
                'data'    => null,
            ], 404);
        }

        $passenger->update(['is_deleted' => true]);

        return response()->json([
            'success' => true,
            'message' => 'Passenger soft-deleted successfully.',
            'data'    => null,
        ], 200);
    }
}
