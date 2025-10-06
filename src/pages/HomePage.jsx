import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import MeetingTable from '../components/MeetingTable';
import MeetingRegister from '../components/MeetingRegister';
import { meetingAPI, employeeAPI, roomAPI, equipmentAPI, supportUnitAPI } from '../services/Api';

const HomePage = () => {
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [supportUnits, setSupportUnits] = useState([]);

  // Debug
  useEffect(() => {
    //console.log('Meetings:', meetings);
    //console.log('Filtered meetings:', filteredMeetings);
  }, [meetings, filteredMeetings]);

  // Load dữ liệu từ API
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      const meetingsRes = await meetingAPI.getAll();
      //console.log('Meetings API response:', meetingsRes);
      
      setMeetings(meetingsRes.data || []);
      
      // Load other data nếu cần
      // const [employeesRes, roomsRes, equipmentsRes, unitsRes] = await Promise.all([
      //   employeeAPI.getAll(),
      //   roomAPI.getAll(), 
      //   equipmentAPI.getAll(),
      //   supportUnitAPI.getAll()
      // ]);
      
      // setEmployees(employeesRes.data);
      // setRooms(roomsRes.data);
      // setEquipments(equipmentsRes.data);
      // setSupportUnits(unitsRes.data);
      
    } catch (error) {
      console.error('Error loading data:', error);
      console.error('Error details:', error.response);
      alert('Lỗi khi tải dữ liệu: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  // Lọc dữ liệu theo tab và search term
  useEffect(() => {
    let filtered = meetings;
    
    if (activeTab === 'history') {
      filtered = meetings.filter(meeting => meeting.statusBooking === 'Confirmed');
    }
    
    if (searchTerm) {
      filtered = filtered.filter(meeting =>
        meeting.event?.toLowerCase().includes(searchTerm) ||
        meeting.address?.toLowerCase().includes(searchTerm) ||
        meeting.mainManager?.toLowerCase().includes(searchTerm) ||
        meeting.statusBooking?.toLowerCase().includes(searchTerm)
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
    try {
      if (filteredMeetings.length === 0) {
        alert('Không có dữ liệu để xuất');
        return;
      }

      const excelData = filteredMeetings.map(meeting => ({
        'Tiêu đề': meeting.event || '',
        'Ngày bắt đầu': meeting.dateStart ? new Date(meeting.dateStart).toLocaleDateString('vi-VN') : '',
        'Giờ bắt đầu': meeting.dateStart ? new Date(meeting.dateStart).toLocaleTimeString('vi-VN') : '',
        'Địa điểm': meeting.address || '',
        'Quản lý chính': meeting.mainManager || '',
        'Số người tham dự': meeting.attender || 0,
        'Trạng thái': meeting.statusBooking || ''
      }));

      const ws = XLSX.utils.json_to_sheet(excelData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Lịch họp');
      XLSX.writeFile(wb, `lich_hop_${new Date().toISOString().split('T')[0]}.xlsx`);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Lỗi khi xuất file Excel');
    }
  };

  // Hàm thêm meeting mới
  const handleSubmit = async (formData) => {
    try {
      console.log('Submitting data:', formData);
      
      const submitData = {
        idMeeting: `MTG${Date.now()}${Math.floor(Math.random() * 1000)}`,
        idRoom: formData.idRoom,
        idEmployee: formData.idEmployee,
        idUnit: formData.idUnit,
        idEquipment: formData.idEquipment,
        Event: formData.Event,
        Address: formData.Address,
        DateStart: new Date(formData.DateStart).toISOString(),
        DateEnd: new Date(formData.DateEnd).toISOString(),
        DateCreate: new Date().toISOString(),
        MainManager: formData.MainManager,
        SupportManager: formData.SupportManager,
        Attender: formData.Attender,
        Content: formData.Content,
        Note: formData.Note,
        StatusBooking: formData.StatusBooking,
        Description: formData.Description,
        FileName: formData.FileName,
        FilePath: formData.FilePath,
        IdeaDiscussion: formData.IdeaDiscussion
      };

      await meetingAPI.create(submitData);
      alert('Thêm lịch họp thành công!');
      setShowForm(false);
      loadAllData();
    } catch (error) {
      console.error('Error creating meeting:', error);
      alert('Lỗi khi thêm lịch họp: ' + (error.response?.data?.message || error.message));
    }
  };

  // Hàm xóa meeting
  const handleDeleteMeeting = async (meetingId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lịch họp này?')) {
      try {
        await meetingAPI.delete(meetingId);
        alert('Xóa lịch họp thành công!');
        loadAllData();
      } catch (error) {
        console.error('Error deleting meeting:', error);
        alert('Lỗi khi xóa lịch họp');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  // Format dữ liệu cho MeetingTable
  const formatMeetingsForTable = (meetings) => {
    return meetings.map(meeting => ({
      // Core fields for table display
      id: meeting.idMeeting,
      title: meeting.event,           // ← từ meeting.event (lowercase)
      event: meeting.event,           // ← từ meeting.event (lowercase)
      datestart: meeting.dateStart,   // ← từ meeting.dateStart (lowercase)
      dateend: meeting.dateEnd,       // ← từ meeting.dateEnd (lowercase)
      location: meeting.address,      // ← từ meeting.address (lowercase)
      participants: meeting.attender, // ← từ meeting.attender (lowercase)
      status: meeting.statusBooking,  // ← từ meeting.statusBooking (camelCase)
      
      // Additional fields for display
      mainManager: meeting.mainManager,
      supportManager: meeting.supportManager,
      content: meeting.content,
      note: meeting.note,
      description: meeting.description,
      
      // Related data from nested objects
      roomName: meeting.room?.nameRoom || 'N/A',
      employeeName: meeting.employee?.nameEmployee || 'N/A',
      unitName: meeting.supportUnit?.nameUnit || 'N/A',
      equipmentName: meeting.equipment?.nameEquipment || 'N/A',
      
      // Calculated fields
      type: meeting.dateEnd && new Date(meeting.dateEnd) > new Date() ? 'upcoming' : 'past',
      registered: meeting.statusBooking === 'Confirmed',
      
      // File and discussion
      fileName: meeting.fileName,
      filePath: meeting.filePath,
      ideaDiscussion: meeting.ideaDiscussion,
      
      // Date info
      dateCreate: meeting.dateCreate,
      
      // Keep original data
      rawData: meeting
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen p-6 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-center py-12">
            <div className="text-lg text-gray-600">Đang tải dữ liệu...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 pt-20 bg-gray-50">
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
                Xem tất cả lịch họp ({meetings.length})
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'history'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Lịch sử lịch họp đã xác nhận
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
                placeholder="Tìm kiếm theo tiêu đề, địa điểm, quản lý, trạng thái..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full px-4 py-2 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-4">  
              <button
                onClick={exportToExcel}
                disabled={filteredMeetings.length === 0}
                className="flex items-center gap-2 px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <span>📊</span>
                Xuất Excel
              </button>
              <button 
                className="flex items-center justify-center w-32 h-12 text-white transition bg-blue-500 rounded-full hover:bg-blue-600"
                onClick={() => setShowForm(true)}
              >
                Thêm lịch họp
              </button>
            </div>
          </div>
        </div>

        {/* Form đăng ký meeting */}
        {showForm && (
          <MeetingRegister
            employees={employees}
            rooms={rooms}
            equipments={equipments}
            supportUnits={supportUnits}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}

        {/* Meeting Table */}
        <MeetingTable 
          meetings={formatMeetingsForTable(filteredMeetings)}
          onDeleteMeeting={handleDeleteMeeting}
          showActions={activeTab === 'all'}
        />

        {/* Thông tin số lượng */}
        <div className="mt-4 text-sm text-gray-600">
          Hiển thị {filteredMeetings.length} / {meetings.length} lịch họp
          {activeTab === 'history' && ' (đã xác nhận)'}
        </div>
      </div>
    </div>
  );
};

export default HomePage;