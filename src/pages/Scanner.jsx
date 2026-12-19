import { CloudUpload } from 'lucide-react'
import { useState } from 'react'

const Scanner = () => {
  const [file, setFile] = useState(null)
  const [hash, setHash] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)
  const [dragged, setDragged] = useState(false)

  const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
};


const generateHash = async () => {
  if (!file) {
    setError("No file selected");
    return;
  }

  setIsGenerating(true);
  setError(null);
  setHash(null);

  try {
    const buffer = await file.arrayBuffer();

    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

    const hashHex = Array.from(new Uint8Array(hashBuffer))
      .map(byte => byte.toString(16).padStart(2, "0"))
      .join("");

    setHash(hashHex);

  } catch (error) {
    console.error(error);
    setError("Error generating hash");

  } finally {
    setIsGenerating(false);
  }
};


const handleFileChange = (e) => {
  const selectedFile = e.target.files?.[0] ?? null;

  setFile(selectedFile);
  setHash(null);
  setError(null);
};

const copyHash = async () => {
  if (!hash) return;

  try {
    await navigator.clipboard.writeText(hash);
  } catch (error) {
    console.error(error);
    setError("Failed to copy hash");
  }
};

const handleDragOver = (e) => {
  e.preventDefault();
  setDragged(true);
}

const handleDragLeave = (e) => {
  e.preventDefault();
  setDragged(false);
}
 

const handleDrop = (e) => {
  e.preventDefault();
  setDragged(false);

  const droppedFile = e.dataTransfer.files?.[0] ?? null;

  if (droppedFile) {
    setFile(droppedFile);
    setHash(null);
    setError(null);
  }
}

  return (
    <div className='bg-[#040a18] home-hero min-h-screen py-40 items-center justify-center flex flex-col'>
      <div className='flex flex-col items-center md:items-start justify-center gap-2'>
        <h1 className='text-white text-2xl md:text-3xl  font-poppins font-bold mr-0 md:mr-40'>File Scanner</h1>
        <p className='text-blue-50  md:w-full text-md md:text-lg lg:text-lg xl:text-lg font-sans font-medium mr-0 md:mr-40'>Analyze your file and generate its SHA-256 fingerprint.</p>
      </div>
      <div className='flex flex-col items-center justify-center gap-4 mt-10 border border-dashed border-gray-400 rounded-md h-70 w-80 md:w-150 hover:border-blue-500/60 transition-colors duration-300'>
        <CloudUpload size={42} className='text-blue-500' />
        <h1 className='text-white text-lg md:text-lg font-poppins font-bold'>Drag and drop your file here</h1>
        <p className='text-blue-50 text-md md:text-md lg:text-md xl:text-md font-sans font-medium'>or browse files from your device</p>
        <label className="inline-block cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-white">
          Choose file
          <input
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>
        <div className='flex flex-col items-start gap-4 mt-10 rounded-lg bg-[#060e33ea] h-50 w-80 md:w-150'>
          <h1 className='text-white text-lg md:text-lg font-poppins font-semibold mt-5 ml-5'>File information</h1>
          <p className='text-blue-50 text-md md:text-md lg:text-md xl:text-md font-sans font-medium ml-5'>File name: {file ? file.name : 'No file selected'}</p>
          <p className='text-blue-50 text-md md:text-md lg:text-md xl:text-md font-sans font-medium ml-5'>File size: {file ? formatFileSize(file.size) : 'No file selected'}</p>
          <p className='text-blue-50 text-md md:text-md lg:text-md xl:text-md font-sans font-medium ml-5'>File type: {file ? (file.type || "Unknown file type") : "No file selected"}</p>
        </div>
        <button 
          className='bg-blue-600 text-white w-80 md:w-150 h-10 rounded-md mt-10 hover:bg-blue-700 transition-colors duration-300 font-semibold'
          onClick={generateHash}
          disabled={!file || isGenerating}
        >
          {isGenerating ? "Generating..." : "Generate SHA-256 Hash"}
        </button>
        {error && (
            <p className="text-red-400 text-sm mt-3">
              {error}
            </p>
          )}
        {hash && (
          <div className='flex flex-col items-start gap-4 mt-10 rounded-lg bg-[#060e33ea] h-50 w-80 md:w-150'>
            <h1 className='text-white text-lg md:text-lg font-poppins font-semibold mt-5 ml-5 bg-blue-600 p-1 rounded-lg'>SHA-256 Hash</h1>
            <p className='text-blue-50 text-md w-70 md:w-full md:text-md lg:text-md xl:text-md font-sans font-medium ml-5 break-all'>{hash}</p>
            <button 
              className='bg-blue-600 text-white w-30 md:w-25 h-10 rounded-md mt-2 hover:bg-blue-700 transition-colors duration-300 font-semibold mx-auto'
              onClick={copyHash} >Copy Hash</button>
           </div> 
        )}
    </div>
  )
}

export default Scanner