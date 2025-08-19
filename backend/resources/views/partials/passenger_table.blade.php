<h3>قائمة الركاب (الطرف الثاني)</h3>
<table>
    <tr>
        <th width="10%">م</th>
        <th width="35%">اسم الراكب</th>
        <th width="25%">جنسية الراكب</th>
        <th width="30%">رقم الهوية</th>
    </tr>
    @foreach($passengers as $index => $passenger)
    <tr>
        <td>{{ $index + 1 }}.</td>
        <td>{{ $passenger->name }}</td>
        <td>{{ $passenger->nationality }}</td>
        <td>{{ $passenger->id_number }}</td>
    </tr>
    @if(!empty($passenger->remarks))
    <tr>
        <td></td>
        <td colspan="3">{{ $passenger->remarks }}</td>
    </tr>
    @endif
    @endforeach

    @for($i = count($passengers); $i < 15; $i++)
    <tr>
        <td>{{ $i + 1 }}.</td>
        <td></td>
        <td></td>
        <td></td>
    </tr>
    @endfor
</table>
