"use client"

import { useRef } from "react"
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"

// Original outlines use a 900-unit grid. Textures retain only the visible bounds plus bleed.
// Keeping them in SVG lets the camera move without resampling a canvas.
const shots = {
  left: {
    view: "146 156 637 380", x: 140, y: 142, width: 650, height: 404,
    outline: `M149 390 L160 370 161 344 164 340 Q168 314 182 298
      C197 277 224 266 278 252 L275 245 Q277 232 305 226 L311 229
      Q379 166 402 166 Q524 152 654 164 Q690 163 729 232
      Q739 237 743 257 Q765 276 769 300 Q782 320 781 353
      L779 417 Q777 467 762 468 L738 467 Q724 466 722 452
      L687 471 Q682 521 658 532 Q646 536 616 530 Q602 526 595 505
      L496 493 222 474 Q204 489 186 485 L175 465 151 459 153 448 Z`,
  },
  right: {
    view: "183 317 551 278", x: 174, y: 314, width: 570, height: 284,
    outline: `M185 478 Q190 395 215 344 Q229 339 285 332
      C360 320 400 321 451 331 L490 339 422 319 423 318 497 338 497 341
      C569 354 597 393 626 424 L690 438 Q713 441 719 477
      Q734 492 732 516 L730 548 Q728 557 723 557 L690 559
      Q680 586 659 586 L634 585 Q620 585 610 564 L541 560
      Q534 593 516 593 L489 592 Q468 592 454 568 L439 564
      L438 552 408 550 Q402 566 388 566 L369 565 Q359 564 352 546
      L255 537 Q249 568 232 568 L216 566 Q204 565 198 542
      L190 541 187 539 189 516 Z`,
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
        {name === "right" && <path d="M658 503 L708 505 707 525 658 523 Z" fill="#cecac4" />}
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
