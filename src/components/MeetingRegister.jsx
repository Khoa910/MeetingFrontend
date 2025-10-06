import React, { useState } from 'react';

const MeetingRegister = ({ employees = [], rooms = [], equipments = [], supportUnits = [], onSubmit, onCancel, editMeetingId = null }) => {
  const [formData, setFormData] = useState({
    idRoom: '',
    idEmployee: 'NV001', 
    idUnit: '',
    idEquipment: '',
    Event: '',
    Address: '',
    DateStart: '',
    DateEnd: '',
    DateCreate: '',
    MainManager: '',
    SupportManager: '',
    Attender: 0,
    Content: '',
    Note: '',
    StatusBooking: 'Pending', // ← Sửa từ Status thành StatusBooking
    Description: '',
    FileName: '',
    FilePath: '', // ← Sửa từ FileLink thành FilePath
    IdeaDiscussion: '' // ← Sửa từ IdeaDiscuss thành IdeaDiscussion
  });

  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('basic');

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.Event.trim()) newErrors.Event = 'Tên sự kiện là bắt buộc';
    if (!formData.Address.trim()) newErrors.Address = 'Địa chỉ là bắt buộc';
    if (!formData.DateStart) newErrors.DateStart = 'Thời gian bắt đầu là bắt buộc';
    if (!formData.DateEnd) newErrors.DateEnd = 'Thời gian kết thúc là bắt buộc';
    if (new Date(formData.DateStart) >= new Date(formData.DateEnd)) {
      newErrors.DateEnd = 'Thời gian kết thúc phải sau thời gian bắt đầu';
    }
    if (!formData.Room.trim()) newErrors.Room = 'Phòng họp là bắt buộc';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const submissionData = {
        ...formData,
        DateStart: new Date(formData.DateStart).toISOString(),
        DateEnd: new Date(formData.DateEnd).toISOString(),
        DateCreate: new Date().toISOString()
      };
      
      onSubmit(submissionData);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        FileName: file.name,
        FileLink: URL.createObjectURL(file)
      }));
    }
  };

  const nextTab = (e) => {
    e.preventDefault(); // QUAN TRỌNG: Ngăn sự kiện mặc định
    
    // Validate basic info before moving to details
    const basicFields = ['Event', 'Address', 'DateStart', 'DateEnd', 'Room'];
    const basicErrors = {};
    
    basicFields.forEach(field => {
      if (!formData[field] || (typeof formData[field] === 'string' && !formData[field].trim())) {
        basicErrors[field] = 'Trường này là bắt buộc';
      }
    });
    
    if (Object.keys(basicErrors).length === 0) {
      setActiveTab('details');
      setErrors({});
    } else {
      setErrors(basicErrors);
    }
  };

  const prevTab = (e) => {
    e.preventDefault();
    setActiveTab('basic');
  };

  const handleCancel = (e) => {
    e.preventDefault();
    onCancel();
  };

  // Ngăn click trên modal đóng form
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      onClick={handleCancel} // Đóng form khi click outside
    >
      <div 
        className="w-full max-w-6xl bg-white rounded-lg shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={handleModalClick} // Ngăn click inside đóng form
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Đăng ký lịch họp mới</h2>
          <button
            onClick={handleCancel}
            className="p-2 text-gray-400 transition-colors rounded-full hover:text-gray-600 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('basic');
              }}
              className={`flex-1 py-4 px-6 text-center font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'basic'
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Thông tin cơ bản
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                if (activeTab === 'details') {
                  setActiveTab('details');
                }
              }}
              className={`flex-1 py-4 px-6 text-center font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'details'
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } ${
                activeTab !== 'details' ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Chi tiết lịch họp
            </button>
          </nav>
        </div>

        <form onSubmit={handleSubmit} className="p-6" onClick={handleModalClick}>
          {/* Tab 1: Basic Information */}
          {activeTab === 'basic' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Sự kiện *
                  </label>
                  <input
                    type="text"
                    name="Event"
                    value={formData.Event}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.Event ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Nhập tên sự kiện"
                  />
                  {errors.Event && (
                    <p className="mt-1 text-sm text-red-500">{errors.Event}</p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Vị trí
                  </label>
                  <input
                    type="text"
                    value="Văn phòng Sandora"
                    readOnly
                    className="w-full px-3 py-2 text-gray-600 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Địa chỉ bên ngoài *
                  </label>
                  <input
                    type="text"
                    name="Address"
                    value={formData.Address}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.Address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Nhập địa chỉ tổ chức"
                  />
                  {errors.Address && (
                    <p className="mt-1 text-sm text-red-500">{errors.Address}</p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Ngày tạo đăng ký
                  </label>
                  <input
                    type="text"
                    value={new Date().toLocaleDateString('vi-VN')}
                    readOnly
                    className="w-full px-3 py-2 text-gray-600 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Thời gian bắt đầu *
                  </label>
                  <input
                    type="datetime-local"
                    name="DateStart"
                    value={formData.DateStart}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.DateStart ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.DateStart && (
                    <p className="mt-1 text-sm text-red-500">{errors.DateStart}</p>
                  )}
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Thời gian kết thúc *
                  </label>
                  <input
                    type="datetime-local"
                    name="DateEnd"
                    value={formData.DateEnd}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.DateEnd ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.DateEnd && (
                    <p className="mt-1 text-sm text-red-500">{errors.DateEnd}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Chủ trì
                  </label>
                  <input
                    type="text"
                    name="MainManager"
                    value={formData.MainManager}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập tên chủ trì"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Chủ trì khác
                  </label>
                  <input
                    type="text"
                    name="SupportManager"
                    value={formData.SupportManager}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập tên chủ trì khác"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Số lượng người tham gia
                  </label>
                  <input
                    type="number"
                    name="Attender"
                    value={formData.Attender}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Phòng họp *
                  </label>
                  <input
                    type="text"
                    name="Room"
                    value={formData.Room}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors.Room ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Nhập tên phòng họp"
                  />
                  {errors.Room && (
                    <p className="mt-1 text-sm text-red-500">{errors.Room}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Nội dung đăng ký
                  </label>
                  <input
                    type="text"
                    name="Content"
                    value={formData.Content}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.Content && (
                    <p className="mt-1 text-sm text-red-500">{errors.Content}</p>
                  )}
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Mã người đăng ký
                  </label>
                  <input
                    type="text"
                    value={formData.Employee}
                    readOnly
                    className="w-full px-3 py-2 text-gray-600 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed"
                  />
                </div>
              </div>
              
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Thành phần ngoài
                </label>
                <input
                    type="text"
                    name="Note"
                    value={formData.Note}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* Tab 2: Details & Support */}
          {activeTab === 'details' && (
            <div className="space-y-6">

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Mã đơn vị (ID Unit)
                  </label>
                  <input
                    type="text"
                    name="Unit"
                    value={formData.Unit}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã đơn vị"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Mã thiết bị (ID Equipment)
                  </label>
                  <input
                    type="text"
                    name="Equipment"
                    value={formData.Equipment}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã thiết bị"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Mã đơn vị hỗ trợ
                  </label>
                  <input
                    type="text"
                    name="Unit"
                    value={formData.Unit}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã đơn vị"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Nội dung
                  </label>
                  <input
                    type="text"
                    name="Description"
                    value={formData.Description}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Mã người phụ trách
                  </label>
                  <input
                    type="text"
                    name="Equipment"
                    value={formData.Equipment}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã thiết bị"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Tên tệp tin
                  </label>
                  <input
                    type="text"
                    name="FileName"
                    value={formData.FileName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã thiết bị"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Đường dẫn
                  </label>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                  />
                  {formData.FileName && (
                    <p className="mt-2 text-sm text-green-600">
                      Đã chọn: {formData.FileName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    ID công cụ
                  </label>
                  <input
                    type="text"
                    name="Unit"
                    value={formData.Unit}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã đơn vị"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Tên công cụ
                  </label>
                  <input
                    type="text"
                    name="Equipment"
                    value={formData.Equipment}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã thiết bị"
                  />
                </div>
                
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Trạng thái sử dụng
                  </label>
                  <input
                    type="text"
                    name="Equipment"
                    value={formData.Equipment}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Nhập mã thiết bị"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Ý kiến thảo luận
                </label>
                <textarea
                  name="IdeaDiscuss"
                  value={formData.IdeaDiscuss}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Nhập các ý kiến, vấn đề cần thảo luận"
                />
              </div>

            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between pt-6 mt-6 border-t border-gray-200">
            <div>
              {activeTab === 'details' && (
                <button
                  type="button"
                  onClick={prevTab}
                  className="px-6 py-2 text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  ← Quay lại
                </button>
              )}
            </div>
            
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Hủy
              </button>
              
              {activeTab === 'basic' ? (
                <button
                  type="button"
                  onClick={nextTab}
                  className="px-6 py-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  Tiếp theo →
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-2 text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"
                >
                  Đăng ký lịch họp
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MeetingRegister;

import React, { useState, useEffect } from 'react';
import { meetingAPI } from '../api/meetingAPI';

const MeetingRegister = ({ 
  employees = [], 
  rooms = [], 
  equipments = [], 
  supportUnits = [], 
  onSubmit, 
  onCancel,
  editMeetingId = null // Thêm prop cho chức năng edit
}) => {
  const [formData, setFormData] = useState({
    idRoom: '',
    idEmployee: 'NV001', 
    idUnit: '',
    idEquipment: '',
    Event: '',
    Address: '',
    DateStart: '',
    DateEnd: '',
    DateCreate: '',
    MainManager: '',
    SupportManager: '',
    Attender: 0,
    Content: '',
    Note: '',
    StatusBooking: 'Pending',
    Description: '',
    FileName: '',
    FilePath: '',
    IdeaDiscussion: ''
  });

  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('basic');
  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState({
    employees: [],
    rooms: [],
    equipments: [],
    supportUnits: []
  });

  // Load data từ API khi component mount
  useEffect(() => {
    loadInitialData();
    
    // Nếu là edit mode, load meeting data
    if (editMeetingId) {
      loadMeetingData(editMeetingId);
    }
  }, [editMeetingId]);

  // Load meeting data khi edit
  const loadMeetingData = async (meetingId) => {
    try {
      setLoading(true);
      const response = await meetingAPI.getById(meetingId);
      const meeting = response.data;
      
      // Format dates for datetime-local input
      const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toISOString().slice(0, 16);
      };

      setFormData({
        idRoom: meeting.idRoom || '',
        idEmployee: meeting.idEmployee || 'NV001',
        idUnit: meeting.idUnit || '',
        idEquipment: meeting.idEquipment || '',
        Event: meeting.Event || '',
        Address: meeting.Address || '',
        DateStart: formatDateForInput(meeting.DateStart),
        DateEnd: formatDateForInput(meeting.DateEnd),
        DateCreate: meeting.DateCreate || '',
        MainManager: meeting.MainManager || '',
        SupportManager: meeting.SupportManager || '',
        Attender: meeting.Attender || 0,
        Content: meeting.Content || '',
        Note: meeting.Note || '',
        StatusBooking: meeting.StatusBooking || 'Pending',
        Description: meeting.Description || '',
        FileName: meeting.FileName || '',
        FilePath: meeting.FilePath || '',
        IdeaDiscussion: meeting.IdeaDiscussion || ''
      });
    } catch (error) {
      console.error('Error loading meeting data:', error);
      alert('Không thể tải dữ liệu cuộc họp');
    } finally {
      setLoading(false);
    }
  };

  // Load initial data for dropdowns
  const loadInitialData = async () => {
    try {
      setLoading(true);
      
      // Chỉ load nếu không được truyền qua props
      const [employeesRes, roomsRes, equipmentsRes, supportUnitsRes] = await Promise.all([
        employees.length === 0 ? meetingAPI.getEmployees() : Promise.resolve({ data: employees }),
        rooms.length === 0 ? meetingAPI.getRooms() : Promise.resolve({ data: rooms }),
        equipments.length === 0 ? meetingAPI.getEquipments() : Promise.resolve({ data: equipments }),
        supportUnits.length === 0 ? meetingAPI.getSupportUnits() : Promise.resolve({ data: supportUnits })
      ]);

      setApiData({
        employees: employeesRes.data || [],
        rooms: roomsRes.data || [],
        equipments: equipmentsRes.data || [],
        supportUnits: supportUnitsRes.data || []
      });
    } catch (error) {
      console.error('Error loading initial data:', error);
      alert('Không thể tải dữ liệu khởi tạo');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.Event.trim()) newErrors.Event = 'Tên sự kiện là bắt buộc';
    if (!formData.Address.trim()) newErrors.Address = 'Địa chỉ là bắt buộc';
    if (!formData.DateStart) newErrors.DateStart = 'Thời gian bắt đầu là bắt buộc';
    if (!formData.DateEnd) newErrors.DateEnd = 'Thời gian kết thúc là bắt buộc';
    if (new Date(formData.DateStart) >= new Date(formData.DateEnd)) {
      newErrors.DateEnd = 'Thời gian kết thúc phải sau thời gian bắt đầu';
    }
    if (!formData.idRoom) newErrors.idRoom = 'Phòng họp là bắt buộc';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const submissionData = {
        ...formData,
        DateStart: new Date(formData.DateStart).toISOString(),
        DateEnd: new Date(formData.DateEnd).toISOString(),
        DateCreate: formData.DateCreate || new Date().toISOString(),
        Attender: parseInt(formData.Attender) || 0
      };

      let response;
      
      if (editMeetingId) {
        // Update existing meeting
        response = await meetingAPI.update(editMeetingId, submissionData);
        alert('Cập nhật lịch họp thành công!');
      } else {
        // Create new meeting
        response = await meetingAPI.create(submissionData);
        alert('Đăng ký lịch họp thành công!');
      }

      // Gọi callback từ parent component nếu có
      if (onSubmit) {
        onSubmit(response.data);
      }
      
    } catch (error) {
      console.error('Error submitting meeting:', error);
      const errorMessage = error.response?.data?.message || 'Có lỗi xảy ra khi đăng ký lịch họp';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        FileName: file.name,
        FilePath: URL.createObjectURL(file)
      }));
    }
  };

  const nextTab = (e) => {
    e.preventDefault();
    
    const basicFields = ['Event', 'Address', 'DateStart', 'DateEnd', 'idRoom'];
    const basicErrors = {};
    
    basicFields.forEach(field => {
      if (!formData[field] || (typeof formData[field] === 'string' && !formData[field].trim())) {
        basicErrors[field] = 'Trường này là bắt buộc';
      }
    });
    
    if (Object.keys(basicErrors).length === 0) {
      setActiveTab('details');
      setErrors({});
    } else {
      setErrors(basicErrors);
    }
  };

  const prevTab = (e) => {
    e.preventDefault();
    setActiveTab('basic');
  };

  const handleCancel = (e) => {
    e.preventDefault();
    if (onCancel) {
      onCancel();
    }
  };

  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  // Sử dụng data từ API hoặc từ props
  const displayData = {
    employees: employees.length > 0 ? employees : apiData.employees,
    rooms: rooms.length > 0 ? rooms : apiData.rooms,
    equipments: equipments.length > 0 ? equipments : apiData.equipments,
    supportUnits: supportUnits.length > 0 ? supportUnits : apiData.supportUnits
  };

  if (loading && editMeetingId) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
        <div className="p-6 bg-white rounded-lg">
          <div className="text-center">Đang tải dữ liệu...</div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      onClick={handleCancel}
    >
      <div 
        className="w-full max-w-6xl bg-white rounded-lg shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={handleModalClick}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {editMeetingId ? 'Chỉnh sửa lịch họp' : 'Đăng ký lịch họp mới'}
          </h2>
          <button
            onClick={handleCancel}
            className="p-2 text-gray-400 transition-colors rounded-full hover:text-gray-600 hover:bg-gray-100"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Rest of your existing JSX remains the same, but update dropdowns */}
        
        {/* Ví dụ update dropdown cho Phòng họp */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Phòng họp *
          </label>
          <select
            name="idRoom"
            value={formData.idRoom}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.idRoom ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Chọn phòng họp</option>
            {displayData.rooms.map(room => (
              <option key={room.id} value={room.id}>
                {room.name || room.roomName}
              </option>
            ))}
          </select>
          {errors.idRoom && (
            <p className="mt-1 text-sm text-red-500">{errors.idRoom}</p>
          )}
        </div>

        {/* Các dropdown khác cũng update tương tự */}

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 mt-6 border-t border-gray-200">
          <div>
            {activeTab === 'details' && (
              <button
                type="button"
                onClick={prevTab}
                disabled={loading}
                className="px-6 py-2 text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                ← Quay lại
              </button>
            )}
          </div>
          
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="px-6 py-2 text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Hủy
            </button>
            
            {activeTab === 'basic' ? (
              <button
                type="button"
                onClick={nextTab}
                disabled={loading}
                className="px-6 py-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Tiếp theo →
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? 'Đang xử lý...' : (editMeetingId ? 'Cập nhật' : 'Đăng ký lịch họp')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingRegister;