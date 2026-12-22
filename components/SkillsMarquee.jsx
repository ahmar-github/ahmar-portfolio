export default function SkillsMarquee({ items, reverse = false, duration = 38 }) {
  const list = [...items, ...items];
  return (
    <div className="marquee-mask relative overflow-hidden py-3">
      <div
        className={"marquee-track " + (reverse ? "marquee-reverse" : "")}
        style={{ animationDuration: duration + "s" }}
      >
        {list.map((item, i) => (
          <span
            key={i}
            className="flex-shrink-0 rounded-full border border-sky-400/15 bg-navy-900/80 px-5 py-2 text-sm text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
