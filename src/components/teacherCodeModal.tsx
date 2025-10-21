'use client';

import { useState } from 'react';

interface ApplyAsTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ApplyAsTeacherModal({ isOpen, onClose }: ApplyAsTeacherModalProps) {
  const [inviteCode, setInviteCode] = useState('');

  const handleSubmit = () => {
    if (inviteCode === '') {
      alert('Ingresa el código de invitación');
      return;
    }

    // Aquí se debería llamar a la API para validar el código
    console.log('Código ingresado:', inviteCode);
    alert('Código enviado (simulación)');

    // Cierra el modal después de enviar
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="text-lg font-bold mb-4">Aplicar como docente</h2>
        <input
          type="text"
          placeholder="Código de invitación"
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
