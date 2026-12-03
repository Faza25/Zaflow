<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class PlatformSurveyProfileController extends Controller
{
    public function update(Request $request, int $id)
    {
        $platform = $request->user()->platforms()->findOrFail($id);
        if ($platform->category !== 'survey') {
            throw ValidationException::withMessages([
                'platform' => ['Profil survei hanya dapat disimpan pada kategori Survei Online.'],
            ]);
        }

        $validated = $request->validate([
            'website_url' => 'nullable|url:http,https|max:500',
            'birth_date' => 'nullable|date|before:today',
            'gender' => 'nullable|string|max:50',
            'country' => 'nullable|string|max:100',
            'city' => 'nullable|string|max:100',
            'marital_status' => 'nullable|string|max:50',
            'education' => 'nullable|string|max:100',
            'occupation' => 'nullable|string|max:120',
            'employment_status' => 'nullable|string|max:80',
            'income_range' => 'nullable|string|max:100',
            'household_size' => 'nullable|integer|min:1|max:99',
            'notes' => 'nullable|string|max:1000',
        ]);

        $websiteUrl = $validated['website_url'] ?? null;
        unset($validated['website_url']);
        $platform->update([
            'website_url' => $websiteUrl,
            'survey_profile' => array_filter($validated, fn ($value) => $value !== null && $value !== ''),
        ]);

        return $platform->fresh();
    }
}
