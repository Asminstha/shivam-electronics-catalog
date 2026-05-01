import { Download, Upload } from 'lucide-react';
import { useProductStore } from '../../store/productStore';
import { downloadJSON } from '../../utils/helpers';
import { useRef, useState } from 'react';

export default function ImportExport() {
  const { exportProducts, importProducts } = useProductStore();
  const fileInputRef = useRef(null);
  const [importMessage, setImportMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleExport = () => {
    const data = exportProducts();
    downloadJSON(data, `products_${new Date().toISOString().split('T')[0]}.json`);
    setImportMessage('✓ Products exported successfully!');
    setMessageType('success');
    setTimeout(() => setImportMessage(''), 3000);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = event.target?.result;
        const result = importProducts(jsonData);
        
        if (result.success) {
          setImportMessage('✓ Products imported successfully!');
          setMessageType('success');
        } else {
          setImportMessage(`✗ Error: ${result.message}`);
          setMessageType('error');
        }
      } catch (error) {
        setImportMessage('✗ Error reading file');
        setMessageType('error');
      }
    };
    reader.readAsText(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setTimeout(() => setImportMessage(''), 3000);
  };

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
        💾 Backup & Restore Products
      </h3>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        {/* Export Button */}
        <button
          onClick={handleExport}
          className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <Download size={20} />
          Export as JSON
        </button>

        {/* Import Button */}
        <button
          onClick={handleImportClick}
          className="flex-1 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <Upload size={20} />
          Import from JSON
        </button>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Import products file"
        />
      </div>

      {/* Message */}
      {importMessage && (
        <div className={`p-3 rounded-lg text-sm font-semibold ${
          messageType === 'success'
            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
        }`}>
          {importMessage}
        </div>
      )}

      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        📝 <strong>How it works:</strong> Export your products as a JSON file for backup. 
        Import previously exported files to restore your product catalog.
      </p>
    </div>
  );
}