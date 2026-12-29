// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState({
//     text: "",
//     type: "",
//   });

//   const statusMap = {
//     pending: "در انتظار پرداخت",
//     paid: "پرداخت شده",
//     failed: "ناموفق",
//     cancelled: "لغو شده",
//   };

//   const [page, setPage] = useState(1);
//   const [totalOrders, setTotalOrders] = useState(0);
//   const totalPages = Math.ceil(totalOrders / 5);

//   const getOrders = async () => {
//     try {
//       setLoading(true);
//       const res = await fetch(`/api/admin/orders?page=${page}`);
//       const data = await res.json();

//       if (!data.success) {
//         setMessage({
//           text: data.message,
//           type: "error",
//         });

//         return;
//       }

//       setOrders(data.orders);
//       setTotalOrders(data.total);
//     } catch {
//       setMessage({
//         text: "خطا در دریافت سفارشات",
//         type: "error",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getOrders();
//   }, [page]);

//   const formatPrice = (price) => {
//     return Number(price).toLocaleString("fa-IR");
//   };

//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString("fa-IR");
//   };

//   return (
//     <div className="max-w-350 my-8 mx-auto p-8 bg-white rounded-[14px] shadow-[0_8px_30px_rgba(15,23,42,0.08)] [direction:rtl]">
//       <div className="flex justify-center items-center mb-8">
//         <h1 className="text-[32px] font-bold text-[#0f172a]">مدیریت سفارشات</h1>
//       </div>

//       <div className="flex gap-4 mb-8 flex-wrap">
//         <input
//           type="text"
//           placeholder="جستجوی نام کاربر..."
//           className="flex-1 min-w-70 py-3.75 px-4 border-2 border-[#e2e8f0] rounded-[10px] text-[16px] transition-all duration-250 focus:border-[#3b82f6] shadow-[0_0_0_4px_rgba(59,130,246,0.15)]"
//         />

//         <select className="min-w-55 py-3.75 px-4 rounded-[10px] border-2 border-[#e2e8f0] bg-white cursor-pointer text-[16px] transition-all duration-250 focus:border-[#3b82f6]">
//           <option value="all">همه سفارشات</option>
//           <option value="pending">در انتظار پرداخت</option>
//           <option value="paid">پرداخت شده</option>
//           <option value="failed">ناموفق</option>
//           <option value="cancelled">لغو شده</option>
//         </select>
//       </div>

//       {message.text && (
//         <p
//           className={`p-4 rounded-[10px] mb-6 text-center font-semibold ${message.type == "success" ? "bg-[#dcfce7] text-[#166534]" : "bg-[#fee2e2] text-[#991b1b]"}`}
//         >
//           {message.text}
//         </p>
//       )}

