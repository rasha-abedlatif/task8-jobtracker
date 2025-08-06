import React, { useRef } from 'react';
import { useJobContext } from '../context/JobContext';

const ExportImport = () => {
  const { importJobs, exportJobs } = useJobContext();
  const fileRef = useRef();

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed)) {
          importJobs(parsed);
          alert('Jobs imported successfully!');
        } else {
          alert('Invalid JSON format');
        }
      } catch (err) {
        alert('Error parsing JSON');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex gap-4 mt-6">
     <button
  onClick={exportJobs}
  className="
    bg-[#567c8d]          
    text-white
    px-4 py-2
    rounded-md
    hover:bg-[#2f4156]     
    focus:outline-none
    focus:ring-2
    focus:ring-[#c8d9e6]   
    transition
  "
>
  Export JSON
</button>

      <input
        type="file"
        accept=".json"
        ref={fileRef}
        onChange={handleImport}
        className="hidden"
      />

     <button
  onClick={() => fileRef.current.click()}
  className="
    bg-[#2f4156]           
    text-white
    px-4 py-2
    rounded-md
    hover:bg-[#567c8d]    
    focus:outline-none
    focus:ring-2
    focus:ring-[#c8d9e6]  
    transition
  "
>
  Import JSON
</button>
    </div>
  );
};

export default ExportImport;
