<?php

namespace App\Repositories;

use App\Repositories\Contracts\RepositoryInterface;
use Illuminate\Database\Eloquent\Model;

abstract class BaseRepository implements RepositoryInterface
{
    protected Model $model;

    abstract public function model();

    public function __construct()
    {
        $this->model = $this->model();
    }

    public function all($skip = 0, $take = 15)
    {
        return $this->model
            ->skip($skip)
            ->take($take)
            ->get();
    }

    public function find($id)
    {
        return $this->model->find($id);
    }

    public function findBy($column, $value)
    {
        return $this->model->where($column, $value)->first();
    }

    public function create($data)
    {
        return $this->model->create($data);
    }

    public function update($id, $data)
    {
        $record = $this->find($id);
        if ($record) {
            $record->update($data);
            return $record;
        }
        return null;
    }

    public function delete($id)
    {
        return $this->model->destroy($id);
    }

    public function search($keyword, $columns = [], $skip = 0, $take = 15)
    {
        $query = $this->model;

        if (!empty($columns)) {
            $query = $query->where(function ($q) use ($keyword, $columns) {
                foreach ($columns as $column) {
                    $q->orWhere($column, 'LIKE', '%' . $keyword . '%');
                }
            });
        }

        return $query->skip($skip)->take($take)->get();
    }
}
