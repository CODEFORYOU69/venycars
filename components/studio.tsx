"use client"

import { useRef } from "react"
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"

// Original outlines use a 900-unit grid. Textures retain only the visible bounds plus bleed.
// Keeping them in SVG lets the camera move without resampling a canvas.
const shots = {
  left: {
    view: "136 413 606 299", x:126, y:405, width:630, height:315,
    outline: "M138 662 L140 604 147 598 Q152 580 167 558 Q180 505 225 502 L282 497 Q263 488 276 466 Q286 459 310 466 L338 441 Q360 419 407 418 Q489 412 578 421 Q600 419 622 435 L673 437 671 445 633 445 644 457 658 457 658 446 665 446 665 456 674 456 677 452 712 452 711 456 676 457 674 468 665 470 665 475 Q681 467 680 500 Q717 502 735 522 Q745 564 736 643 Q731 677 719 678 L665 678 653 660 606 674 Q597 710 582 709 L476 704 214 692 Q166 696 160 676 Q139 673 138 662 Z"
  },
  right: {
    view: "214 231 532 186", x:204, y:222, width:552, height:204,
    outline: "M216 345 L219 285 Q222 267 285 267 L292 259 309 262 Q362 228 431 234 Q476 235 504 244 Q541 257 580 285 Q684 286 743 346 Q740 357 727 370 L744 389 Q670 416 499 406 Q483 420 450 414 L425 406 418 389 254 378 Q225 391 220 351 Z"
  },
  center: {
    view: "271 208 374 211", x:264, y:198, width:390, height:228,
    outline: "M275 337 Q276 269 304 261 L321 257 Q291 251 293 246 Q294 238 321 239 L325 254 368 223 Q383 211 409 211 Q487 208 535 212 Q551 213 563 225 L600 262 605 257 Q603 239 613 242 L635 244 Q650 255 613 260 L611 264 Q640 265 641 335 L643 340 639 387 Q638 408 594 411 L445 417 316 408 Q272 406 274 384 L276 375 274 337 Z"
  }
}

function Car({ name, progress, pointer }: {
  name: keyof typeof shots
  progress: MotionValue<number>
  pointer: MotionValue<number>
}) {
  const shot = shots[name]
  const direction = name === "left" ? -1 : name === "right" ? 1 : 0
  const reduce = useReducedMotion()
  const z = useTransform(progress, [0,.54,1], direction ? [0,90,250] : [0,255,620])
  const x = useTransform(() => {
    const travel = progress.get() ** 1.65
    return (direction ? direction * travel * 73 : travel * 13) + pointer.get() * (direction ? 1.1 : 2.4) + "%"
  })
  const y = useTransform(progress, [0,1], ["0%", direction ? "8%" : "-5%"])
  return <motion.div className={`studio-car car-${name}`} style={reduce ? undefined : { x, y, z }}>
    <div className="studio-arrive">
      <svg viewBox={shot.view} className="studio-photo">
        <defs><clipPath id={`body-${name}`}><path d={shot.outline} /></clipPath></defs>
        <image href={`/studio/${name}.webp`} x={shot.x} y={shot.y} width={shot.width} height={shot.height} clipPath={`url(#body-${name})`} />
      </svg>
      {name === "center" && <><i className="studio-beam" /><i className="studio-beam" /></>}
    </div>
  </motion.div>
}

export function Studio({camera,intro}: {camera: MotionValue<number>; intro: boolean}) {
  const reduce = useReducedMotion()
  const dissolve = useTransform(camera,[.65,.99],[1,0])
  const rise = useTransform(camera,[0,1],["0%","-90%"])
  const fade = useTransform(camera,[0,.62],[1,0])
  const curtain = useTransform(camera,[.46,.86],[0,.88])
  const pointer = useSpring(0, { stiffness: 48, damping: 17 })
  return <motion.div className="studio" data-active={intro} style={reduce ? undefined : {opacity:dissolve}}
    onPointerMove={event => {
      if (!reduce && event.pointerType === "mouse") pointer.set(event.clientX / window.innerWidth * 2 - 1)
    }} onPointerLeave={() => pointer.set(0)}>
    <div className="studio-sticky">
      <div className="studio-wall" />
      <div className="studio-ground" />
      <motion.div className="studio-type" style={reduce ? undefined : { y: rise, opacity: fade }}>
        <p>Carrosserie <i /> Peinture <i /> Vitrage</p>
        <h1>Veny <em>Cars</em><span className="sr-only"> — Carrosserie à Saint-Genis-Laval</span></h1>
      </motion.div>
      <div className="studio-space" aria-hidden="true">
        <Car name="left" progress={camera} pointer={pointer} />
        <Car name="right" progress={camera} pointer={pointer} />
        <Car name="center" progress={camera} pointer={pointer} />
      </div>
      <motion.div className="studio-curtain" style={reduce ? undefined : { opacity: curtain }} />
      <motion.div className="studio-foot" style={reduce ? undefined : {opacity:fade}}>
        <a href="#contact"><MapPin size={16}/> Saint-Genis-Laval</a>
        <a href="#transformation" className="studio-enter"><span><ArrowDown size={20} /></span>Voir la transformation</a>
        <a href="tel:0777734664">07 77 73 46 64 <ArrowUpRight size={16}/></a>
      </motion.div>
    </div>
  </motion.div>
}

const line = "À Saint-Genis-Laval, nous redressons la tôle, ajustons chaque élément et retrouvons la teinte d’origine.".split(" ")
function Word({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const start = index / line.length * .84
  const color = useTransform(progress, [start, start + .07, start + .16], ["#817d75","#a45836","#171714"])
  const reduce = useReducedMotion()
  return <motion.span style={reduce ? undefined : { color }}>{line[index]}</motion.span>
}

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({target:ref,offset:["start 88%","end 45%"]})
  return <div className="vc-container statement">
    <p className="vc-kicker"><span /> L’atelier</p>
    <p className="statement-words" ref={ref}>{line.map((word,index) =>
      <span key={index}><Word index={index} progress={scrollYProgress} />{" "}</span>)}</p>
  </div>
}
