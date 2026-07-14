import { X, Upload, Camera } from 'lucide-react';
import { useState } from 'react';

interface ProfilePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhoto: string;
  onPhotoSelect: (photo: string) => void;
}

export function ProfilePhotoModal({ isOpen, onClose, currentPhoto, onPhotoSelect }: ProfilePhotoModalProps) {
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

  if (!isOpen) return null;

  // Simple smiley face icons with different colors
  const generateSmiley = (color: string) => {
    const svg = `
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="${color}"/>
        <circle cx="60" cy="60" r="35" fill="white"/>
        <circle cx="48" cy="52" r="4" fill="${color}"/>
        <circle cx="72" cy="52" r="4" fill="${color}"/>
        <path d="M 45 65 Q 60 75 75 65" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  };

  const avatarOptions = [
    generateSmiley('#0076CE'),
    generateSmiley('#008000'),
    generateSmiley('#D8282B'),
    generateSmiley('#FF6B35'),
    generateSmiley('#7B68EE'),
    generateSmiley('#20B2AA'),
    generateSmiley('#FF1493'),
    generateSmiley('#FFD700'),
    generateSmiley('#9370DB'),
    generateSmiley('#00CED1'),
    generateSmiley('#FF8C00'),
    generateSmiley('#4169E1'),
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        onPhotoSelect(result);
        onClose();
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar);
  };

  const handleConfirm = () => {
    if (selectedAvatar) {
      onPhotoSelect(selectedAvatar);
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl w-[600px] max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-[18px] font-semibold" style={{ color: '#0076CE' }}>
            Change Profile Photo
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Upload Section */}
          <div className="mb-6">
            <h3 className="text-[14px] font-semibold mb-3 text-gray-700">Upload Photo</h3>
            <label className="flex items-center justify-center gap-3 border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors">
              <Upload className="w-6 h-6 text-gray-400" />
              <span className="text-[14px] text-gray-600">Click to upload or drag and drop</span>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
              />
            </label>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-[13px] text-gray-500">or choose an avatar</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Avatar Grid */}
          <div className="mb-6">
            <h3 className="text-[14px] font-semibold mb-3 text-gray-700">Select Avatar</h3>
            <div className="grid grid-cols-4 gap-4">
              {avatarOptions.map((avatar, index) => (
                <div
                  key={index}
                  onClick={() => handleAvatarSelect(avatar)}
                  className={`relative cursor-pointer rounded-lg overflow-hidden border-4 transition-all ${
                    selectedAvatar === avatar 
                      ? 'border-blue-500 shadow-lg' 
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={avatar} 
                    alt={`Avatar ${index + 1}`} 
                    className="w-full h-full object-cover bg-gray-100"
                  />
                  {selectedAvatar === avatar && (
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                        <Camera className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-[14px] border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!selectedAvatar}
              className="flex-1 px-4 py-2 text-[14px] text-white rounded-md hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#0076CE' }}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}