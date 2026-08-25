<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PlatformCheckIn extends Model
{
    protected $fillable = ['user_id', 'platform_id', 'check_in_date'];
    protected $casts = ['check_in_date' => 'date:Y-m-d'];

    public function user() { return $this->belongsTo(User::class); }
    public function platform() { return $this->belongsTo(Platform::class); }
}
