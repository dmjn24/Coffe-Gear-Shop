<?php

namespace App\Filters;

use Illuminate\Support\Str;

abstract class QueryFilter
{
    protected $query;

    public function __construct($query)
    {
        $this->query = $query;
    }

    public function apply(array $filters)
    {
        foreach ($filters as $key => $value) {
            if ($value === null || $value === '') {
                continue;
            }

            $method = 'filter' . Str::studly($key);

            if (method_exists($this, $method)) {
                $this->$method($value);
            }
        }

        return $this->query;
    }
}
