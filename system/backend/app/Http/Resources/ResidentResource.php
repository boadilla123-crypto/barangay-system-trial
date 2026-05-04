<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ResidentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'uuid' => $this->uuid,
            'full_name' => $this->full_name,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'suffix' => $this->suffix,
            'birthdate' => optional($this->birthdate)->toDateString(),
            'gender' => $this->gender,
            'civil_status' => $this->civil_status,
            'is_voter' => $this->is_voter,
            'profile_image' => $this->profile_image,
            'occupation' => $this->occupation,
            'household' => [
                'id' => $this->household?->id,
                'household_no' => $this->household?->household_no,
                'address' => $this->household?->address,
                'contact_no' => $this->household?->contact_no,
            ],
            'created_at' => optional($this->created_at)->toISOString(),
        ];
    }
}
