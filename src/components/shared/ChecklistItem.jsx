import React from 'react';
import { CheckCircle, Circle, ChevronDown, ChevronRight } from 'lucide-react';

const ChecklistItem = ({ 
  item, 
  isChecked, 
  isExpanded, 
  onCheck, 
  onToggleExpand, 
  color = 'blue',
  children 
}) => {
  return (
    <div
      className={`border rounded-lg transition-all ${
        isChecked 
          ? `bg-${color}-50 border-${color}-200` 
          : 'bg-white border-gray-200'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">
            <button
              onClick={() => onCheck(item.id)}
              className="focus:outline-none"
            >
              {isChecked ? (
                <CheckCircle className={`w-5 h-5 text-${color}-600`} />
              ) : (
                <Circle className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className={`text-sm font-medium ${
                isChecked ? `text-${color}-900 line-through` : 'text-gray-900'
              }`}>
                {item.text}
              </p>
              {children && (
                <button
                  onClick={() => onToggleExpand(item.id)}
                  className="ml-2 p-1 hover:bg-gray-100 rounded"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  )}
                </button>
              )}
            </div>
            
            {isExpanded && children && (
              <div className={`mt-4 pl-4 border-l-2 border-${color}-200`}>
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistItem;