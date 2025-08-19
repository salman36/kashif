<table>
    <tr>
        <th colspan="4">بيانات السائق والرحلة</th>
    </tr>
    <tr>
        <td>اسم السائق:<br><strong>{{ $driver->name ?? '---' }}</strong></td>
        <td>رقم الهوية:<br><strong>{{ $driver->id_number ?? '---' }}</strong></td>
        <td>رقم اللوحة:<br><strong>{{ $driver->plate_number ?? '---' }}</strong></td>
        <td>التاريخ:<br><strong>{{ $trip->date ?? '---' }}</strong></td>
    </tr>
    <tr>
        <td colspan="4">خط الرحلة: {{ $trip->from ?? '---' }} → {{ $trip->to ?? '---' }}</td>
    </tr>
</table>
