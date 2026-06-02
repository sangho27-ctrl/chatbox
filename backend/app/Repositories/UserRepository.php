<?php

namespace App\Repositories;

use App\Models\User;

class UserRepository extends BaseRepository
{
    public function model()
    {
        return new User();
    }

    public function findByEmail($email)
    {
        return User::where('email', $email)->first();
    }
}
