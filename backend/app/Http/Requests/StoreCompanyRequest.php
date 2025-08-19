<?php
// app/Http/Requests/StoreCompanyRequest.php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCompanyRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'name' => 'required|string|max:255',
            // 'letterhead_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            // 'footer_img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'status' => 'required|in:active,inactive'
        ];
    }
}