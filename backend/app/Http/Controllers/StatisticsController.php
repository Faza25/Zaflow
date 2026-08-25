<?php

namespace App\Http\Controllers;

use App\Models\ExchangeRate;
use Illuminate\Http\Request;

class StatisticsController extends Controller
{
    public function __invoke(Request $request)
    {
        $start = now()->startOfMonth()->subMonths(11);
        $transactions = $request->user()->transactions()
            ->with('platform:id,name,category,color')
            ->whereDate('transaction_date', '>=', $start)
            ->get();

        $defaults = ['USD'=>1,'IDR'=>16300,'EUR'=>0.86,'GBP'=>0.74,'SGD'=>1.28,'AUD'=>1.53,'JPY'=>147.2];
        $latestDate = ExchangeRate::max('effective_date');
        $stored = $latestDate
            ? ExchangeRate::where('currency_from','USD')->whereDate('effective_date',$latestDate)->pluck('rate','currency_to')->map(fn($v)=>(float)$v)->all()
            : [];
        $rates = array_replace($defaults, $stored);
        $toIdr = fn($transaction) => (float)$transaction->amount * ($rates['IDR'] / ($rates[$transaction->currency] ?? 1));

        $months = collect(range(0, 11))->map(function ($offset) use ($start, $transactions, $toIdr) {
            $month = $start->copy()->addMonths($offset);
            $items = $transactions->filter(fn($item) => $item->transaction_date->format('Y-m') === $month->format('Y-m'));
            return [
                'month' => $month->format('Y-m'),
                'income' => $items->where('type','income')->sum($toIdr),
                'expense' => $items->where('type','expense')->sum($toIdr),
            ];
        });

        $incomeTransactions = $transactions->where('type', 'income');
        $platforms = $incomeTransactions->groupBy('platform_id')->map(function ($items) use ($toIdr) {
            $platform = $items->first()->platform;
            return ['id'=>$platform?->id,'name'=>$platform?->name ?? 'Platform dihapus','color'=>$platform?->color ?? '#999','value'=>$items->sum($toIdr)];
        })->sortByDesc('value')->values();
        $categories = $incomeTransactions->groupBy(fn($item) => $item->platform?->category ?? 'other')->map(fn($items,$category) => ['category'=>$category,'value'=>$items->sum($toIdr)])->sortByDesc('value')->values();
        $current = $months->last()['income'];
        $previous = $months->get(10)['income'];

        return [
            'currency' => 'IDR',
            'monthly' => $months,
            'platforms' => $platforms,
            'categories' => $categories,
            'summary' => [
                'income_12_months' => $months->sum('income'),
                'expense_12_months' => $months->sum('expense'),
                'current_month_income' => $current,
                'change_percentage' => $previous > 0 ? (($current - $previous) / $previous) * 100 : ($current > 0 ? 100 : 0),
                'average_monthly_income' => $months->avg('income'),
                'best_month' => $months->sortByDesc('income')->first(),
            ],
        ];
    }
}
