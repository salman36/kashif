<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Settings
    |--------------------------------------------------------------------------
    |
    | Set some default values. It is possible to add all defines that can be set
    | in dompdf_config.inc.php. You can also override the entire config file.
    |
    */
    'custom_font_dir'  => public_path('fonts/arabic'),
    'custom_font_data' => [
        'lateef' => [
            'R'          => 'Lateef-Regular.ttf',
            'useOTL'     => 0xFF, // required for Arabic
            'useKashida' => 75,   // optional
        ],
    ],
    'default_font'     => 'lateef',
    'font_dir'         => base_path('public/fonts/lateef'),
    'font_cache'       => storage_path('fonts'),
    'default_font'     => 'Lateef',
    'show_warnings'    => false, // Throw an Exception on warnings from dompdf

    'public_path'      => null, // Override the public path if needed

    /*
     * Dejavu Sans font is missing glyphs for converted entities, turn it off if you need to show € and £.
     */
    'convert_entities' => true,

    'options'          => [
        'defaultMediaType'       => 'screen',
        'defaultPaperSize'       => 'a4',
        'isHtml5ParserEnabled'   => true,
        'isRemoteEnabled'        => true,
        'isPhpEnabled'           => true,
        'enable_font_subsetting' => false,
        'pdf_backend'            => 'CPDF', // Or 'GD'
    ],

];
