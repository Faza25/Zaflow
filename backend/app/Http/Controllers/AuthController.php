<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request) {
        $data = $request->validate(['name'=>'required|string|max:100','email'=>'required|email|unique:users','password'=>'required|min:8|confirmed']);
        $user = User::create($data);
        return response()->json(['user'=>$user,'token'=>$user->createToken('saldo-freelance')->plainTextToken], 201);
    }
    public function login(Request $request) {
        $data = $request->validate(['email'=>'required|email','password'=>'required']);
        $user = User::where('email', $data['email'])->first();
        if (!$user || !Hash::check($data['password'], $user->password)) throw ValidationException::withMessages(['email'=>['Email atau kata sandi tidak tepat.']]);
        return ['user'=>$user,'token'=>$user->createToken('saldo-freelance')->plainTextToken];
    }
    public function logout(Request $request) { $request->user()->currentAccessToken()->delete(); return response()->noContent(); }
    public function forgotPassword(Request $request) {
        $data=$request->validate(['email'=>'required|email|exists:users,email']);
        $token=Str::random(64);
        DB::table('password_reset_tokens')->updateOrInsert(['email'=>$data['email']],['token'=>Hash::make($token),'created_at'=>now()]);
        return ['message'=>'Token reset dibuat untuk penggunaan lokal.','token'=>$token];
    }
    public function resetPassword(Request $request) {
        $data=$request->validate(['email'=>'required|email','token'=>'required','password'=>'required|min:8|confirmed']);
        $record=DB::table('password_reset_tokens')->where('email',$data['email'])->first();
        if(!$record||!Hash::check($data['token'],$record->token)||now()->diffInMinutes($record->created_at)>60) throw ValidationException::withMessages(['token'=>['Token reset tidak valid atau kedaluwarsa.']]);
        User::where('email',$data['email'])->update(['password'=>Hash::make($data['password'])]);
        DB::table('password_reset_tokens')->where('email',$data['email'])->delete();
        return ['message'=>'Kata sandi berhasil diubah.'];
    }
    public function update(Request $request) {
        $user=$request->user();
        $data=$request->validate(['name'=>'sometimes|required|string|max:100','email'=>'sometimes|required|email|unique:users,email,'.$user->id,'password'=>'nullable|min:8|confirmed']);
        if (empty($data['password'])) unset($data['password']);
        $user->update($data); return $user->fresh();
    }
}
