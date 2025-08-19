import React, { useState } from "react";
import PdfPreview from "./PdfPreview";
import "./PdfPreview.css";

const PdfPreviewModal = ({ driver, trip, passengers, qrUrl, headerImg, ekadBase64, kashifBase64, theme }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <button onClick={handleOpenModal} disabled={isSaving} className={`btn ${theme}`}>
        {isSaving ? "Saving..." : "PDF Preview"}
      </button>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={handleCloseModal}>×</button>
            <PdfPreview
              driver={driver}
              trip={trip}
              passengers={passengers}
              qrUrl={qrUrl}
              headerImg={headerImg}
              ekadBase64={ekadBase64}
              kashifBase64={kashifBase64}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default PdfPreviewModal;
