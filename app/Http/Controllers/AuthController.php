<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash; // PENTING: Wajib dipanggil untuk ngecek password!

class AuthController extends Controller
{
    /**
     * Method untuk handle pendaftaran user baru (Register)
     */
    public function register(Request $request)
    {
        $validate = $request->validate([
            'name'     => 'required|max:255',
            'email'    => 'required|email|unique:users',
            'password' => 'required|confirmed'
        ]);

        $user = User::create($validate);

        $token = $user->createToken($request->name);

        return [
            'user'  => $user,
            'token' => $token->plainTextToken
        ];
    }

    /**
     * Method untuk handle masuk akun (Login)
     */
    public function login(Request $request)
    {
        // 1. Validasi input email dan password dari form login
        $request->validate([
            'email'    => 'required|email|exists:users', // Pastikan emailnya emang terdaftar di tabel users
            'password' => 'required'
        ]);

        // 2. Cari data user berdasarkan email yang diinput
        $user = User::where('email', $request->email)->first();

        // 3. Cek apakah user ketemu, dan apakah password-nya cocok dengan yang di-hash di database
        if (!$user || !Hash::check($request->password, $user->password)) {
            return [
                'errors' => [
                    'email' => ['The provided credentials are incorrect.']
                ]
            ];
        }

        // 4. Jika sukses lolos cek password, generate token baru
        $token = $user->createToken($user->name);

        // 5. Return data user beserta login token-nya
        return [
            'user'  => $user,
            'token' => $token->plainTextToken
        ];
    }

    /**
     * Method untuk handle keluar akun (Logout)
     */
    public function logout(Request $request)
    {
        // Menghapus token yang sedang digunakan untuk login saat ini
        $request->user()->currentAccessToken()->delete();

        return [
            'message' => 'You are logged out.'
        ];
    }
}
