<?php

namespace App\Repositories\Contracts;

interface RepositoryInterface
{
    public function all($skip = 0, $take = 15);
    public function find($id);
    public function findBy($column, $value);
    public function create($data);
    public function update($id, $data);
    public function delete($id);
    public function search($keyword, $columns = [], $skip = 0, $take = 15);
}
