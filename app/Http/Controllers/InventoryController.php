<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Inventory;

class InventoryController extends Controller
{
    public function index()
    {
        $inventories = Inventory::all();
        return Inertia::render('Inventory/Index', compact('inventories'));
    }

    public function create()
    {
        return Inertia::render('Inventory/Create', []);
    }

    public function store(Request $request)
    {
    $validated = $request->validate([
        'car_model' => 'required|string|max:255',
        'service_type' => 'required|string|max:255',
        'price' => 'required|numeric',
        'description' => 'nullable|string',
    ]);

    Inventory::create($validated);

    return redirect()->route('inventory.index') ->with('message', 'A New Job Created Successfully.');
    }

    public function edit(Inventory $inventory)
    {
        return Inertia::render('Inventory/Edit', compact('inventory'));
    }

    public function update(Request $request, Inventory $inventory)
    {
        $validated = $request->validate([
            'car_model' => 'required|string|max:255',
            'service_type' => 'required|string|max:255',
            'price' => 'required|numeric',
            'description' => 'nullable|string',
        ]);

        $inventory->update($validated);

        return redirect()->route('inventory.index')->with('message', 'Job Updated Successfully.');
    }

    public function destroy(Inventory $inventory)
    {
        $inventory->delete();
        return redirect()->route('inventory.index')->with('message', 'Job Deleted Successfully.');
    }
}
