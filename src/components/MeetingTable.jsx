import React, { useState, useRef, useEffect } from 'react';

const MeetingTable = ({ meetings, onToggleRegistration, onDeleteMeeting, showActions = true }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  // Đóng dropdown khi click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = (meetingId) => {
    setOpenDropdown(openDropdown === meetingId ? null : meetingId);
  };

  const handleDetail = (meeting) => {
    console.log('Xem chi tiết:', meeting);
    setOpenDropdown(null);
    // Thêm logic xem chi tiết ở đây
  };

  const handleEdit = (meeting) => {
    console.log('Chỉnh sửa:', meeting);
    setOpenDropdown(null);
    // Thêm logic chỉnh sửa ở đây
  };

  const handleDelete = (meetingId) => {
    setOpenDropdown(null);
    onDeleteMeeting(meetingId);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    
    const dayOfWeek = days[date.getDay()];
    const dateStr = date.toLocaleDateString('vi-VN')
    return `${dayOfWeek}, ${dateStr}`;
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className="w-full overflow-x-auto bg-white rounded-lg shadow-sm">
      {/* Sử dụng min-width lớn hơn để table rộng hơn */}
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {/* Các cột với width cụ thể hoặc flex-grow */}
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase min-w-60">
              Tiêu đề
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-45">
              Bắt đầu
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-45">
              Kết thúc
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-40">
              Chủ trì
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-40">
              Địa điểm
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-28">
              Phòng họp
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-20">
              Số lượng
            </th>
            <th className="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase min-w-20">
              Trạng thái
            </th>
            {showActions && (
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase min-w-10">
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {meetings.length > 0 ? (
            meetings.map((meeting, index) => (
              <tr key={meeting.id} className="transition-colors hover:bg-gray-50">
                <td className="max-w-xs px-4 py-3 text-sm text-gray-900">
                  <div className="max-w-xs">
                    <div className="font-semibold">{meeting.event}</div>
                    {/* {meeting.rawData?.content && (
                      <div className="mt-1 text-xs text-gray-500 line-clamp-2">
                        {meeting.rawData.content}
                      </div>
                    )} */}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="font-medium">{formatDate(meeting.rawData?.dateStart || meeting.datestart)}</span>
                    <span className="text-xs text-gray-500">{formatTime(meeting.rawData?.dateStart || meeting.datestart)}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="font-medium">{formatDate(meeting.rawData?.dateEnd || meeting.dateend)}</span>
                    <span className="text-xs text-gray-500">{formatTime(meeting.rawData?.dateEnd || meeting.dateend)}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <div>
                    <div className="font-medium">{meeting.rawData?.mainManager || 'N/A'}</div>
                    <div className="text-xs text-gray-500">
                      {meeting.rawData?.supportManager || ' '}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {meeting.location}                  
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <div>
                    <div>{meeting.rawData?.room?.nameRoom || 'N/A'}</div>
                    <div className="text-xs text-gray-500">
                      {meeting.rawData?.room?.position || ''}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-center text-gray-900 whitespace-nowrap">
                  <span className="inline-flex items-center justify-center px-3 py-1 text-sm font-bold text-blue-800 bg-blue-100 rounded-full">
                    {meeting.participants}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    meeting.status === 'Confirmed'
                      ? 'bg-green-100 text-green-800'
                      : meeting.status === 'Pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : meeting.status === 'Completed'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {meeting.status === 'Confirmed' ? 'Đã xác nhận' :
                     meeting.status === 'Pending' ? 'Đang chờ' :
                     meeting.status === 'Completed' ? 'Hoàn thành' : meeting.status}
                  </span>
                </td>
                {showActions && (
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    <div className="relative" ref={dropdownRef}>
                      {/* Nút 3 chấm */}
                      <button
                        onClick={() => toggleDropdown(meeting.id)}
                        className="flex items-center justify-center w-8 h-8 text-gray-400 transition-colors rounded-full hover:bg-gray-100 hover:text-gray-600"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                      </button>

                      {/* Dropdown menu */}
                      {openDropdown === meeting.id && (
                        <div className="absolute right-0 z-10 w-48 py-1 mt-1 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                          {/* Chi tiết */}
                          <button
                            onClick={() => handleDetail(meeting)}
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100"
                          >
                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Xem chi tiết
                          </button>

                          {/* Chỉnh sửa */}
                          <button
                            onClick={() => handleEdit(meeting)}
                            className="flex items-center w-full px-4 py-2 text-sm text-blue-600 transition-colors hover:bg-gray-100"
                          >
                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Chỉnh sửa
                          </button>

                          {/* Xóa */}
                          <button
                            onClick={() => handleDelete(meeting.id)}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 transition-colors hover:bg-gray-100"
                          >
                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Xóa
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td 
                colSpan={showActions ? 9 : 8} 
                className="px-6 py-8 text-sm text-center text-gray-500"
              >
                <div className="flex flex-col items-center justify-center">
                  <span className="mb-2 text-4xl">📅</span>
                  Không tìm thấy lịch họp nào
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MeetingTable;