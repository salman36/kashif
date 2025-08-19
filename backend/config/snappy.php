<?php

return [
    /*
     * When set to true, all pdf creation calls will be made
     * using the `SnappyPdf` class, instead of `SnappyImage`.
     */
    'pdf' => [
        'enabled' => true,
        'binary'  => env('SNAPPY_PDF_BINARY', '/usr/local/bin/wkhtmltopdf'), // Adjust path if needed
        'timeout' => false,  // Optional, time limit for generating PDF
        'options' => [
            'no-outline',        // Example option to disable PDF outlines
            'disable-javascript', // Disable JavaScript rendering
        ],
        'env'     => [],
    ],

    /*
     * Configure the paths for the images.
     * (optional)
     */
    'image' => [
        'enabled' => true,
        'binary'  => env('SNAPPY_IMAGE_BINARY', '/usr/local/bin/wkhtmltoimage'),
        'timeout' => false,
        'options' => [],
        'env'     => [],
    ],

    /*
     * The path to your temporary directory for storing generated PDFs.
     * (optional)
     */
    'temp' => [
        'path' => storage_path('app/temp'),
    ],
];
