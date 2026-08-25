<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlatformCheckInController extends Controller
{
    public function toggle(Request $request, int $id)
    {
        $platform = $request->user()->platforms()->findOrFail($id);
        $today = today()->toDateString();
        $checkIn = $platform->checkIns()
            ->where('user_id', $request->user()->id)
            ->whereDate('check_in_date', $today)
            ->first();

        if ($checkIn) {
            $checkIn->delete();
            return ['checked_in_today' => false, 'check_in_date' => null];
        }

        $created = $platform->checkIns()->create([
            'user_id' => $request->user()->id,
            'check_in_date' => $today,
        ]);

        return ['checked_in_today' => true, 'check_in_date' => $created->check_in_date];
    }
}
