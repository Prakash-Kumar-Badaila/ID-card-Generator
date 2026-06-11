import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { QRCodeCanvas } from "qrcode.react";

function IDCard({ student }) {
  const cardRef = useRef();

  if (!student) return <p>Loading...</p>;

  const downloadPDF = async () => {
      await new Promise((r) => setTimeout(r, 500)); // wait for image

    const canvas = await html2canvas(cardRef.current, { scale: 2,  useCORS: true, });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("portrait", "mm", "a4");

    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, "PNG", 10, 10, width - 20, height - 20);

    pdf.save(`${student.name}_ID_Card.pdf`);
  };

  return (
    <div>
      {/* ID CARD */}
      <div ref={cardRef} className="border w-80 p-4 bg-white shadow-lg">
        <h2 className="text-center font-bold">THapathali Engineering Campus</h2>

        <div className="flex justify-center mt-2">
          <img
            src={student.photo}
            alt="student"
            className="w-24 h-24 rounded-full border"
              crossOrigin="anonymous"
          />
        </div>

        <div className="mt-3 text-sm">
          <p><b>Name:</b> {student.name}</p>
          <p><b>ID:</b> {student.student_id}</p>
          <p><b>Class:</b> {student.class_name}</p>
          <p><b>Roll:</b> {student.roll_no}</p>
        </div>

        <div className="flex justify-center mt-3">
          <QRCodeCanvas value={student.student_id} size={80} />
        </div>
      </div>

      {/* BUTTON */}
      <button
        onClick={downloadPDF}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Download PDF
      </button>
    </div>
  );
}

export default IDCard;