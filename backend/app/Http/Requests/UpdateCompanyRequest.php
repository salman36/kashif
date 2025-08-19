<?php
// app/Http/Requests/UpdateCompanyRequest.php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCompanyRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'name' => 'sometimes|required|string|max:255',
            // 'letterhead_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            // 'footer_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'status' => 'sometimes|required|in:active,inactive'
        ];
    }
}
