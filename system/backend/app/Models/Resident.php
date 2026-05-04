<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Resident extends Model
{
    use HasFactory;

    protected $fillable = [
        'uuid',
        'household_id',
        'first_name',
        'last_name',
        'suffix',
        'birthdate',
        'gender',
        'civil_status',
        'is_voter',
        'profile_image',
        'occupation',
    ];

    protected function casts(): array
    {
        return [
            'birthdate' => 'date',
            'is_voter' => 'boolean',
        ];
    }

    public function household(): BelongsTo
    {
        return $this->belongsTo(Household::class);
    }

    public function getFullNameAttribute(): string
    {
        return trim(implode(' ', array_filter([
            $this->first_name,
            $this->last_name,
            $this->suffix,
        ])));
    }
}
