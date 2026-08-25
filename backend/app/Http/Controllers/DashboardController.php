<?php

namespace App\Http\Controllers;

use App\Models\ExchangeRate;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request) {
        $transactions=$request->user()->transactions()->get();
        $defaults=['USD'=>1,'IDR'=>16300,'EUR'=>0.86,'GBP'=>0.74,'SGD'=>1.28,'AUD'=>1.53,'JPY'=>147.2];
        $stored=ExchangeRate::where('currency_from','USD')->whereDate('effective_date',ExchangeRate::max('effective_date'))->pluck('rate','currency_to')->map(fn($v)=>(float)$v)->all();
        $rates=array_replace($defaults,$stored);
        $toIdr=fn($transaction)=>(float)$transaction->amount*($rates['IDR']/($rates[$transaction->currency]??1));
        return [
            'currency'=>'IDR',
            'total_income'=>$transactions->where('type','income')->sum($toIdr),
            'total_expense'=>$transactions->where('type','expense')->sum($toIdr),
            'transaction_count'=>$transactions->count(),
            'recent'=>$request->user()->transactions()->with('platform:id,name,color')->latest('transaction_date')->limit(5)->get(),
        ];
    }
}
