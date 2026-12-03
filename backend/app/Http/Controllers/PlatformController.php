<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlatformController extends Controller
{
    public function index(Request $request) {
        return $request->user()->platforms()
            ->withSum(['transactions as income'=>fn($q)=>$q->where('type','income')],'amount')
            ->withSum(['transactions as expense'=>fn($q)=>$q->where('type','expense')],'amount')
            ->withExists(['checkIns as checked_in_today'=>fn($q)=>$q->whereDate('check_in_date',today())])
            ->withMax('checkIns as last_check_in_date', 'check_in_date')
            ->latest()->get()->map(function($p){$p->balance=(float)($p->income??0)-(float)($p->expense??0);return $p;});
    }
    public function store(Request $request) { return response()->json($request->user()->platforms()->create($this->validated($request)),201); }
    public function update(Request $request, int $id) { $p=$request->user()->platforms()->findOrFail($id);$p->update($this->validated($request));return $p; }
    public function destroy(Request $request, int $id) { $request->user()->platforms()->findOrFail($id)->delete();return response()->noContent(); }
    private function validated(Request $request): array { return $request->validate(['name'=>'required|string|max:80','website_url'=>'nullable|url:http,https|max:500','category'=>'required|in:freelance,survey,research,other','currency'=>'required|string|size:3','color'=>'nullable|string|max:20']); }
}
