<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Python Sandbox
    |--------------------------------------------------------------------------
    |
    | Configuration for the in-browser Python coding sandbox. The sandbox runs
    | user supplied code with the local Python interpreter, bounded by a hard
    | timeout and output limits. This is intended for trusted/local use only.
    |
    */

    'python_binary' => env('SANDBOX_PYTHON_BINARY', 'python'),

    'timeout_seconds' => (int) env('SANDBOX_TIMEOUT_SECONDS', 5),

    'max_output_bytes' => (int) env('SANDBOX_MAX_OUTPUT_BYTES', 20000),

    'allow_network' => (bool) env('SANDBOX_ALLOW_NETWORK', false),

];
