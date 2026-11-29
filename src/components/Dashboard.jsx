import React, { useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, KeyRound, LogOut } from "lucide-react";
import man from "../assets/man.jpg";
import DashboardStatCard from "./DashboardStatCard";
import HotelBookingBarChart from "./HotelBookingBarChart";
import PieChart1 from "./PieChart1";
import DashboardHotelTable from "./DashboardHotelTable";
import { Link } from "react-router-dom";
import { buttonBaseClasses } from "@mui/material";
import ItnearyBarChart from "./ItnearyBarChart";
import { useAuth } from "../context/AuthContext";
import ChangePasswordModal from "./ChangePasswordModal";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const Dashboard = () => {
  // states
  const [isMonthFilterDropdown, setIsMonthFilterDropdown] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(months[new Date().getMonth()]); // Default to current month
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const { user, logout, sendPasswordChangeOtp, changePassword } = useAuth();

  // ref's
  const monthFilterDropdownRef = useRef(null);
  const btnref = useRef(null);

  // useEffect call's

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        monthFilterDropdownRef.current &&
        !btnref.current.contains(e.target) &&
        !monthFilterDropdownRef.current.contains(e.target)
      ) {
        setIsMonthFilterDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <>
      <section className="px-6 mt-4 w-[100%] max-h-[calc(100vh-20px)] overflow-auto ">
        {/* header  */}
        <div className="header flex items-center justify-between w-[100%] ">
          <h1 className="font-medium text-lg text-[#333333]">Dashboard</h1>
          <div className="end-container flex items-center gap-3">
            <div className="notification-container relative">
              <Bell className="cursor-pointer" />
              <div className="red-box w-2 h-2 bg-red-400 rounded-full absolute top-[0px] right-1 "></div>
            </div>
            <div className="profile-dropdown relative">
              <button type="button" aria-expanded={isAccountMenuOpen} onClick={() => setIsAccountMenuOpen((open) => !open)} className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 hover:bg-gray-200">
                <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-green-800 text-white"><p>{(user?.name || user?.email || "A").charAt(0).toUpperCase()}</p></div>
                <span className="max-w-36 truncate text-sm">{user?.name || "Admin"}</span>
                <ChevronDown className={`text-gray-500 transition-transform ${isAccountMenuOpen ? "rotate-180" : ""}`} size={17} />
              </button>
              {isAccountMenuOpen && <div className="absolute right-0 top-full z-30 mt-2 w-64 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                <div className="border-b border-gray-100 px-4 py-2"><p className="truncate text-sm font-medium text-gray-800">{user?.name || "Admin"}</p><p className="truncate text-xs text-gray-500">{user?.email}</p></div>
                <button type="button" onClick={() => { setIsAccountMenuOpen(false); setIsPasswordModalOpen(true); }} className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50"><KeyRound size={17} /> Change password</button>
                <button type="button" onClick={logout} className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-700 hover:bg-red-50"><LogOut size={17} /> Log out</button>
              </div>}
            </div>
          </div>
        </div>
        {/* statcard */}
        <DashboardStatCard />
        <div className="stat-container grid grid-cols-12 gap-3 mt-3">
          <div className="barchart-container col-span-8  bg-white shadow-lg border border-gray-100 rounded-lg">
            <div className="header-container m-6 flex items-center justify-between">
              <h1 className="font-medium">Hotel Bookings</h1>
              <div className="btn-container relative">
                <button
                  ref={btnref}
                  onClick={() => {
                    setIsMonthFilterDropdown(!isMonthFilterDropdown);
                  }}
                  className="border border-gray-300 text-gray-800 rounded-md px-4 py-1 w-[120px] text-left flex justify-between items-center"
                >
                  {selectedMonth}{" "}
                  <span className="h-5 w-5 ">
                    <ChevronDown
                      className={`text-gray-600 ${isMonthFilterDropdown ? "rotate-180" : "rotate-0"
                        } transition-all duration-300`}
                    />
                  </span>
                </button>
                {isMonthFilterDropdown && (
                  <div
                    ref={monthFilterDropdownRef}
                    className="dropdown-container absolute top-full right-0 h-[260px] overflow-auto w-[150px] bg-white shadow rounded-md z-20"
                  >
                    {months.map((item) => {
                      return (
                        <button
                          key={item}
                          onClick={() => {
                            setSelectedMonth(item);
                            setIsMonthFilterDropdown(false);
                          }}
                          className="w-full px-5 hover:bg-gray-200 py-2 cursor-pointer text-left">
                          {item}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            <HotelBookingBarChart month={selectedMonth} />
          </div>
          <div className="main-chart-container col-span-4 h-[483px]">
            <div className="chart-container2 h-[241px] bg-white  rounded-lg border border-gray-100 pb-2">
              <div className="pie-chart">
                <div className="header mt-2 mx-6 flex items-center justify-between">
                  <h1 className="font-medium">Tranport Bookings</h1>
                  {/* <button className="cursor-pointer border border-gray-400 text-gray-600 rounded px-3 py-1 text-[12px]">
                    View
                  </button> */}
                </div>
                <PieChart1 />
              </div>
            </div>
            <div className="chart-container2 overflow-y-scroll mt-2 h-[240px] shadow-lg bg-white border border-gray-100 rounded-lg">
              <div className="table-container mx-6 ">
                <div className="header flex justify-between items-center bg-white py-2 sticky top-0">
                  <h1 className="font-medium">Hotel Bookings</h1>
                  <Link to={`/Bookings`} className="cursor-pointer border border-gray-400 text-gray-600 rounded px-3 py-1 text-[12px]">
                    View
                  </Link>
                </div>
                <DashboardHotelTable />
              </div>
            </div>
          </div>
        </div>
        {/* <ItnearyBarChart /> */}
      </section>
      {isPasswordModalOpen && <ChangePasswordModal email={user?.email || ""} onClose={() => setIsPasswordModalOpen(false)} onSendOtp={sendPasswordChangeOtp} onChangePassword={changePassword} onRelogin={logout} />}
    </>
  );
};

export default Dashboard;
