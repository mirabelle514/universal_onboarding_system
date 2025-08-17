import React from 'react';
import { Copy, ExternalLink } from 'lucide-react';
import { copyToClipboard } from '../../utils/clipboard';

const CommandBlock = ({ command, description, note, action, codeBlock, expectedOutput }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-3">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900 mb-2">{description}</p>
        {command && (
          <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm mb-2 relative">
            <span className="text-gray-500">$ </span>{command}
            <button
              onClick={() => copyToClipboard(command)}
              className="absolute top-2 right-2 p-1 hover:bg-gray-700 rounded"
              title="Copy command"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        )}
        {codeBlock && (
          <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm mb-2 relative overflow-x-auto">
            <pre className="whitespace-pre-wrap">{codeBlock}</pre>
            <button
              onClick={() => copyToClipboard(codeBlock)}
              className="absolute top-2 right-2 p-1 hover:bg-gray-700 rounded"
              title="Copy code"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        )}
        {action && (
          <div className="bg-blue-50 border border-blue-200 p-3 rounded text-sm mb-2">
            <div className="flex items-center space-x-2">
              <ExternalLink className="w-4 h-4 text-blue-600" />
              <span className="text-blue-900">{action}</span>
            </div>
          </div>
        )}
        {expectedOutput && (
          <div className="bg-green-50 border border-green-200 p-2 rounded text-sm">
            <span className="text-green-700">Expected output: </span>
            <code className="text-green-800">{expectedOutput}</code>
          </div>
        )}
        {note && (
          <p className="text-sm text-gray-600 mt-2">
            <span className="font-medium">Note:</span> {note}
          </p>
        )}
      </div>
    </div>
  </div>
);

export default CommandBlock;