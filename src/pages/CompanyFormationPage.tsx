import React from 'react'
// ... existing imports ...
// Update the box styles in the grid sections
;
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div className="bg-[#1B1537]/80 backdrop-blur-sm rounded-xl p-6 border border-[#2D2755] hover:border-[#EA3A70]/30 transition-all duration-300 transform hover:scale-[1.02]">
      <div className="p-3 bg-[#EA3A70]/10 rounded-lg inline-block mb-4">
        <UploadIcon className="h-6 w-6 text-[#EA3A70]" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Document Management</h3>
      <p className="text-indigo-200 mb-4">{/* ... existing content ... */}</p>
    </div>
    <div className="bg-[#1B1537]/80 backdrop-blur-sm rounded-xl p-6 border border-[#2D2755] hover:border-[#EA3A70]/30 transition-all duration-300 transform hover:scale-[1.02]">
      {/* Similar styling for other boxes */}
    </div>
  </div>,
// Update feature boxes
// Update feature boxes
<div className="bg-[#1B1537]/90 backdrop-blur-md rounded-xl p-6 border border-[#2D2755] hover:border-[#EA3A70]/30 transition-all duration-300">
      <div className="flex items-center mb-4">
        <div className="p-3 bg-[#EA3A70]/10 rounded-lg mr-4">
          <MessageCircleIcon className="h-6 w-6 text-[#EA3A70]" />
        </div>
        <h3 className="text-xl font-bold text-white">
          {/* ... existing content ... */}
        </h3>
      </div>
      {/* ... existing content ... */}
    </div>,
// Update timeline items
// Update timeline items
<div className="relative pl-16">
      <div className={`absolute left-4 w-5 h-5 rounded-full border-2 ${step.completed ? 'border-[#EA3A70] bg-[#EA3A70]/20' : 'border-[#2D2755] bg-[#1B1537]/50'}`} />
      <div className={`bg-[#1B1537]/80 backdrop-blur-sm rounded-xl p-4 border ${step.completed ? 'border-[#EA3A70]/30' : 'border-[#2D2755]'} transform hover:scale-[1.02] transition-all duration-300`}>
        {/* ... existing content ... */}
      </div>
    </div>,
// Update document cards
// Update document cards
<div className="flex items-center justify-between p-4 bg-[#1B1537]/80 backdrop-blur-sm rounded-xl border border-[#2D2755] hover:border-[#EA3A70]/30 transition-all duration-300">
      <div className="flex items-center">
        <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-3" />
        <div>
          <div className="text-white">{doc.name}</div>
          <div className="text-indigo-300 text-xs">{doc.date}</div>
        </div>
      </div>
      {/* ... existing content ... */}
    </div>,
// Update form sections
// Update form sections
<div className="bg-[#1B1537]/90 backdrop-blur-md rounded-xl p-6 border border-[#2D2755] mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input className="w-full bg-[#0F0B1F]/80 border border-[#2D2755] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#EA3A70] transition-colors" />
        {/* ... other form elements ... */}
      </div>
    </div>;