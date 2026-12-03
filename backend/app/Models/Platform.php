<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Platform extends Model
{
    protected $fillable = ['name', 'website_url', 'category', 'survey_profile', 'currency', 'color'];
    protected $casts = ['survey_profile' => 'array'];

    public function user() { return $this->belongsTo(User::class); }
    public function transactions() { return $this->hasMany(Transaction::class); }
    public function checkIns() { return $this->hasMany(PlatformCheckIn::class); }
}
