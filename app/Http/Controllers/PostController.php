<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate; // WAJIB TAMBAH INI UNTUK GATE AUTHORIZE
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PostController extends Controller implements HasMiddleware
{
    /**
     * Mengatur middleware Sanctum untuk mengamankan route tertentu
     */
    public static function middleware(): array
    {
        return [
            // Kunci method store, update, dan destroy. index & show aman diakses publik
            new Middleware('auth:sanctum', except: ['index', 'show']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Post::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'title' => 'required|max:255',
            'body'  => 'required'
        ]);

        // Menyimpan postingan lewat relasi user agar user_id otomatis terisi
        $post = $request->user()->posts()->create($validate);

        return $post;
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        return $post;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Post $post)
    {
        // Cek policy dulu apakah user ini yang punya post-nya
        Gate::authorize('modify', $post);

        $validate = $request->validate([
            'title' => 'required|max:255',
            'body'  => 'required'
        ]);

        $post->update($validate);

        return $post;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        // Cek policy dulu apakah user ini yang punya post-nya
        Gate::authorize('modify', $post);

        $post->delete();

        return ['message' => 'Post was Deleted!'];
    }
}