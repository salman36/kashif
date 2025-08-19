import React from "react";
import "./PdfPreview.css";

const PdfPreview = ({
  driver,
  trip,
  passengers,
  qrUrl,
  headerImg,
  footerImg,
  ekadBase64,
  kashifBase64,
}) => {
  const renderPassengers = () => {
    const rows = [];
    const totalRows = 15;

    passengers.forEach((passenger, index) => {
      rows.push(
        <tr key={`p-${index}`}>
          <td>{index + 1}.</td>
          <td>{passenger.full_name ?? "---"}</td>
          <td colSpan={2}>{passenger.nationality ?? "---"}</td>
          <td colSpan={2}>{passenger.id_number ?? "---"}</td>
        </tr>
      );

      if (passenger.remarks && passenger.remarks.trim() !== "") {
        rows.push(
          <tr key={`p-remarks-${index}`}>
            <td></td>
            <td colSpan={5} style={{ fontStyle: "italic" }}>
              {passenger.remarks}
            </td>
          </tr>
        );
      }
    });

    // Fill empty rows if less than 15 passengers
    for (let i = passengers.length; i < totalRows; i++) {
      rows.push(
        <tr key={`empty-${i}`}>
          <td>{i + 1}.</td>
          <td colSpan="5">&nbsp;</td>
        </tr>
      );
    }

    return rows;
  };

  const renderHeader = () => (
    <div className="header" style={{ backgroundImage: `url(${headerImg})` }}>
      {qrUrl && (
        <img
          src={`https://api.qrserver.com/v1/create-qr-code/?data=${qrUrl}&size=150x150`}
          alt="QR Code"
          className="qr"
        />
      )}
    </div>
  );

  const renderLegalText = () => (
    <div className="legal-text">
      <p>
        بناء على المادة التاسعة والثلاثون والمادة الأربعون من اللائحة المنظمة
        لنشاط النقل المتخصص وتأجير وتوجيه الحافلات، تم إبرام عقد النقل بين الطرف
        الأول / مؤسسة شركة فواز بن صنھات الشيباني للنقل البري ممثلة في سائقها
        الموضحة بياناته في الجدول وبين الطرف الثاني أو الأطراف الموضحة بياناتهم
        في الجدول التالي:
      </p>
    </div>
  );

  const renderDriverAndTripTable = () => (
    <table>
      <thead>
        <tr>
          <th colSpan="6">بيانات السائق والرحلة</th>
        </tr>
        <tr>
          <td>
            اسم السائق:
            <br />
            <strong>{driver?.name ?? "---"}</strong>
          </td>
          <td>
            رقم الهوية:
            <br />
            <strong>{driver?.akama_number ?? "---"}</strong>
          </td>
          <td>
            رقم اللوحة:
            <br />
            <strong>{driver?.car_number ?? "---"}</strong>
          </td>
          <td>
            رقم الجوال:
            <br />
            <strong>{driver?.phone_number ?? "---"}</strong>
          </td>
          <td>
            موديل السيارة:
            <br />
            <strong>{driver?.car_model ?? "---"}</strong>
          </td>
          <td>
            التاريخ:
            <br />
            <strong>{trip?.date ?? "---"}</strong>
          </td>
        </tr>
        <tr>
          <td colSpan="6">
            خط الرحلة: {trip?.from ?? "---"} → {trip?.to ?? "---"}
          </td>
        </tr>
        <tr>
          <th>م</th>
          <th>اسم الراكب</th>
          <th colSpan={2}>جنسية الراكب</th>
          <th colSpan={2}>رقم الهوية</th>
        </tr>
      </thead>
      <tbody>{renderPassengers()}</tbody>
    </table>
  );

  const renderFooter = () => (
    <div className="signature-box">
      <p>شركة فواز بن صنهات الشيباني للنقل البري:</p>
      <div
        className="stamp"
        style={{ backgroundImage: `url(${footerImg})` }}
      ></div>
    </div>
  );

  return (
    <div className="contract-container">
      {driver?.can_generate_aqd && (
        <div className="page">
          {renderHeader()}
          <div className="logo-heading">
            <img src={ekadBase64} alt="Ekad Header" className="logo" />
          </div>
          {renderLegalText()}
          {renderDriverAndTripTable()}
          {renderFooter()}
        </div>
      )}

      {driver?.can_generate_kashf && (
        <div className="page">
          {renderHeader()}
          <div className="logo-heading">
            <img src={kashifBase64} alt="Kashif Header" className="logo" />
          </div>
          {renderLegalText()}
          {renderDriverAndTripTable()}
          {renderFooter()}
        </div>
      )}
    </div>
  );
};

export default PdfPreview;
