"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"
import { generateReactHelpers } from "@uploadthing/react"
import type { OurFileRouter } from "@/app/api/uploadthing/core"

const { useUploadThing } = generateReactHelpers<OurFileRouter>()
type Box = { x:number; y:number; width:number; height:number }

export default function PrivatePhoto({label, onReady}: {label:string; onReady:(url:string)=>void}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const photo = useRef<ImageBitmap | null>(null)
  const anchor = useRef<{x:number;y:number} | null>(null)
  const [active, setActive] = useState(false)
  const [boxes, setBoxes] = useState<Box[]>([])
  const [error,setError] = useState("")
  const {startUpload,isUploading} = useUploadThing("realisationImage",{
    onUploadError:()=>setError("Envoi impossible. Vérifiez la photo et réessayez."),
  })
  useEffect(() => () => photo.current?.close(), [])
  function draw(masks:Box[]) {
    const c=canvas.current
    const ctx=c?.getContext("2d")
    if (!c || !ctx || !photo.current) return
    ctx.drawImage(photo.current,0,0,c.width,c.height)
    ctx.fillStyle="#101010"
    for (const b of masks) ctx.fillRect(b.x,b.y,b.width,b.height)
  }
  async function load(file: File) {
    setError("")
    try {
      const bitmap=await createImageBitmap(file)
      const c=canvas.current
      if (!c) { bitmap.close(); return }
      photo.current?.close()
      photo.current=bitmap
      const ratio=Math.min(1,1920/Math.max(bitmap.width,bitmap.height))
      c.width=Math.round(bitmap.width*ratio)
      c.height=Math.round(bitmap.height*ratio)
      setBoxes([])
      draw([])
      setActive(true)
    } catch { setError("Image illisible. Choisissez une photo JPEG, PNG ou WebP.") }
  }
  function point(e:PointerEvent<HTMLCanvasElement>) {
    const c=e.currentTarget
    const r=c.getBoundingClientRect()
    return {x:(e.clientX-r.left)*c.width/r.width, y:(e.clientY-r.top)*c.height/r.height}
  }
  function mask(e:PointerEvent<HTMLCanvasElement>,commit=false) {
    const start=anchor.current
    if (!start || !e.isPrimary || isUploading) return
    const end=point(e)
    const width=end.x-start.x, height=end.y-start.y
    const next=Math.abs(width)>2 && Math.abs(height)>2 ? [...boxes,{...start,width,height}] : boxes
    draw(next)
    if (commit) { setBoxes(next); anchor.current=null }
  }
  function upload() {
    setError("")
    draw(boxes)
    canvas.current?.toBlob(async blob=>{
      if (!blob || blob.size>4*1024*1024) { setError("Photo trop volumineuse. Choisissez une autre image."); return }
      try {
        const files=await startUpload([new File([blob],"atelier.jpg",{type:"image/jpeg"})])
        if (files?.[0]?.ufsUrl) onReady(files[0].ufsUrl)
        else setError("Envoi impossible. Réessayez.")
      } catch { setError("Envoi impossible. Réessayez.") }
    },"image/jpeg",.88)
  }
  return <div className="space-y-3">
    <input type="file" aria-label={label} disabled={isUploading} className="w-full text-sm" accept="image/jpeg,image/png,image/webp"
      onChange={e=>{ const file=e.target.files?.[0]; if(file) void load(file) }}/>
    <canvas aria-label={"Masquage sur la photo " + label} ref={canvas} className={active ? "w-full touch-none cursor-crosshair" : "hidden"}
      onPointerDown={e=>{if(e.isPrimary && !isUploading){e.currentTarget.setPointerCapture(e.pointerId);anchor.current=point(e)}}}
      onPointerMove={e=>mask(e)} onPointerUp={e=>mask(e,true)}
      onPointerCancel={()=>{anchor.current=null;draw(boxes)}} />
    {active && <div className="flex flex-wrap gap-3 text-sm">
      <button type="button" className="underline" disabled={!boxes.length || isUploading} onClick={()=>{const next=boxes.slice(0,-1);setBoxes(next);draw(next)}}>Annuler le dernier masque</button>
      <button type="button" className="bg-primary text-white rounded px-3 py-2" disabled={isUploading} onClick={upload}>{isUploading ? "Envoi…" : "Valider et envoyer la photo"}</button>
    </div>}
    {error && <p role="alert" className="text-red-700">{error}</p>}
  </div>
}
