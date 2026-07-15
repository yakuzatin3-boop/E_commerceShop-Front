import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const API =
  import.meta.env.VITE_API_URL?.replace(/\/?$/, "") ||
  "http://127.0.0.1:3000/api";

export default function KHQRPayment() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [qr, setQr] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    generateQR();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apiRequest = async (url, options = {}) => {
    const res = await fetch(`${API}${url}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        ...options.headers,
      },
      ...options,
    });

    const text = await res.text();

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      console.error("Response is not JSON:");
      console.error(text);

      throw new Error(
        `Server returned HTML instead of JSON (HTTP ${res.status})`
      );
    }

    if (!res.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  };

  const generateQR = async () => {
    try {
      setLoading(true);

      const data = await apiRequest(
        `/orders/${orderId}/generate-qr`,
        {
          method: "POST",
        }
      );

      setQr(data.qrImage || "");
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const checkPayment = async () => {
    try {
      const data = await apiRequest(`/orders/${orderId}`);

      const paid =
        data?.order?.paymentStatus === "paid" ||
        data?.paymentStatus === "paid";

      if (paid) {
        toast.success("Payment Successful");
        navigate("/success");
      } else {
        toast("Payment not completed yet");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-20 p-6 border rounded-xl shadow">
      <h2 className="text-2xl font-bold text-center mb-6">
        KHQR Payment
      </h2>

      {loading ? (
        <div className="text-center py-10">
          <p>Loading QR Code...</p>
        </div>
      ) : qr ? (
        <>
          <img
            src={qr}
            alt="KHQR Code"
            className="mx-auto w-72 h-72 object-contain"
          />

          <button
            onClick={checkPayment}
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
          >
            I Have Paid
          </button>
        </>
      ) : (
        <div className="text-center">
          <p className="text-red-500 mb-4">
            Failed to generate QR Code.
          </p>

          <button
            onClick={generateQR}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
}