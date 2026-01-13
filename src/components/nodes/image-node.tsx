'use client'

import { Handle, Position, NodeProps } from 'reactflow'
import { useWorkflowStore } from '@/store/workflow'
import { Upload, X } from 'lucide-react'
import { useRef } from 'react'

export function ImageNode({ id, data }: NodeProps) {
  const updateNode = useWorkflowStore((state) => state.updateNode)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64 = event.target?.result as string
        const currentImages = data.images || []
        updateNode(id, { images: [...currentImages, base64] })
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    const currentImages = data.images || []
    const newImages = currentImages.filter((_: string, i: number) => i !== index)
    updateNode(id, { images: newImages })
  }

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg shadow-sm min-w-[200px] max-w-[300px] hover:border-black transition-colors">
      <div className="flex items-center justify-center p-2 border-b border-gray-200 bg-gray-50">
        <span className="text-xs font-medium text-black uppercase tracking-wider">IMAGE</span>
      </div>
      
      <div className="p-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageUpload}
          className="hidden"
        />
        
        {(!data.images || data.images.length === 0) ? (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-24 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center gap-2 hover:border-black hover:bg-gray-50 transition-colors text-gray-500 hover:text-black"
          >
            <Upload className="w-5 h-5" />
            <span className="text-xs uppercase tracking-wide">Upload Images</span>
          </button>
        ) : (
          <div className="space-y-2">
            {data.images.map((image: string, index: number) => (
              <div key={index} className="relative group">
                <img
                  src={image}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-20 object-cover rounded border border-gray-200"
                />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 w-5 h-5 bg-black text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2 text-xs text-black border border-gray-300 rounded hover:bg-gray-50 transition-colors uppercase tracking-wide"
            >
              Add More Images
            </button>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-black border-2 border-white"
      />
    </div>
  )
}