import React,{useRef,useState} from "react";

const Resumepick=()=>{
    const fileInputRef=useRef();
    const [fileName,setFileName]=useState("");

    const handleClick = ()=>{
        fileInputRef.current.click();
    }

    const handleFileChange=(e)=>{
        const file=e.target.files[0];
        if(file){
            setFileName(file.name);
        }
    };

    return (
    <div className="flex justify-center item-center min-h-screen py-6">
      <div className="text-center">

        <button
          onClick={handleClick}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Upload Resume
        </button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />

        {fileName && (
          <p className="mt-3 text-gray-600">
            Selected: {fileName}
          </p>
        )}
      </div>
    </div>
  );
}

export default Resumepick;

