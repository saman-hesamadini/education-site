"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalUser, setTotalUser] = useState(0);
  const [modalForm, setModalForm] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
    phone: "",
  });

  const totalPage = Math.ceil(totalUser / 4);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get(
          `/api/admin/users?search=${search}&page=${page}`,
        );
        console.log(response);

        if (response.data?.success) {
          setUsers(response.data.users);
          setTotalUser(response.data.total);
        }
      } catch (err) {
        toast.error("خطایی در بارگذاری کاربران رخ داده است ...");
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, [search, page]);

  if (loading) {
    return (
      <div className="max-w-350 my-8 mx-auto p-4 sm:p-6 lg:p-8 bg-[#ffffff] rounded-xl adminUserContainerShadow text-right">
        <p>در حال بارگذاری ...</p>
      </div>
    );
  }

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const openModalHandler = (user) => {
    setIsModalOpen(true);
    setModalForm({
      id: user._id,
      name: user.name,
      email: user.email || "",
      phone: user.phone,
      role: user.role,
    });
  };

  const editFormHandler = async (id) => {
    try {
      const response = await axios.patch(`/api/admin/users/${id}`, modalForm);
      if (response.data?.success) {
        const updatedUser = response.data.user;
        toast.success("اطلاعات کاربر با موفقیت ویرایش شد");
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id == id ? { ...user, ...updatedUser } : user,
          ),
        );
        closeModal();
      }
    } catch (err) {
      toast.error("خطای سمت سرور");
    }
  };

  return (
    <div className="max-w-350 my-8 mx-auto p-4 sm:p-6 lg:p-8 bg-[#ffffff] rounded-xl adminUserContainerShadow text-right">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-[25px] sm:text-[32px] font-bold text-[#1e293b]">
          مدیریت کاربران
        </h1>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="جستجو در نام، شماره یا ایمیل..."
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full max-w-125 py-3.25 px-4 border-2 border-[#e2e8f0] rounded-lg text-[16px]"
        />
      </div>

      {users.length === 0 ? (
        <p className="text-center p-6 sm:p-12 text-[#64748b] text-[19.2px]">
          هیچ کاربری یافت نشد.
        </p>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="md:hidden flex flex-col gap-4">
            {users.map((user) => (
              <div
                key={user._id}
                className="bg-white rounded-[10px] tableShadow p-4 border border-[#e2e8f0]"
              >
                <div className="flex justify-between items-center gap-2 mb-4">
                  <span className="font-bold text-[#1e293b]">
                    {user.name || "-"}
                  </span>

                  <span
                    className={`py-1.75 px-3.25 rounded-[20px] text-[14.5px] font-medium ${
                      user.role === "admin"
                        ? "bg-[#d1fae5] text-[#065f46]"
                        : "bg-[#fee2e2] text-[#991b1b]"
                    }`}
                  >
                    {user.role === "admin" ? "ادمین" : "کاربر عادی"}
                  </span>
                </div>

                <div className="flex flex-col gap-3 text-[14px] text-[#334155]">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#64748b] shrink-0">
                      شماره موبایل
                    </span>
                    <span dir="ltr">{user.phone}</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#64748b] shrink-0">ایمیل</span>
                    <span className="break-all text-left">
                      {user.email || "-"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#64748b] shrink-0">تایید شده</span>
                    <span>{user.isVerified ? "بله" : "خیر"}</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-[#64748b] shrink-0">
                      تاریخ ثبت نام
                    </span>
                    <span>
                      {new Date(user.createdAt).toLocaleDateString("fa-IR")}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#e2e8f0]">
                  <button
                    className="w-full bg-[#3b82f6] text-white py-2 px-4 rounded-md text-[14.5px] cursor-pointer"
                    onClick={() => openModalHandler(user)}
                  >
                    ویرایش اطلاعات
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet and Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-[10px] tableShadow">
            <table className="w-full min-w-225 border-collapse bg-white">
              <thead>
                <tr className="hover:bg-[rgba(161,159,159,0.128)]">
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    نام
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    شماره موبایل
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    ایمیل
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    نقش
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    تایید شده
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    تاریخ ثبت نام
                  </th>
                  <th className="bg-[#f1f5f9] p-4 text-center font-semibold text-[#334155] border-b-[#e2e8f0] md:py-3.25 md:px-2 md:text-[14.5]">
                    عملیات
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-[rgba(161,159,159,0.128)]"
                  >
                    <td className="p-4 align-middle text-center md:py-3.25 md:px-2 md:text-[14.5]">
                      {user.name || "-"}
                    </td>

                    <td className="p-4 align-middle text-center md:py-3.25 md:px-2 md:text-[14.5]">
                      {user.phone}
                    </td>

                    <td className="p-4 align-middle text-center md:py-3.25 md:px-2 md:text-[14.5]">
                      {user.email || "-"}
                    </td>

                    <td className="p-4 align-middle text-center md:py-3.25 md:px-2 md:text-[14.5]">
                      <span
                        className={`py-1.75 px-3.25 rounded-[20px] text-[14.5px] font-medium ${
                          user.role === "admin"
                            ? "bg-[#d1fae5] text-[#065f46]"
                            : "bg-[#fee2e2] text-[#991b1b]"
                        }`}
                      >
                        {user.role === "admin" ? "ادمین" : "کاربر عادی"}
                      </span>
                    </td>

                    <td className="p-4 align-middle text-center md:py-3.25 md:px-2 md:text-[14.5]">
                      {user.isVerified ? "بله" : "خیر"}
                    </td>

                    <td className="p-4 align-middle text-center md:py-3.25 md:px-2 md:text-[14.5]">
                      {new Date(user.createdAt).toLocaleDateString("fa-IR")}
                    </td>

                    <td className="p-4 align-middle text-center">
                      <div className="flex justify-center items-center gap-[12.8px] flex-wrap">
                        <button
                          className="bg-[#3b82f6] text-white py-2 px-4 rounded-md text-[14.5px] cursor-pointer whitespace-nowrap"
                          onClick={() => openModalHandler(user)}
                        >
                          ویرایش اطلاعات
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex justify-center items-center z-1000 p-3 sm:p-5">
          <div className="bg-white w-full sm:w-[90%] max-w-150 max-h-[90vh] overflow-y-auto rounded-xl modalShadow">
            <div className="p-4 sm:p-6 bg-[#f8fafc] border-b-[#e2e8f0] flex justify-between items-center">
              <h2 className="m-0 text-[20px] sm:text-[24px] text-[#1e293b]">
                ویرایش اطلاعات
              </h2>

              <button
                onClick={closeModal}
                className="border-none bg-none text-[32px] cursor-pointer text-[#64748b] px-3.5 hover:text-red-600 hover:bg-red-100 hover:rounded-full"
              >
                ×
              </button>
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-5">
              <div>
                <label htmlFor="#">نام</label>
                <input
                  value={modalForm.name}
                  type="text"
                  className="w-full p-2.5 rounded-[10px] outline-none border border-[rgba(128,128,128,0.438)] mt-2.5"
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="#">ایمیل</label>
                <input
                  value={modalForm.email}
                  type="email"
                  className="w-full p-2.5 rounded-[10px] outline-none border border-[rgba(128,128,128,0.438)] mt-2.5"
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="#">شماره موبایل</label>
                <input
                  value={modalForm.phone}
                  type="text"
                  disabled
                  className="w-full p-2.5 rounded-[10px] outline-none border border-[rgba(128,128,128,0.438)] mt-2.5"
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      phone: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label htmlFor="#">نقش</label>
                <select
                  value={modalForm.role}
                  onChange={(e) =>
                    setModalForm({
                      ...modalForm,
                      role: e.target.value,
                    })
                  }
                  name=""
                  id=""
                  className="w-full p-2.5 ml-0 sm:ml-5 rounded-[10px] outline-none border border-[rgba(128,128,128,0.438)] mt-2.5"
                >
                  <option value="user">کاربر عادی</option>
                  <option value="admin">ادمین</option>
                </select>
              </div>
            </div>

            <div className="py-4 px-4 sm:px-6 bg-[#f1f5f9] flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4">
              <button
                onClick={closeModal}
                className="bg-[#e2e8f0] text-[#334155] py-[11.2px] px-6 rounded-full cursor-pointer hover:bg-[#cbd5e1]"
              >
                لغو
              </button>

              <button
                className="py-[11.2px] px-6 cursor-pointer rounded-full bg-[#8bf8d7] hover:bg-[#43f8c2]"
                onClick={() => editFormHandler(modalForm.id)}
              >
                ذخیره تغییرات
              </button>
            </div>
          </div>
        </div>
      )}

      {totalUser > 4 && (
        <div className="flex flex-wrap justify-center items-center mt-13 gap-2.5">
          <button
            className="border border-gray-300 py-1.25 px-2.5 rounded-md bg-[#3b82f6] text-white disabled:opacity-70 disabled:text-inherit cursor-pointer"
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page == totalPage}
          >
            بعدی
          </button>

          <span className="whitespace-nowrap">
            صفحه {page} از {totalPage}
          </span>

          <button
            className="border border-gray-300 py-1.25 px-2.5 rounded-md bg-[#3b82f6] text-white disabled:opacity-70 disabled:text-inherit cursor-pointer"
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page == 1}
          >
            قبلی
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
