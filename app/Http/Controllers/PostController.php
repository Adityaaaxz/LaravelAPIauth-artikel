<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate; // WAJIB TAMBAH INI UNTUK GATE AUTHORIZE
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PostController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [

            new Middleware('auth:sanctum', except: ['index', 'show']),
        ];
    }


    public function index()
    {
        return Post::all();
    }


    public function store(Request $request)
    {
        $validate = $request->validate([
            'title' => 'required|max:255',
            'body'  => 'required'
        ]);

        $post = $request->user()->posts()->create($validate);

        return $post;
    }


    public function show(Post $post)
    {
        return $post;
    }


    public function update(Request $request, Post $post)
    {

        Gate::authorize('modify', $post);

        $validate = $request->validate([
            'title' => 'required|max:255',
            'body'  => 'required'
        ]);

        $post->update($validate);

        return $post;
    }


    public function destroy(Post $post)
    {

        Gate::authorize('modify', $post);

        $post->delete();

        return ['message' => 'Post was Deleted!'];
    }
}
