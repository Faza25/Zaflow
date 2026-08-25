<?php

namespace App\Http\Controllers;

use App\Models\ExchangeRate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ExchangeRateController extends Controller
{
    private array $fallback=['USD'=>1,'IDR'=>16300,'EUR'=>0.86,'GBP'=>0.74,'SGD'=>1.28,'AUD'=>1.53,'JPY'=>147.2];
    public function index() { return ['base'=>'USD','rates'=>$this->rates(),'updated_at'=>now()->toDateString()]; }
    public function convert(Request $request) { $d=$request->validate(['amount'=>'required|numeric|min:0','from'=>'required|size:3','to'=>'required|size:3']);$rates=$this->rates();$from=strtoupper($d['from']);$to=strtoupper($d['to']);abort_unless(isset($rates[$from],$rates[$to]),422,'Mata uang belum didukung.');return ['amount'=>(float)$d['amount'],'from'=>$from,'to'=>$to,'rate'=>$rates[$to]/$rates[$from],'result'=>(float)$d['amount']*$rates[$to]/$rates[$from]]; }
    private function rates(): array {
        $cached=ExchangeRate::where('currency_from','USD')->whereDate('effective_date',today())->pluck('rate','currency_to')->map(fn($v)=>(float)$v)->all();
        if($cached) return ['USD'=>1]+$cached;
        try {$json=Http::timeout(4)->get('https://open.er-api.com/v6/latest/USD')->throw()->json();$rates=array_intersect_key($json['rates']??[],$this->fallback);} catch(\Throwable) {$rates=$this->fallback;}
        foreach($rates as $to=>$rate) ExchangeRate::updateOrCreate(['currency_from'=>'USD','currency_to'=>$to,'effective_date'=>today()],['rate'=>$rate]);
        return $rates;
    }
}
