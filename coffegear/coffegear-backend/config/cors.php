<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    */

    // Paths that are allowed to accept cross-origin requests
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    // HTTP methods that are allowed for CORS
    'allowed_methods' => ['*'],

    // Origins allowed to make requests (use '*' for development)
    'allowed_origins' => ['*'],

    // Patterns to match allowed origins (optional)
    'allowed_origins_patterns' => [],

    // Allowed headers in CORS requests
    'allowed_headers' => ['*'],

    // Headers exposed to the browser
    'exposed_headers' => [],

    // Maximum number of seconds the results of a preflight request can be cached
    'max_age' => 0,

    // Whether cookies or credentials are supported
    'supports_credentials' => false,

];
