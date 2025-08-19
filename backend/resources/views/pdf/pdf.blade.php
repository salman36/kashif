<!DOCTYPE html>
<html lang="ar">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="ie=edge" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo&display=swap" rel="stylesheet">
    <title>عقد نقل ركاب</title>

    <style>
        body {
            font-family: 'Cairo', sans-serif;
            direction: rtl;
            font-weight: bold;
            font-size: 14px;
            margin: 0;
            padding: 0;
            text-align: center;
            line-height: 1.5;
        }

        .container {
            padding: 1mm;
            width: 100%;
            max-width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            box-sizing: border-box;
        }

        .header {
            background-image: url('{{ $headerImg }}');
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center;
            height: 25mm;
            border: 1px solid #ddd;
            margin-bottom: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            direction: rtl;
            line-height: 0.8;
        }

        th {
            color: #5D9EDE !important;
        }

        th,
        td {
            border: 2px solid #5D9EDE;
            padding: 6px;
            text-align: center;
            font-size: 12px;
        }

        .legal-text {
            text-align: center;
        }

        .signature-box {
            width: 100%;
            max-width: 100mm;
            height: 40mm;
            margin: 10mm auto 0;
            padding: 4mm;
            text-align: center;
            box-sizing: border-box;
        }

        .stamp {
            text-align: center;
            width: 100%;
            max-width: 100mm;
            height: 40mm;
            background: url("{{ $footerImg ?? '' }}") center/contain no-repeat;
        }

        .reports_heading {
            text-align: center;
            height: 100px;
            width: 200px;
        }

        @media print {
            body {
                margin: 0;
                padding: 0;
                background-repeat: no-repeat;
                background-position: top center;
                background-size: contain;
            }

            .no-print {
                display: none;
            }
        }

        /* Mobile Responsive Styles */
        @media screen and (max-width: 768px) {
            body {
                font-size: 12px;
            }

            .container {
                padding: 2mm;
                width: 100%;
            }

            .header {
                height: 20mm;
            }

            table {
                font-size: 10px;
            }

            th,
            td {
                padding: 4px;
            }

            .signature-box {
                width: 90%;
                height: 30mm;
                margin: 5mm auto 0;
            }

            .stamp {
                height: 30mm;
            }

            img {
                max-width: 100%;
                height: auto;
            }
        }

        @media screen and (max-width: 480px) {
            body {
                font-size: 10px;
            }

            .header {
                height: 15mm;
            }

            table {
                font-size: 8px;
            }

            th,
            td {
                padding: 2px;
            }

            .legal-text p {
                font-size: 9px;
                margin: 5px 0;
            }

            .signature-box {
                height: 25mm;
            }

            .stamp {
                height: 25mm;
            }
        }
    </style>
</head>

<body>
    <div class="container">
        @if (!empty($driver->can_generate_aqd))
            <div class="header"></div>

            <div style="text-align: center; margin-bottom: 10px;">
                <img src="{{ $ekadBase64 }}" alt="Ekad Header" style="width: 50mm; height: 10mm;" />
            </div>

            <div class="legal-text">
                <p>
                    بناء على المادة التاسعة والثالثون والمادة الأربعون من اللائحة المنظمة لنشاط النقل المتخصص وتأجير
                    وتوجيه الحافلات، تم إبرام عقد النقل بين الطرف الأول / مؤسسة شركة فواز بن صنھات الشيباني للنقل البري
                    ممثلة في سائقها الموضحة بياناته في الجدول وبين الطرف الثاني أو الأطراف الموضحة بياناتهم في الجدول
                    التالي:
                </p>
            </div>

            <table>
                <tr>
                    <th colspan="5">بيانات السائق والرحلة</th>
                </tr>
                <tr>
                    <td style="color: #5D9EDE !important;"><strong>اسم السائق</strong></td>
                    <td style="color: #5D9EDE !important;"><strong>رقم الهوية</strong></td>
                    <td style="color: #5D9EDE !important;"><strong>رقم اللوحة</strong></td>

                    <td style="color: #5D9EDE !important;"><strong>رقم الهاتف</strong></td>
                    <td style="color: #5D9EDE !important;"><strong>موديل السيارة</strong></td>
                </tr>
                <tr>
                    <td>{{ $driver->name ?? '---' }}</td>
                    <td>{{ $driver->akama_number ?? '---' }}</td>
                    <td>{{ $driver->car_number ?? '---' }}</td>

                    <td>{{ $driver->phone_number ?? '---' }}</td>
                    <td>{{ $driver->car_model ?? '---' }}</td>
                </tr>

            </table>

            <table>
                <tr>
                    <td style="color: #5D9EDE !important;"><strong>التاريخ </strong></td>

                    <td style="color: #5D9EDE !important;"><strong>الملاحظات</strong></td>
                </tr>
                <tr>
                    <td>{{ $trip->date ?? '---' }}</td>

                    <td>{{ $trip->from ?? '---' }} → {{ $trip->to ?? '---' }}</td>
                </tr>
            </table>

            <table>
    <tr>
        <th>م</th>
        <th>اسم الراكب</th>
        <th>جنسية الراكب</th>
        <th>رقم الهوية</th>
    </tr>

    @for ($i = 0; $i < 15; $i++)
        @if (isset($passengers[$i]))
            <tr>
                <td>{{ $i + 1 }}.</td>
                <td>
                    {{ $passengers[$i]->full_name }}
                    @if (!empty($passengers[$i]->remarks))
                        <br><small>{{ $passengers[$i]->remarks }}</small>
                    @endif
                </td>
                <td>{{ $passengers[$i]->nationality }}</td>
                <td>{{ $passengers[$i]->id_number }}</td>
            </tr>
        @else
            <tr>
                <td>{{ $i + 1 }}.</td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
        @endif
    @endfor
