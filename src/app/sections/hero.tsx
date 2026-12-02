import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { gsap, SplitText, useGSAP, cinematic, motionOk } from '@/lib/gsap'
import { Link, useNavigation } from '@/lib/navigation'
import { photos } from '@/lib/content'
import { NoteCards, NoteMarks, bindNotes, hideNotes, layoutNotes, noteAt, revealNotes, type Note } from '@/sections/hero-notes'
import { StarTrails, FocusPoint, Viewfinder, exposure, type CoverContext } from '@/sections/hero-exposure'

function setHeaderTone(clear: boolean) {
  if (clear) document.documentElement.dataset.headerTone = 'clear'
  else delete document.documentElement.dataset.headerTone
}

// The intro plays once per page load.
let introPlayed = false

// Pins and boxes are fractions of the 1164 × 1106 portrait, so each note stays on its body part at any crop.
// Order is priority: when a column runs out of room, the last notes are dropped first.
const notes: Note[] = [
  { id: 'head', part: 'Head', title: 'I start with the whole system', text: 'Every screen answers to a user need and a business goal.', side: 'right', pin: [0.53, 0.2], box: [0.408, 0.156, 0.576, 0.4] },
  { id: 'eyes', part: 'Eyes', title: 'I look before I draw', text: 'Audits, stakeholder goals and competitor analysis come before the first sketch.', side: 'left', pin: [0.5, 0.27], box: [0.46, 0.256, 0.546, 0.288] },
  { id: 'heart', part: 'Heart', title: 'I care how it feels to use', text: 'Small details decide whether a product feels calm or confusing.', side: 'right', pin: [0.62, 0.575], box: [0.56, 0.5, 0.72, 0.688] },
  { id: 'zip', part: 'Zip', title: 'I cut what doesn’t earn its place', text: 'Every feature, option and label has to justify itself.', side: 'right', pin: [0.455, 0.65], box: [0.44, 0.475, 0.47, 0.988] },
  { id: 'arm', part: 'Arm', title: 'I prototype what I design, in code', text: 'I vibe-code working prototypes with Claude, so people click through ideas, not just mockups.', side: 'left', pin: [0.36, 0.688], box: [0.31, 0.5, 0.43, 0.963] },
]

// Rides on a copy of the photo's crop, so pins share the photo's parallax and scroll scale.
function NotePins() {
  return (
    <div aria-hidden="true" className="note-pins hero-image pointer-events-none absolute inset-0 hidden lg:block">
      <div className="cover-photo absolute inset-0">
        <div className="absolute inset-[-2%] size-[104%] [container-type:size]">
          <div className="note-fit absolute">
            <NoteMarks notes={notes} />
          </div>
        </div>
      </div>
    </div>
  )
}

// The name sits between the photograph and a registered cutout of Rahul, so his head passes in front of it.
// The photograph is a black-and-white grade of Rahul's night street portrait; the cutout keeps the original's outline,
// which still matches him exactly, and the sky mask was redrawn for this version's background.
function HeroStage() {
  const layer = 'cover-layer absolute inset-[-2%] size-[104%] max-w-none object-cover'
  return (
    <>
      <div className="hero-media absolute inset-0">
        <div className="hero-frame absolute inset-0 overflow-hidden bg-[#0b110d]">
          <div className="hero-image absolute inset-0">
            <div className="cover-photo absolute inset-0">
              <img className={layer} data-cover="scene" src={photos.benchScene} alt="Black-and-white photo of Rahul smiling on a street at night" width={1164} height={1106} fetchPriority="high" decoding="async" />
            </div>
          </div>
          <StarTrails />
          <div className="cover-type absolute inset-x-0 px-5 text-[#f4f4f1] md:px-10">
            <h1 id="home-title" className="whitespace-nowrap text-[16vw] font-[820] uppercase leading-[0.8] tracking-[-0.02em] [font-stretch:125%] md:text-center md:text-[calc((100vw-6rem)/10.45)]">
              <span className="sr-only normal-case">Rahul Bajpai</span>
              <span aria-hidden="true" className="hero-first block md:inline-block"><span className="hero-name-part block md:inline-block">Rahul</span></span>{' '}
              <span aria-hidden="true" className="hero-last block md:inline-block"><span className="hero-name-part block md:inline-block">Bajpai</span></span>
            </h1>
          </div>
          <div className="hero-image pointer-events-none absolute inset-0">
            <div className="cover-photo absolute inset-0">
              <img className={layer} data-cover="subject" src={photos.subject} alt="" aria-hidden="true" width={1164} height={1106} decoding="async" />
            </div>
          </div>
          <div className="hero-scrim pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(10_16_11/0.4)_0%,rgb(10_16_11/0)_16%,rgb(10_16_11/0)_52%,rgb(10_16_11/0.85)_100%)]" />
          <NotePins />
          <FocusPoint />
        </div>
      </div>
      <div className="cover-copy relative z-10 flex h-full flex-col justify-end px-5 pt-[calc(var(--header-height)+1.25rem)] text-[#f4f4f1] md:px-10 md:pb-10">
        <div className="hero-lead md:w-[26rem]">
          <div className="hero-fade">
            <p className="mb-4 text-[15px] font-semibold md:text-base">
              Product Designer · UI/UX · 5+ years
            </p>
            <p className="text-lg leading-snug md:text-[1.35rem]">I design complex products and stay with them until they ship. Most recently I led the end-to-end redesign of DesignO, Design’N’Buy’s 14-year-old web-to-print editor. I also vibe-code working prototypes with Claude, so ideas get tested as working software, not just as mockups.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="#selected-work" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#f4f4f1] px-6 text-[15px] font-semibold text-[#111315] transition-transform active:scale-[0.97]">
                See the work <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2} />
              </Link>
              <Link to="#resume" className="inline-flex h-12 items-center gap-2 rounded-full border border-[#f4f4f1]/60 px-6 text-[15px] font-semibold backdrop-blur-sm transition-colors hover:bg-[#f4f4f1]/12 active:scale-[0.97]">
                Resume <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <NoteCards notes={notes} />
      <Viewfinder />
    </>
  )
}