//       {loading ? (
//         <div className="text-center p-16 text-[17.6px] text-[#64748b]">
//           در حال دریافت اطلاعات...
//         </div>
//       ) : orders.length === 0 ? (
//         <div className="text-center p-16 text-[#64748b] text-[19.2px]">
//           سفارشی پیدا نشد.
//         </div>
//       ) : (
//         <div className="overflow-x-auto rounded-xl border border-[#e2e8f0]">
//           <table className="w-full border-collapse min-w-262.5">
//             <thead className="bg-[#f8fafc]">
//               <tr>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   کاربر
//                 </th>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   تعداد دوره
//                 </th>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   مبلغ
//                 </th>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   وضعیت
//                 </th>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   شماره پیگیری
//                 </th>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   تاریخ
//                 </th>
//                 <th className="p-4 text-right text-[#334155] text-[15.2px] font-bold border-b-2 border-[#e2e8f0] whitespace-nowrap">
//                   عملیات
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {orders.map((order) => (
//                 <tr
//                   key={order._id}
//                   className="transition-all duration-200 hover:bg-[#f8fbff]"
//                 >
//                   <td className="p-4 border-b border-[#f1f5f9] align-middle">
//                     <div className="flex items-center gap-4">
//                       <div className="w-13 h-13 rounded-[50%] overflow-hidden shrink-0 border-2 border-[#e2e8f0]">
//                         <div className="w-full h-full bg-linear-to-br from-blue-500 to-violet-500 text-white flex justify-center items-center font-bold text-[19.2px]">
//                           {order.user?.name?.[0] || "ک"}
//                         </div>
//                       </div>

//                       <div>
//                         <div className="font-bold text-[#1e293b] mb-1">
//                           {order.user?.name}
//                         </div>

//                         <div className="text-[#64748b] text-[14.5px]">
//                           {order.user?.phone}
//                         </div>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="p-4 border-b border-[#f1f5f9] align-middle">
//                     {order.items.length} دوره
//                   </td>

//                   <td className="p-4 border-b border-[#f1f5f9] align-middle font-bold text-[#059669]">
//                     {formatPrice(order.totalPrice)} تومان
//                   </td>

//                   <td className="p-4 border-b border-[#f1f5f9] align-middle">
//                     <span
//                       className={`inline-flex justify-center items-center py-2 px-3.75 rounded-[999px] text-[13.6px] font-bold whitespace-nowrap ${
//                         order.status === "pending"
//                           ? "bg-[#fef3c7] text-[#92400e]"
//                           : order.status === "paid"
//                             ? "bg-[#dcfce7] text-[#166534]"
//                             : order.status === "failed"
//                               ? "bg-[#fee2e2] text-[#991b1b]"
//                               : "bg-[#e2e8f0] text-[#475569]"
//                       }`}
//                     >
//                       {statusMap[order.status]}
//                     </span>
//                   </td>

//                   <td className="p-4 border-b border-[#f1f5f9] align-middle">
//                     {order.refId || "--"}
//                   </td>

//                   <td className="p-4 border-b border-[#f1f5f9] align-middle">
//                     {formatDate(order.createdAt)}
//                   </td>

//                   <td className="p-4 border-b border-[#f1f5f9] align-middle">
//                     <Link
//                       href={`/admin/orders/${order._id}`}
//                       className="inline-flex justify-center items-center py-2.25 px-4 rounded-lg bg-[#3b82f6] text-white transition-all duration-250 text-[14.5px] hover:bg-[#2563eb] hover:-translate-y-0.5 active:scale-[0.97]"
//                     >
//                       مشاهده
//                     </Link>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <div className="flex justify-center items-center gap-4 mt-8">
//         <button
//           className="bg-[#3b82f6] text-white py-[11.2px] px-[22.5px] rounded-lg cursor-pointer transition-all duration-250 hover:enabled:bg-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:border disabled:border-gray-400"
//           disabled={page === 1}
//           onClick={() => setPage((prev) => prev - 1)}
//         >
//           قبلی
//         </button>

//         <span className="text-[#334155] font-semibold">
//           صفحه {page} از {totalPages}
//         </span>

//         <button
//           className="bg-[#3b82f6] text-white py-[11.2px] px-[22.5px] rounded-lg cursor-pointer transition-all duration-250 hover:enabled:bg-[#2563eb]"
//           disabled={page === totalPages}
//           onClick={() => setPage((prev) => prev + 1)}
//         >
//           بعدی
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Orders;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({
    text: "",
    type: "",
  });

  const [page, setPage] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);

  const totalPages = Math.ceil(totalOrders / 5);

  const statusMap = {
    pending: "در انتظار پرداخت",
    paid: "پرداخت شده",
    failed: "ناموفق",
    cancelled: "لغو شده",
  };

  const statusStyle = {
    pending: "bg-amber-100 text-amber-800",
    paid: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    cancelled: "bg-slate-100 text-slate-600",
  };

  const getOrders = async () => {
    try {
      setLoading(true);

      const res = await fetch(`/api/admin/orders?page=${page}`);
      const data = await res.json();

      if (!data.success) {
        setMessage({
          text: data.message,
          type: "error",
        });
        return;
      }

      setOrders(data.orders);
      setTotalOrders(data.total);
      setMessage({ text: "", type: "" });
    } catch {
      setMessage({
        text: "خطا در دریافت سفارشات",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, [page]);

  const formatPrice = (price) => {
    return Number(price).toLocaleString("fa-IR");
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("fa-IR");
  };

  const getStatus = (status) => (
    <span
      className={`inline-flex items-center justify-center py-1.5 px-3 rounded-full text-xs font-bold whitespace-nowrap ${
        statusStyle[status] || statusStyle.cancelled
      }`}
    >
      {statusMap[status] || "نامشخص"}
    </span>
  );

  return (
    <div className="w-full min-w-0 max-w-full my-6 mx-auto p-4 md:p-6 lg:p-8 bg-white rounded-[14px] shadow-[0_8px_30px_rgba(15,23,42,0.08)] [direction:rtl] overflow-hidden">
      {/* عنوان */}
      <div className="flex justify-center items-center mb-8">
        <h1 className="text-2xl md:text-[32px] font-bold text-[#0f172a]">
          مدیریت سفارشات
        </h1>
      </div>

      {/* جستجو و فیلتر */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full min-w-0">
        <input
          type="text"
          placeholder="جستجوی نام کاربر..."
          className="w-full min-w-0 flex-1 py-3 px-4 border-2 border-[#e2e8f0] rounded-[10px] text-sm md:text-base outline-none transition-all duration-200 focus:border-[#3b82f6]"
        />

        <select className="w-full sm:w-auto min-w-0 py-3 px-4 rounded-[10px] border-2 border-[#e2e8f0] bg-white cursor-pointer text-sm md:text-base outline-none focus:border-[#3b82f6]">
          <option value="all">همه سفارشات</option>
          <option value="pending">در انتظار پرداخت</option>
          <option value="paid">پرداخت شده</option>
          <option value="failed">ناموفق</option>
          <option value="cancelled">لغو شده</option>
        </select>
      </div>

      {/* پیام */}
      {message.text && (
        <p
          className={`p-4 rounded-[10px] mb-6 text-center font-semibold ${
            message.type === "success"
              ? "bg-[#dcfce7] text-[#166534]"
              : "bg-[#fee2e2] text-[#991b1b]"
          }`}
        >
          {message.text}
        </p>
      )}

      {/* وضعیت دریافت اطلاعات */}
      {loading ? (
        <div className="text-center p-12 text-[#64748b]">
          در حال دریافت اطلاعات...
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center p-12 text-[#64748b]">سفارشی پیدا نشد.</div>
      ) : (
        <>
          {/* جدول دسکتاپ */}
          <div className="hidden lg:block w-full min-w-0">
            <table className="w-full table-fixed border-collapse">
              <thead className="bg-[#f8fafc]">
                <tr>
                  {[
                    ["کاربر", "20%"],
                    ["تعداد دوره", "10%"],
                    ["مبلغ", "15%"],
                    ["وضعیت", "12%"],
                    ["شماره پیگیری", "15%"],
                    ["تاریخ", "13%"],
                    ["عملیات", "15%"],
                  ].map(([title, width]) => (
                    <th
                      key={title}
                      style={{ width }}
                      className="p-3 text-right text-sm text-[#334155] font-bold border-b-2 border-[#e2e8f0]"
                    >
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="hover:bg-[#f8fbff] transition-colors"
                  >
                    <td className="p-3 border-b border-[#f1f5f9]">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-10 h-10 rounded-full shrink-0 bg-linear-to-br from-blue-500 to-violet-500 text-white flex items-center justify-center font-bold">
                          {order.user?.name?.[0] || "ک"}
                        </div>

                        <div className="min-w-0">
                          <p className="font-bold text-sm text-[#1e293b] wrap-break-words">
                            {order.user?.name || "نامشخص"}
                          </p>
                          <p className="text-xs text-[#64748b] wrap-break-words">
                            {order.user?.phone || "--"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-3 border-b border-[#f1f5f9] text-sm wrap-break-words">
                      {order.items.length} دوره
                    </td>

                    <td className="p-3 border-b border-[#f1f5f9] text-sm font-bold text-[#059669] wrap-break-words">
                      {formatPrice(order.totalPrice)} تومان
                    </td>

                    <td className="p-3 border-b border-[#f1f5f9]">
                      {getStatus(order.status)}
                    </td>

                    <td className="p-3 border-b border-[#f1f5f9] text-sm break-all">
                      {order.refId || "--"}
                    </td>

                    <td className="p-3 border-b border-[#f1f5f9] text-sm">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="p-3 border-b border-[#f1f5f9]">
                      <Link
                        href={`/admin/orders/${order._id}`}
                        className="inline-flex justify-center items-center py-2 px-3 rounded-lg bg-[#3b82f6] text-white text-sm hover:bg-[#2563eb] transition-colors"
                      >
                        مشاهده
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* کارت موبایل و تبلت */}
          <div className="lg:hidden flex flex-col gap-4 w-full min-w-0">
            {orders.map((order) => (
              <div
                key={order._id}
                className="w-full min-w-0 p-4 rounded-xl border border-[#e2e8f0] bg-white shadow-sm"
              >
                {/* کاربر */}
                <div className="flex items-center gap-3 mb-4 min-w-0">
                  <div className="w-11 h-11 rounded-full shrink-0 bg-linear-to-br from-blue-500 to-violet-500 text-white flex items-center justify-center font-bold text-lg">
                    {order.user?.name?.[0] || "ک"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-[#1e293b] wrap-break-words">
                      {order.user?.name || "نامشخص"}
                    </p>
                    <p className="text-sm text-[#64748b] wrap-break-words">
                      {order.user?.phone || "--"}
                    </p>
                  </div>

                  {getStatus(order.status)}
                </div>

                <div className="border-t border-[#f1f5f9] pt-3 flex flex-col gap-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-sm text-[#64748b]">تعداد دوره:</span>
                    <span className="text-sm font-semibold text-[#334155]">
                      {order.items.length} دوره
                    </span>
                  </div>

                  <div className="flex justify-between items-start gap-2">
                    <span className="text-sm text-[#64748b]">مبلغ:</span>
                    <span className="text-sm font-bold text-[#059669] text-left wrap-break-words">
                      {formatPrice(order.totalPrice)} تومان
                    </span>
                  </div>

                  <div className="flex justify-between items-start gap-2">
                    <span className="text-sm text-[#64748b]">
                      شماره پیگیری:
                    </span>
                    <span className="text-sm text-[#334155] text-left break-all max-w-[60%]">
                      {order.refId || "--"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center gap-2">
                    <span className="text-sm text-[#64748b]">تاریخ:</span>
                    <span className="text-sm text-[#334155]">
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/admin/orders/${order._id}`}
                  className="flex justify-center items-center w-full mt-4 py-2.5 rounded-lg bg-[#3b82f6] text-white text-sm font-semibold hover:bg-[#2563eb] transition-colors"
                >
                  مشاهده جزئیات سفارش
                </Link>
              </div>
            ))}
          </div>
        </>
      )}

      {/* صفحه بندی */}
      <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
        <button
          className="bg-[#3b82f6] text-white py-2.5 px-5 rounded-lg cursor-pointer transition-all hover:enabled:bg-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
          disabled={page === 1 || loading}
          onClick={() => setPage((prev) => prev - 1)}
        >
          قبلی
        </button>

        <span className="text-[#334155] font-semibold text-sm whitespace-nowrap">
          صفحه {page} از {totalPages || 1}
        </span>

        <button
          className="bg-[#3b82f6] text-white py-2.5 px-5 rounded-lg cursor-pointer transition-all hover:enabled:bg-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
          disabled={page >= totalPages || loading || totalPages === 0}
          onClick={() => setPage((prev) => prev + 1)}
        >
          بعدی
        </button>
      </div>
    </div>
  );
};

export default Orders;
