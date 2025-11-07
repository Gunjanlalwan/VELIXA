import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";
import { BASE_URL } from "../config";
import axios from "axios";

const ConfirmOrder = () => {
  const [purchaseDetails, setPurchaseDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const authToken = localStorage.getItem("token");
  const urlParams = new URLSearchParams(window.location.search);
  const order_id = urlParams.get("order_id");

  useEffect(() => {
    const fetchPurchaseDetails = async () => {
      if (!order_id) {
        setError("Order ID is missing in the URL!");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.post(
          `${BASE_URL}/getPurchaseDetails`,
          { order_id },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${authToken}`,
            },
          }
        );
        setPurchaseDetails(response.data.purchase_History);
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("Failed to fetch order details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPurchaseDetails();
  }, [order_id, authToken]);

  const status = purchaseDetails?.transaction_status?.toUpperCase();

  useEffect(() => {
    if (status === "SUCCESS") {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [status]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <h4>Loading your order details...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>{error}</h4>
        <Link to="/shop" className="btn main-btn mt-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const billing = purchaseDetails?.billing_details;

  let title = "Your Order Has Been Placed!";
  let message = "Thank you for shopping with us.";
  let statusClass = "text-success";
  let icon = "✓";
  let iconBgClass = "bg-success";

  if (status === "FAILED") {
    title = "Payment Failed";
    message = "Unfortunately, your payment was not successful. Please try again.";
    statusClass = "text-danger";
    icon = "✕";
    iconBgClass = "bg-danger";
  } else if (status === "PENDING") {
    title = "Payment Pending";
    message = "Your payment is being processed. We’ll update you shortly.";
    statusClass = "text-warning";
    icon = "!";
    iconBgClass = "bg-warning text-dark";
  }

  return (
    <div className="order-success-wrapper container-fluid py-5">
      <div className="order-success-card container text-center p-4 shadow rounded bg-light">
        <div className="checkmark-wrapper mb-3">
          <div className={`checkmark ${iconBgClass} text-white rounded-circle d-inline-flex justify-content-center align-items-center`} style={{ width: "60px", height: "60px", fontSize: "30px" }}>
            {icon}
          </div>
        </div>

        <h2 className={`order-title fw-bold ${statusClass}`}>{title}</h2>
        <p className="order-message">{message}</p>

        <div className="order-success-summary d-flex justify-content-center mt-4">
          <ul className="order-summary-list text-start list-unstyled border p-3 rounded bg-white" style={{ maxWidth: "500px" }}>
            <h4 className="order-summary-heading mb-3">Order Summary</h4>
            <li><strong>Order ID:</strong> {purchaseDetails.order_id}</li>
            <li><strong>Order Date:</strong> {new Date(purchaseDetails.purchase_date).toLocaleString()}</li>
            <li><strong>Payment Status:</strong> {status || "Pending"}</li>
            {billing && (
              <>
                <li><strong>Customer Name:</strong> {billing.FirstName} {billing.lastName}</li>
                <li><strong>Email:</strong> {billing.email}</li>
                <li><strong>Phone:</strong> {billing.phoneNumber}</li>
                <li><strong>Address:</strong> {billing.Address}, {billing.city}, {billing.state}, {billing.country} - {billing.postcode}</li>
              </>
            )}
          </ul>
        </div>

        <Link to="/shop" className="btn main-btn mt-4">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ConfirmOrder;
