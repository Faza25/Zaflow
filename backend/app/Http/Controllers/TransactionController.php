<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransactionController extends Controller
{
    public function index(Request $request) {
        $q=$request->user()->transactions()->with('platform:id,name,color')->latest('transaction_date')->latest('id');
        if($request->filled('type')) $q->where('type',$request->type);
        if($request->filled('platform_id')) $q->where('platform_id',$request->platform_id);
        return $q->paginate(50);
    }
    public function store(Request $request) {
        $data=$this->validated($request);$platform=$request->user()->platforms()->findOrFail($data['platform_id']);
        $data['currency']=$platform->currency;return response()->json($request->user()->transactions()->create($data)->load('platform'),201);
    }
    public function update(Request $request,int $id) {
        $t=$request->user()->transactions()->findOrFail($id);$data=$this->validated($request);$platform=$request->user()->platforms()->findOrFail($data['platform_id']);$data['currency']=$platform->currency;$t->update($data);return $t->load('platform');
    }
    public function destroy(Request $request,int $id) { $request->user()->transactions()->findOrFail($id)->delete();return response()->noContent(); }
    private function validated(Request $request): array { return $request->validate(['platform_id'=>'required|integer','type'=>'required|in:income,expense','amount'=>'required|numeric|min:0.01|max:999999999999','description'=>'nullable|string|max:255','transaction_date'=>'required|date']); }
}
