import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChangePhoneModal, ChangeProfileModal, EditWorkspaceModal } from './Modals';

const Sidebar = ({ currentUser, currentWorkspace, onUserUpdate, onWorkspaceUpdate }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSettings, setShowSettings] = useState(false);
  
  // Add these modal states
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showWorkspaceModal, setShowWorkspaceModal] = useState(false);

  const handleEditClick = () => {
    // Change this to open the modal
    setShowWorkspaceModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    alert('Logged out successfully!');
    navigate('/');
  };

  return (
    <>
      <div className="w-64 bg-white h-screen shadow-md p-4 flex flex-col">
        <h1 className="text-xl font-bold text-blue-600 mb-8 cursor-pointer" onClick={() => navigate('/dashboard')}>
          FlowForge
        </h1>

        <nav className="flex flex-col gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className={`text-left px-3 py-2 rounded hover:bg-blue-100 ${
              location.pathname === '/dashboard' ? 'bg-blue-100 font-semibold' : ''
            }`}
          >
            📊 Dashboard
          </button>

          <button
            onClick={handleEditClick}
            className="text-left px-3 py-2 rounded hover:bg-blue-100"
          >
            ✏️ Edit Workspace
          </button>

          <div>
            <button
              onClick={() => setShowSettings((prev) => !prev)}
              className="text-left w-full px-3 py-2 rounded hover:bg-blue-100"
            >
              ⚙️ Settings
            </button>
            {showSettings && (
              <div className="ml-4 mt-2 flex flex-col gap-2">
                <button
                  onClick={() => setShowPhoneModal(true)}
                  className="text-sm text-left text-gray-700 hover:underline"
                >
                  📞 Change Phone Number
                </button>
                <button
                  onClick={() => setShowProfileModal(true)}
                  className="text-sm text-left text-gray-700 hover:underline"
                >
                  👤 Change Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="text-sm text-left text-red-600 hover:underline"
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Add all the modals here */}
      <ChangePhoneModal
        isOpen={showPhoneModal}
        onClose={() => setShowPhoneModal(false)}
        currentPhone={currentUser?.phone}
        onUpdate={(newPhone) => {
          if (onUserUpdate) {
            onUserUpdate({ ...currentUser, phone: newPhone });
          }
        }}
      />
      
      <ChangeProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        currentUser={currentUser}
        onUpdate={(updatedUser) => {
          if (onUserUpdate) {
            onUserUpdate(updatedUser);
          }
        }}
      />
      
      <EditWorkspaceModal
        isOpen={showWorkspaceModal}
        onClose={() => setShowWorkspaceModal(false)}
        workspace={currentWorkspace}
        onUpdate={(updatedWorkspace) => {
          if (onWorkspaceUpdate) {
            onWorkspaceUpdate(updatedWorkspace);
          }
        }}
      />
    </>
  );
};

export default Sidebar;