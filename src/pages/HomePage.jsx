import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import MeetingTable from '../components/MeetingTable';
import MeetingRegister from './MeetingRegister';

const HomePage = () => {
  // State cho danh sách lịch họp và bản sao để tìm kiếm
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'history'

  // Dữ liệu mẫu - tất cả lịch họp
  const sampleMeetings = [
    {
      id: 1,
      title: 'Họp triển khai dự án mới',
      date: '2024-01-15',
      time: '09:00',
      location: 'Phòng họp A',
      participants: 'Nguyễn Văn A, Trần Thị B',
      status: 'Sắp diễn ra',
      type: 'upcoming',
      registered: true
    },
    {
      id: 2,
      title: 'Họp đánh giá quý',
      date: '2024-01-10',
      time: '14:00',
      location: 'Phòng họp B',
      participants: 'Lê Văn C, Phạm Thị D',
      status: 'Đã kết thúc',
      type: 'past',
      registered: true
    },
    {
      id: 3,
      title: 'Training kỹ năng mềm',
      date: '2024-01-20',
      time: '10:30',
      location: 'Phòng đào tạo',
      participants: 'Toàn bộ nhân viên',
      status: 'Sắp diễn ra',
      type: 'upcoming',
      registered: false
    },
    {
      id: 4,
      title: 'Họp với đối tác',
      date: '2024-01-25',
      time: '15:00',
      location: 'Phòng họp C',
      participants: 'Giám đốc, Trưởng phòng KD',
      status: 'Sắp diễn ra',
      type: 'upcoming',
      registered: true
    },
    {
      id: 5,
      title: 'Họp tổng kết tháng',
      date: '2024-01-05',
      time: '13:30',
      location: 'Phòng họp A',
      participants: 'Trưởng các phòng ban',
      status: 'Đã kết thúc',
      type: 'past',
      registered: true
    },
    {
      id: 6,
      title: 'Đào tạo sản phẩm mới',
      date: '2024-01-30',
      time: '08:30',
      location: 'Phòng đào tạo',
      participants: 'Nhân viên kinh doanh',
      status: 'Sắp diễn ra',
      type: 'upcoming',
      registered: false
    }
  ];

  // Khởi tạo dữ liệu
  useEffect(() => {
    setMeetings(sampleMeetings);
    setFilteredMeetings(sampleMeetings);
  }, []);

  // Lọc dữ liệu theo tab
  useEffect(() => {
    let filtered = meetings;
    
    if (activeTab === 'history') {
      filtered = meetings.filter(meeting => meeting.registered);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(meeting =>
        meeting.title.toLowerCase().includes(searchTerm) ||
        meeting.location.toLowerCase().includes(searchTerm) ||
        meeting.participants.toLowerCase().includes(searchTerm) ||
        meeting.status.toLowerCase().includes(searchTerm)
      );
    }
    
    setFilteredMeetings(filtered);
  }, [activeTab, searchTerm, meetings]);

  // Hàm tìm kiếm
  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  // Hàm xuất Excel
  const exportToExcel = () => {
    // Chuẩn bị dữ liệu cho Excel
    const excelData = filteredMeetings.map(meeting => ({
      'Tiêu đề': meeting.title,
      'Ngày': meeting.date,
      'Giờ': meeting.time,
      'Địa điểm': meeting.location,
      'Người tham gia': meeting.participants,
      'Trạng thái': meeting.status,
      'Đã đăng ký': meeting.registered ? 'Có' : 'Không'
    }));

    // Tạo worksheet
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // Tạo workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Lịch họp');
    
    // Xuất file
    XLSX.writeFile(wb, 'lich_hop.xlsx');
  };

  // Hàm đăng ký/hủy đăng ký lịch họp
  const toggleRegistration = (meetingId) => {
    setMeetings(prevMeetings => 
      prevMeetings.map(meeting => 
        meeting.id === meetingId 
          ? { ...meeting, registered: !meeting.registered }
          : meeting
      )
    );
  };

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (formData) => {
    console.log('Form data:', formData);
    // Gửi dữ liệu lên server
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Quản lý lịch họp</h1>
        
        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px space-x-8">
              <button
                onClick={() => setActiveTab('all')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'all'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Xem tất cả lịch họp
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'history'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Lịch sử lịch họp đăng ký
              </button>
            </nav>
          </div>
        </div>

        {/* Thanh công cụ */}
        <div className="p-4 mb-6 bg-white rounded-lg shadow-sm">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            {/* Thanh tìm kiếm */}
            <div className="flex-1 w-full sm:max-w-md">
              <input
                type="text"
                placeholder="Tìm kiếm theo tiêu đề, địa điểm, người tham gia..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full px-4 py-2 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-4">  
              {/* Nút xuất Excel */}
              <button
                onClick={exportToExcel}
                className="flex items-center gap-2 px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"
              >
                <span>📊</span>
                Xuất Excel
              </button>
              <div>
                <button 
                  className="flex items-center justify-center w-32 h-12 text-white transition bg-blue-500 rounded-full hover:bg-blue-600"
                  onClick={() => setShowForm(true)}>
                    Thêm lịch họp
                </button>
                {showForm && (
                  <MeetingRegister
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sử dụng MeetingTable component */}
        <MeetingTable 
          meetings={filteredMeetings}
          onToggleRegistration={toggleRegistration}
          showActions={activeTab === 'all'}
        />

        {/* Thông tin số lượng */}
        <div className="mt-4 text-sm text-gray-600">
          Hiển thị {filteredMeetings.length} / {meetings.length} lịch họp
          {activeTab === 'history' && ' (đã đăng ký)'}
        </div>
      </div>
    </div>
  );
};

export default HomePage;