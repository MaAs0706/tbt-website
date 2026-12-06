export default function ChapterTransition({ from, to }) {
  return (
    <div
      className={`chapter-transition chapter-transition--${from}-to-${to}`}
      aria-hidden="true"
    >
      <span />
    </div>
  );
}
