<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreResidentRequest;
use App\Http\Resources\ResidentResource;
use App\Models\Resident;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ResidentController extends Controller
{
    public function index(Request $request)
    {
        $perPage = (int) $request->integer('per_page', 10);
        $search = trim((string) $request->query('search', ''));

        $residents = Resident::query()
            ->with('household')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($sub) use ($search) {
                    $sub->where('first_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%")
                        ->orWhere('occupation', 'like', "%{$search}%")
                        ->orWhere('uuid', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(max($perPage, 1))
            ->withQueryString();

        return ResidentResource::collection($residents);
    }

    public function store(StoreResidentRequest $request)
    {
        $resident = Resident::create([
            ...$request->validated(),
            'uuid' => Str::uuid()->toString(),
            'is_voter' => $request->boolean('is_voter'),
        ]);

        return (new ResidentResource($resident->load('household')))
            ->response()
            ->setStatusCode(201);
    }
}
