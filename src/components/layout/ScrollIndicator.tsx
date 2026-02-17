export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 bounce-scroll">
      <div className="w-5 h-8 rounded-full border-2 border-violet-light/30 flex justify-center pt-1.5">
        <div className="w-1 h-2 rounded-full bg-violet-light/60" />
      </div>
      <span className="text-[10px] text-text-muted tracking-[0.2em] uppercase font-medium">Scroll</span>
    </div>
  )
}
