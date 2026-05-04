<?php

namespace Database\Factories;

use App\Models\Household;
use App\Models\Resident;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ResidentFactory extends Factory
{
    protected $model = Resident::class;

    public function definition(): array
    {
        return [
            'uuid' => Str::uuid()->toString(),
            'household_id' => Household::factory(),
            'first_name' => fake()->firstName(),
            'last_name' => fake()->lastName(),
            'suffix' => fake()->optional()->randomElement(['Jr.', 'Sr.', 'III']),
            'birthdate' => fake()->date(),
            'gender' => fake()->randomElement(['male', 'female', 'other']),
            'civil_status' => fake()->randomElement(['single', 'married', 'widowed', 'separated']),
            'is_voter' => fake()->boolean(),
            'profile_image' => fake()->optional()->imageUrl(300, 300, 'people'),
            'occupation' => fake()->jobTitle(),
        ];
    }
}
