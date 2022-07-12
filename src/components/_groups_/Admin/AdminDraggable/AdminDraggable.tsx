import React from 'react';
import './AdminDraggable.scss';

interface AdminDraggableProps {
  children: React.ReactNode;
}

const AdminDraggable: React.FC<AdminDraggableProps> = ({ children }) => {
  return (
    <div className="admin-draggable">
      {children}
    </div>
  );
};

export default AdminDraggable;
