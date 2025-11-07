import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL, IMG_URL } from "../config";

const OrderDetails = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.post(
          `${BASE_URL}/order`,
          {},
          { headers: { Authorization: token } }
        );

        const data = res.data?.orderHistory || [];

        const formatted = data.map((order) => ({
          order_id: order.order_id,
          date: order.purchase_date,
          status: order.transactions?.[0]?.txStatus || "UNKNOWN",
          items: order.items.map((item) => ({
            ...item,
            price: (() => {
              try {
                const parsed = JSON.parse(item.final_rate);
                return parsed[0]?.finalRate || 0;
              } catch {
                return 0;
              }
            })(),
          })),
        }));

        formatted.sort((a, b) => new Date(b.date) - new Date(a.date));
        setOrders(formatted);
      } catch (err) {
        console.error("Fetch error:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "SUCCESS":
        return "badge bg-success text-white";
      case "FAILED":
        return "badge bg-danger text-white";
      case "WAITING":
        return "badge bg-warning text-dark";
      default:
        return "badge bg-secondary text-white";
    }
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4 text-center">Order Details</h2>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-dark" role="status"></div>
          <p className="mt-3">Loading orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <p className="text-center">No orders found.</p>
      ) : (
        <div className="order-group-list">
          {orders.map((order, index) => (
            <div key={index} className="order-group shadow-sm p-4 mb-4 rounded-4 bg-white">
              <div className="d-flex justify-content-between flex-wrap mb-3">
                <div className="mb-2">
                  <strong>Order ID:</strong> {order.order_id}
                </div>
                <div className="mb-2">
                  <strong>Date:</strong>{" "}
                  {new Date(order.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-pill fw-bold ${getStatusBadgeClass(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="d-flex align-items-center justify-content-between py-2 border-top"
                >
                  <div className="d-flex align-items-center gap-3 flex-grow-1" style={{ minWidth: 0 }}>
                    <img
                      src={item.image ? `${IMG_URL}/uploads/${item.image}` : "/fallback.jpg"}
                      alt={item.product_name}
                      className="order-img"
                      style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "6px" }}
                    />
                    <span
                      className="fw-semibold text-truncate"
                      style={{ maxWidth: "240px" }}
                      title={item.product_name}
                    >
                      {item.product_name}
                    </span>
                  </div>

                  <div className="text-end small text-muted" style={{ minWidth: "100px" }}>
                    Qty: {item.quantity}
                    <br />
                    ₹ {Number(item.price).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