function HeroStatement() {
  return (
    <div id="my-story" className="hero-statement px-5 py-[clamp(3.5rem,8vh,5rem)] md:py-[clamp(5rem,14vh,9rem)] md:px-10">
      <div className="statement-then">
        <h2 className="statement-line display max-w-[11ch] text-[clamp(2.6rem,8vw,4.75rem)] tracking-[-0.03em] lg:text-[clamp(2.25rem,3.55vw,4.5rem)]">
          Fourteen years of features in.
        </h2>
      </div>
      <span aria-hidden="true" className="statement-spacer hidden" />
      <div className="statement-now mt-6 lg:mt-0">
        <p className="statement-line display max-w-[11ch] text-[clamp(2.6rem,8vw,4.75rem)] tracking-[-0.03em] text-primary lg:text-[clamp(2.25rem,3.55vw,4.5rem)]">
          One editor out.
        </p>
        <div className="statement-detail mt-8 max-w-[23rem]">
          <p className="text-[17px] leading-relaxed text-muted-foreground">
            DesignO had grown a different workflow for every product it sold. I rebuilt it around the four things every shopper does: choose, design, check and buy.
          </p>
          <Link to="#work/designo" className="mt-5 inline-flex items-center gap-1.5 text-[17px] font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-2">
            See how DesignO was rebuilt <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { registerAnchor } = useNavigation()

  useGSAP(() => {
    const sequence = root.current
    if (!sequence) return
    const q = gsap.utils.selector(sequence)
    const mm = gsap.matchMedia()

    mm.add({ cinematic, motion: motionOk, pointer: '(hover: hover) and (pointer: fine)', any: 'all' }, (context) => {
      const { cinematic: isCinematic, motion, pointer } = context.conditions as Record<string, boolean>
      const cleanups: (() => void)[] = []
      // index.html paints the cover's night colour until the cover itself is up.
      delete document.documentElement.dataset.boot

      // The name rises when the intro calls for it, so it waits (paused) until then.
      let nameCalled = false
      let nameRise: gsap.core.Tween | undefined
      if (motion) {
        SplitText.create(q('.hero-name-part'), {
          type: 'words,chars',
          aria: 'none',
          mask: 'chars',
          charsClass: 'split-char',
          autoSplit: true,
          onSplit: (self) => (nameRise = gsap.from(self.chars, { yPercent: 140, duration: 1.25, ease: 'expo.out', stagger: 0.035, paused: !nameCalled })),
        })
      }
      if (motion) gsap.set(q('.hero-fade'), { y: 26, opacity: 0 })

      if (motion && pointer) {
        const stage = q('.hero-stage')[0] as HTMLElement
        const photoLayers = q('.cover-photo, .note-overlay')
        const typeLayers = q('.cover-type')
        const typeX = gsap.quickTo(typeLayers, 'x', { duration: 1.2, ease: 'power3.out' })
        const typeY = gsap.quickTo(typeLayers, 'y', { duration: 1.2, ease: 'power3.out' })
        const photoX = gsap.quickTo(photoLayers, 'x', { duration: 1.4, ease: 'power3.out' })
        const photoY = gsap.quickTo(photoLayers, 'y', { duration: 1.4, ease: 'power3.out' })
        const move = (event: PointerEvent) => {
          const box = stage.getBoundingClientRect()
          const nx = ((event.clientX - box.left) / box.width) * 2 - 1
          const ny = ((event.clientY - box.top) / box.height) * 2 - 1
          typeX(nx * -20)
          typeY(ny * -10)
          // Lite (no GPU rendering): moving the photo repaints the whole cover, so it holds still and the name alone drifts.
          const still = Boolean(stage.dataset.lite)
          photoX(still ? 0 : nx * 9)
          photoY(still ? 0 : ny * 5)
        }
        const leave = () => { typeX(0); typeY(0); photoX(0); photoY(0) }
        stage.addEventListener('pointermove', move)
        stage.addEventListener('pointerleave', leave)
        cleanups.push(() => {
          stage.removeEventListener('pointermove', move)
          stage.removeEventListener('pointerleave', leave)
        })
      }

      // Notes are laid out at the photo's resting scale (1.1 at the top of the cinematic sequence).
      const layout = () => layoutNotes(sequence, notes, q('.hero-stage')[0] as HTMLElement, [q('#home-title')[0], q('.hero-lead')[0]], isCinematic ? 1.1 : 1)
      const observer = new ResizeObserver(layout)
      observer.observe(q('.note-overlay')[0])
      void document.fonts.ready.then(layout)
      const noteState = bindNotes(sequence, notes)
      cleanups.push(() => observer.disconnect(), noteState.dispose)

      // Pointing at a body part opens its note and shows its bounds, like hovering a layer on a canvas.
      if (pointer) {
        const stage = q('.hero-stage')[0] as HTMLElement
        const overlay = q('.note-overlay')[0] as HTMLElement
        const partUnder = (event: MouseEvent) => {
          if (!overlay.offsetWidth || overlay.style.visibility === 'hidden') return null
          if ((event.target as Element).closest('a, button, [data-note-card]')) return undefined
          return noteAt(sequence, notes, event.clientX, event.clientY)
        }
        const track = (event: PointerEvent) => {
          const part = partUnder(event)
          if (part === undefined) return
          stage.style.cursor = part ? 'pointer' : ''
          noteState.hover(part)
        }
        const leave = () => {
          stage.style.cursor = ''
          noteState.hover(null)
        }
        const choose = (event: MouseEvent) => {
          const part = partUnder(event)
          if (part) noteState.toggle(part)
          else if (part === null) noteState.clear()
        }
        stage.addEventListener('pointermove', track)
        stage.addEventListener('pointerleave', leave)
        stage.addEventListener('click', choose)
        cleanups.push(() => {
          stage.removeEventListener('pointermove', track)
          stage.removeEventListener('pointerleave', leave)
          stage.removeEventListener('click', choose)
          stage.style.cursor = ''
        })
      }

      const reveal = context.add('revealNotes', () => {
        layout()
        revealNotes(sequence, notes)
      })
      const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
      const cover: CoverContext = {
        q: (selector) => q(selector) as HTMLElement[],
        stage: q('.hero-stage')[0] as HTMLElement,
        subject: q('[data-cover="subject"]')[0] as HTMLImageElement,
        rest: isCinematic ? 1.1 : 1,
        motion,
        // Once the photograph is in place: the name, the copy, then the notes.
        story: () =>
          gsap
            .timeline()
            .call(() => {
              nameCalled = true
              nameRise?.play()
            })
            .to(q('.hero-fade'), { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform,opacity' }, 0.9)
            .call(() => reveal(), undefined, 1.4),
        played: () => {
          introPlayed = true
        },
        skippable: (timeline) => {
          const hurry = () => timeline.timeScale(4).play()
          const stop = () => inputs.forEach((type) => window.removeEventListener(type, hurry))
          inputs.forEach((type) => window.addEventListener(type, hurry, { passive: true }))
          void timeline.then(stop)
          cleanups.push(stop)
        },
        onCleanup: (cleanup) => cleanups.push(cleanup),
      }
      exposure.setup(cover)
      if (motion) {
        hideNotes(sequence, notes)
        if (!introPlayed) exposure.intro(cover)
        else {
          exposure.still()
          cover.story()
        }
      } else exposure.still()

      if (!isCinematic) {
        const tone = gsap.timeline({
          scrollTrigger: {
            trigger: q('.hero-stage')[0],
            start: 'top bottom',
            end: 'bottom top+=72',
            onToggle: (self) => setHeaderTone(self.isActive),
          },
        })
        if (motion) {
          SplitText.create(q('.statement-line'), {
            type: 'words',
            aria: 'none',
            mask: 'words',
            wordsClass: 'split-word',
            autoSplit: true,
            onSplit: (self) => gsap.from(self.words, {
              yPercent: 140,
              duration: 1,
              ease: 'expo.out',
              stagger: 0.04,
              scrollTrigger: { trigger: q('.hero-statement')[0], start: 'top 78%', toggleActions: 'play none none reverse' },
            }),
          })
        }
        return () => {
          cleanups.forEach((cleanup) => cleanup())
          tone.kill()
          setHeaderTone(false)
        }
      }

      sequence.dataset.cinematic = 'true'
      const words = SplitText.create(q('.statement-line'), { type: 'words', aria: 'none', mask: 'words', wordsClass: 'split-word' })
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: q('.hero-pin')[0],
          start: 'top top',
          end: '+=160%',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      })
      timeline
        .to(q('.hero-frame'), { clipPath: 'inset(9% 32% 9% 32% round 28px)', duration: 1 }, 0)
        .fromTo(q('.hero-image'), { scale: 1.1 }, { scale: 1, duration: 1 }, 0)
        .to(q('.hero-first'), { xPercent: -55, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0)
        .to(q('.hero-last'), { xPercent: 55, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0)
        .to(q('.hero-lead'), { y: -30, opacity: 0, duration: 0.3, ease: 'power1.in' }, 0)
        .to(q('.note-overlay'), { autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, 0)
        .to(q('.hero-scrim, .note-pins'), { autoAlpha: 0, duration: 0.6 }, 0.15)
        .from(words.words, { yPercent: 140, duration: 0.3, stagger: 0.03, ease: 'power3.out' }, 0.62)
        .from(q('.statement-detail'), { y: 28, opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.92)
        .to({}, { duration: 0.3 })

      const lead = q('.hero-lead')[0] as HTMLElement
      const detail = q('.statement-detail')[0] as HTMLElement
      const syncInteractivity = () => {
        const time = timeline.time()
        lead.style.pointerEvents = time > 0.2 ? 'none' : ''
        detail.style.pointerEvents = time > 1.1 ? 'auto' : 'none'
      }
      timeline.eventCallback('onUpdate', syncInteractivity)
      syncInteractivity()

      const tone = gsap.timeline({
        scrollTrigger: {
          trigger: q('.hero-pin')[0],
          start: 'top bottom',
          end: () => `top top-=${Math.round(window.innerHeight * 0.42)}`,
          onToggle: (self) => setHeaderTone(self.isActive),
        },
      })

      const storyPosition = () => {
        const trigger = timeline.scrollTrigger
        return trigger ? trigger.start + (trigger.end - trigger.start) * 0.94 : null
      }
      const release = registerAnchor('my-story', storyPosition)
      const statement = q('.hero-statement')[0]
      const revealOnFocus = () => {
        const y = storyPosition()
        if (y != null && window.scrollY < y - 2) window.scrollTo({ top: y, behavior: 'instant' })
      }
      statement.addEventListener('focusin', revealOnFocus)
      const returnOnFocus = () => {
        const trigger = timeline.scrollTrigger
        if (trigger && window.scrollY > trigger.start + 2) window.scrollTo({ top: trigger.start, behavior: 'instant' })
      }
      lead.addEventListener('focusin', returnOnFocus)

      return () => {
        cleanups.forEach((cleanup) => cleanup())
        statement.removeEventListener('focusin', revealOnFocus)
        lead.removeEventListener('focusin', returnOnFocus)
        lead.style.pointerEvents = ''
        detail.style.pointerEvents = ''
        release()
        tone.kill()
        setHeaderTone(false)
        words.revert()
        delete sequence.dataset.cinematic
      }
    })
  }, { scope: root })

  return (
    <section ref={root} className="hero-sequence relative" aria-labelledby="home-title">
      <div className="hero-pin relative bg-background">
        <div className="hero-stage relative h-[100svh] min-h-[560px] overflow-hidden">
          <HeroStage />
        </div>
        <HeroStatement />
      </div>
    </section>
  )
}
