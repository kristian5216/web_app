<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        'http://localhost:3000', // Development
        'https://your-frontend-domain.vercel.app', // Production - replace with your actual domain
        'https://your-frontend-domain.herokuapp.com', // If using Heroku
        'https://your-frontend-domain.railway.app', // If using Railway
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,
    
    'allow_credentials' => true,
];
