<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePassengerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'driver_id'         => 'required|integer',
            'pdf_id'            => 'nullable|integer',

            'passengers'        => 'required|array|min:1',
            'passengers.*.date' => 'required|date',
            'passengers.*.id_type' => 'required|in:passport,akama,visa,other',
            'passengers.*.id_number' => 'required|string|max:100',
            'passengers.*.nationality' => 'nullable|string|max:100',
            'passengers.*.first_name' => 'nullable|string|max:100',
            'passengers.*.full_name' => 'nullable|string|max:255',
            'passengers.*.visa_form' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'passengers.*.id_type.in' => 'ID Type must be passport, akama, visa, or other.',
            'passengers.*.visa_form.mimes' => 'Visa form must be a JPG, PNG, or PDF file.',
        ];
    }
}