</table>


            <div class="signature-box">
                <div class="stamp"></div>
            </div>
        @endif
    
        <br>

        @if (!empty($driver->can_generate_kashf))
            <div class="header"></div>

            <div style="text-align: center; margin-bottom: 10px;">
                <img src="{{ $kashifBase64 }}" alt="Kashif Header" style="width: 50mm; height: 10mm;" />
            </div>

            <div class="legal-text">
                <p>
                    بناء على المادة التاسعة والثالثون والمادة الأربعون من اللائحة المنظمة لنشاط النقل المتخصص وتأجير
                    وتوجيه الحافلات، تم إبرام عقد النقل بين الطرف الأول / مؤسسة شركة فواز بن صنھات الشيباني للنقل البري
                    ممثلة في سائقها الموضحة بياناته في الجدول وبين الطرف الثاني أو الأطراف الموضحة بياناتهم في الجدول
                    التالي:
                </p>
            </div>

            <table>
                <tr>
                    <th colspan="5">بيانات السائق والرحلة</th>
                </tr>
                <tr>
                    <td style="color: #5D9EDE !important;"><strong>اسم السائق</strong></td>
                    <td style="color: #5D9EDE !important;"><strong>رقم الهوية</strong></td>
                    <td style="color: #5D9EDE !important;"><strong>رقم اللوحة</strong></td>

                    <td style="color: #5D9EDE !important;"><strong>رقم الهاتف</strong></td>
                    <td style="color: #5D9EDE !important;"><strong>موديل السيارة</strong></td>
                </tr>
                <tr>
                    <td>{{ $driver->name ?? '---' }}</td>
                    <td>{{ $driver->akama_number ?? '---' }}</td>
                    <td>{{ $driver->car_number ?? '---' }}</td>

                    <td>{{ $driver->phone_number ?? '---' }}</td>
                    <td>{{ $driver->car_model ?? '---' }}</td>
                </tr>

            </table>

            <table>
                <tr>
                    <td style="color: #5D9EDE !important;"><strong>التاريخ </strong></td>

                    <td style="color: #5D9EDE !important;"><strong>الملاحظات</strong></td>
                </tr>
                <tr>
                    <td>{{ $trip->date ?? '---' }}</td>

                    <td>{{ $trip->from ?? '---' }} → {{ $trip->to ?? '---' }}</td>
                </tr>
            </table>

           <table>
    <tr>
        <th>م</th>
        <th>اسم الراكب</th>
        <th>جنسية الراكب</th>
        <th>رقم الهوية</th>
    </tr>

    @for ($i = 0; $i < 15; $i++)
        @if (isset($passengers[$i]))
            <tr>
                <td>{{ $i + 1 }}.</td>
                <td>
                    {{ $passengers[$i]->full_name }}
                    @if (!empty($passengers[$i]->remarks))
                        <br><small>{{ $passengers[$i]->remarks }}</small>
                    @endif
                </td>
                <td>{{ $passengers[$i]->nationality }}</td>
                <td>{{ $passengers[$i]->id_number }}</td>
            </tr>
        @else
            <tr>
                <td>{{ $i + 1 }}.</td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
        @endif
    @endfor
</table>


            <div class="signature-box">
                <div class="stamp"></div>
            </div>
        @endif
    </div>
</body>

</html>
