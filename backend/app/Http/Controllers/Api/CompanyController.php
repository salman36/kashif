<?php


// app/Http/Controllers/CompanyController.php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CompanyController extends Controller
{

    public function index()
    {
        $baseUrl = config('app.url'); // Gets base URL from .env (e.g., "https://example.com")
        $companies = Company::orderBy('id', 'desc')->get()->map(function ($company) use ($baseUrl) {
            return [
                'id' => $company->id,
                'name' => $company->name,
                'status' => $company->status,
                'letterhead_img' => $company->letterhead_img
                    ? $baseUrl . Storage::url($company->letterhead_img)
                    : null,
                'footer_img' => $company->footer_img
                    ? $baseUrl . Storage::url($company->footer_img)
                    : null,
                'created_at' => $company->created_at,
                'updated_at' => $company->updated_at,
            ];
        });



        return response()->json([
            'success' => true,
            'message' => 'Companies retrieved successfully.',
            'data' => $companies
        ], 200);
    }

    // Create new company
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'letterhead_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'footer_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'status' => 'required|in:active,inactive'
        ]);

        $company = new Company();
        $company->name = $validated['name'];
        $company->status = $validated['status'];

        if ($request->hasFile('letterhead_img')) {
            $company->letterhead_img = $request->file('letterhead_img')->store('company_images', 'public');
        }

        if ($request->hasFile('footer_img')) {
            $company->footer_img = $request->file('footer_img')->store('company_images', 'public');
        }

        $company->save();

        return response()->json([
            'success' => true,
            'message' => 'Company created successfully.',
            'data' => $company
        ], 201);
    }

    // Get single company
    public function show($id)
    {
        $company = Company::find($id);

        if (!$company) {
            return response()->json([
                'success' => false,
                'message' => 'Company not found.',
                'data' => null
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Company retrieved successfully.',
            'data' => $company
        ], 200);
    }

    // Update company
    public function update(Request $request, $id)
    {
        $company = Company::find($id);

        if (!$company) {
            return response()->json([
                'success' => false,
                'message' => 'Company not found.',
                'data' => null
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'letterhead_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'footer_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'status' => 'sometimes|required|in:active,inactive'
        ]);

        if ($request->has('name')) {
            $company->name = $validated['name'];
        }

        if ($request->has('status')) {
            $company->status = $validated['status'];
        }

        if ($request->hasFile('letterhead_img')) {
            // Delete old image if exists
            if ($company->letterhead_img) {
                Storage::disk('public')->delete($company->letterhead_img);
            }
            $company->letterhead_img = $request->file('letterhead_img')->store('company_images', 'public');
        }

        if ($request->hasFile('footer_img')) {
            // Delete old image if exists
            if ($company->footer_img) {
                Storage::disk('public')->delete($company->footer_img);
            }
            $company->footer_img = $request->file('footer_img')->store('company_images', 'public');
        }

        $company->save();

        return response()->json([
            'success' => true,
            'message' => 'Company updated successfully.',
            'data' => $company
        ], 200);
    }

    // Delete company
    public function destroy($id)
    {
        $company = Company::find($id);

        if (!$company) {
            return response()->json([
                'success' => false,
                'message' => 'Company not found.',
                'data' => null
            ], 404);
        }

        // Delete associated images
        if ($company->letterhead_img) {
            Storage::disk('public')->delete($company->letterhead_img);
        }
        if ($company->footer_img) {
            Storage::disk('public')->delete($company->footer_img);
        }

        $company->delete();

        return response()->json([
            'success' => true,
            'message' => 'Company deleted successfully.',
            'data' => null
        ], 200);
    }
}
