import { motion, AnimatePresence } from 'motion/react';
import React from 'react';

type EdgePanelProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position: 'left' | 'right';
  edgePanelColor: string;
};

export const EdgePanel: React.FC<EdgePanelProps> = ({ isOpen, onClose, title, children, position, edgePanelColor }) => {
  const variants = {
    closed: {
      x: position === 'left' ? '-100%' : '100%',
    },
    open: {
      x: '0',
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={variants}
          className={`fixed top-0 bottom-0 z-50 bg-${edgePanelColor}-900/90 backdrop-blur-md border-[3px] border-[#009A44] shadow-2xl p-6 overflow-y-auto`}
          style={{
            [position]: 0,
            width: '300px',
          }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">{title}</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700">
              ✕
            </button>
          </div>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
