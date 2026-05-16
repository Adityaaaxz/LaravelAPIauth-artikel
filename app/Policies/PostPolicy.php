<?php

namespace App\Policies;

use App\Models\Post;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class PostPolicy
{
    /**
     * Method custom untuk mengecek apakah user adalah pemilik post.
     * Digunakan oleh Gate::authorize('modify', $post) di PostController.
     */
    public function modify(User $user, Post $post): Response
    {
        return $user->id === $post->user_id
            ? Response::allow()
            : Response::deny('You do not own this post.');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Post $post): bool
    {
        // Bisa juga disamakan kodenya jika ingin memakai method bawaan Laravel
        return $user->id === $post->user_id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Post $post): bool
    {
        // Bisa juga disamakan kodenya jika ingin memakai method bawaan Laravel
        return $user->id === $post->user_id;
    }
}