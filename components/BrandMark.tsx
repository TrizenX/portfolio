/**
 * Portfolio icon mark — the TrizenX rails, undifferentiated.
 *
 * The parent mark at trizenx.com is four equal rails, one per project, each in
 * that project's colour. Every sibling site varies them to say something about
 * itself: adforge changes the widths, Liftoff the heights, viparse whether a
 * rail is whole. This one changes nothing.
 *
 * That is the point rather than an omission. The other sites are each one rail
 * on the parent; this site is the person who is all four, so it takes the
 * grammar intact and drops the colour instead — ink on whatever the page is,
 * light or dark. The mark says "all of them", which is what a portfolio is.
 *
 * Grammar shared with the family: rails 4 wide, rx 2, at x = 3 / 10 / 17 / 24
 * inside a 32 box, spanning y = 4..28. Must match app/icon.svg.
 */
export default function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className ?? "size-[17px] shrink-0"}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={3 + i * 7} y={4} width={4} height={24} rx={2} />
        ))}
      </g>
    </svg>
  );
}
