"use client"

import { useRef } from "react"
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"

// Original outlines use a 900-unit grid. Textures retain only the visible bounds plus bleed.
// Keeping them in SVG lets the camera move without resampling a canvas.
const shots = {
  left: {
    view: "15 185 870 390", x: 10, y: 175, width: 880, height: 405,
    outline: `M17 511 L23 502 18 452 20 443 26 435 31 408 35 405
      Q44 359 77 346 Q125 319 194 313 L203 305 181 298
      Q181 276 210 276 Q221 276 222 286
      Q283 234 317 218 L344 207 Q354 200 383 198
      Q385 189 398 189 Q493 185 556 192 L572 201 600 201
      Q615 190 673 196 Q741 201 765 220 L789 232 789 239
      L844 307 Q875 327 876 363 L878 407 883 419 881 476
      L869 485 Q863 548 830 547 L782 547 Q758 547 751 513
      L705 512 565 524 Q541 573 500 573 L468 572
      Q420 571 400 536 L191 532 Q169 562 140 562 L87 561
      Q49 558 32 523 L20 518 Z`,
  },
  right: {
    view: "31 38 837 636", x: 23, y: 30, width: 850, height: 650,
    outline: `M33 408 L36 332 Q36 222 65 136 Q67 131 74 131
      Q81 105 91 91 C133 81 266 54 327 45 L394 40
      Q490 40 579 54 Q615 56 650 114 Q683 139 705 191
      L758 287 766 287 Q763 264 773 264 Q793 261 796 275
      Q802 294 795 327 L807 346 Q825 349 840 373 Q859 383 854 432
      L851 437 Q873 484 861 584 Q859 593 834 600
      Q826 639 798 640 L765 640 Q747 640 735 616 L631 626
      L447 624 Q437 670 409 671 L393 671 Q370 670 356 625
      L340 621 340 589 151 510 Q150 555 125 555 Q86 555 86 485
      L45 470 Q33 456 33 408 Z`,
  },
  center: {
    view: "142 15 627 466", x: 135, y: 8, width: 640, height: 480,
    outline: `M144 163 Q144 143 175 142 Q200 140 200 155 L201 166 218 163
      C235 125 262 46 289 30 C321 14 557 12 607 29
      C637 41 675 126 694 163 L711 166 Q710 141 726 142
      Q767 140 767 164 Q766 186 743 186 L726 186 704 194
      Q705 210 714 224 C751 251 749 248 744 319 L742 357
      Q748 390 742 459 Q741 477 733 477 L676 477
      Q666 477 665 440 L624 439 622 430 586 435 348 435
      L258 430 252 437 251 474 Q250 479 235 478 L189 478
      Q179 478 179 466 L178 393 180 323 Q171 261 180 248
      L199 229 206 217 201 219 197 215 200 209 205 210 211 194
      L181 186 Q143 188 144 163 Z`,
  },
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
        {name === "center" && (
          <g transform="translate(379 311)">
            <rect width="176" height="38" rx="3" fill="#efece5" />
            <text x="89" y="26" textAnchor="middle" fill="#181818" fontSize="19" fontWeight="600" letterSpacing="3">VENY CARS</text>
          </g>
        )}
        {name === "left" && <rect x="108" y="431" width="125" height="33" rx="3" fill="#c1c1c0" />}
        {name === "right" && <path d="M637 548 L756 541 756 569 637 578 Z" fill="#bcbdbf" />}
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
