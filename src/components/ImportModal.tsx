import React, { useState } from 'react';
import { X, Upload, Download, AlertCircle } from 'lucide-react';
import * as XLSX from 'xlsx';
import { toast } from 'react-hot-toast';
import { supabase } from '../utils/supabase';
import { bookSchema, borrowerSchema } from '../utils/validation';

interface ImportModalProps {
  type: 'books' | 'borrowers';
  onClose: () => void;
  onSuccess: () => void;
}

const ImportModal: React.FC<ImportModalProps> = ({ type, onClose, onSuccess }) => {
  const [importing, setImporting] = useState(false);
  const [results, setResults] = useState<{ success: number; failed: number }>({ success: 0, failed: 0 });
  const [errors, setErrors] = useState<string[]>([]);

  const downloadTemplate = () => {
    const wb = XLSX.utils.book_new();
    let ws;

    if (type === 'books') {
      ws = XLSX.utils.aoa_to_sheet([
        ['Title', 'Author', 'ISBN', 'Genre', 'PublishedYear', 'CoverUrl'],
        ['The Great Gatsby', 'F. Scott Fitzgerald', '9780743273565', 'Fiction', '1925', 'https://example.com/cover.jpg']
      ]);
    } else {
      ws = XLSX.utils.aoa_to_sheet([
        ['Name', 'Email', 'Phone', 'Address'],
        ['John Doe', 'john@example.com', '1234567890', '123 Main St']
      ]);
    }

    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, `${type}_template.xlsx`);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setImporting(true);
      setErrors([]);
      
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const worksheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);

          let successCount = 0;
          let failedCount = 0;
          const newErrors: string[] = [];

          for (const row of jsonData) {
            try {
              if (type === 'books') {
                const validatedBook = bookSchema.parse({
                  title: row.Title,
                  author: row.Author,
                  isbn: row.ISBN,
                  genre: row.Genre,
                  publishedYear: parseInt(row.PublishedYear),
                  coverUrl: row.CoverUrl
                });

                const { error } = await supabase
                  .from('books')
                  .insert([validatedBook]);

                if (error) throw error;
                successCount++;
              } else {
                const validatedBorrower = borrowerSchema.parse({
                  name: row.Name,
                  email: row.Email,
                  phone: row.Phone,
                  address: row.Address
                });

                const { error } = await supabase
                  .from('borrowers')
                  .insert([validatedBorrower]);

                if (error) throw error;
                successCount++;
              }
            } catch (error) {
              failedCount++;
              newErrors.push(`Row ${failedCount + successCount}: ${error.message}`);
            }
          }

          setResults({ success: successCount, failed: failedCount });
          setErrors(newErrors);
          
          if (successCount > 0) {
            toast.success(`Successfully imported ${successCount} ${type}`);
            onSuccess();
          }
        } catch (error) {
          toast.error('Error processing file');
          console.error('Import error:', error);
        }
      };

      reader.readAsArrayBuffer(file);
    } catch (error) {
      toast.error('Error uploading file');
      console.error('Upload error:', error);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-800">
            Import {type.charAt(0).toUpperCase() + type.slice(1)}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h4 className="font-medium text-gray-700 mb-2">Instructions</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-600">
              <li>Download the template file below</li>
              <li>Fill in your data following the template format</li>
              <li>Upload the completed file to import your data</li>
            </ol>
          </div>

          <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 mb-6">
            <input
              type="file"
              accept=".xlsx"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
              disabled={importing}
            />

            <div className="flex flex-col items-center space-y-4">
              <button
                onClick={() => downloadTemplate()}
                className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
              >
                <Download size={16} className="mr-2" />
                Download Template
              </button>

              <label
                htmlFor="file-upload"
                className={`flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 cursor-pointer ${
                  importing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Upload size={16} className="mr-2" />
                {importing ? 'Importing...' : 'Upload File'}
              </label>
            </div>
          </div>

          {(results.success > 0 || results.failed > 0) && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-2">Import Results</h4>
              <div className="flex space-x-4">
                <div className="px-4 py-2 bg-green-50 text-green-700 rounded-md">
                  Success: {results.success}
                </div>
                <div className="px-4 py-2 bg-red-50 text-red-700 rounded-md">
                  Failed: {results.failed}
                </div>
              </div>
            </div>
          )}

          {errors.length > 0 && (
            <div className="bg-red-50 rounded-md p-4">
              <div className="flex items-center mb-2">
                <AlertCircle size={16} className="text-red-500 mr-2" />
                <h4 className="font-medium text-red-800">Import Errors</h4>
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm text-red-600">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportModal;