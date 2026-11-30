/* =====================================================================
   The international-students fee band.

   A fee card whose body is a side-by-side comparison rather than a
   single column of rows - the SAARC / Non-SAARC tuition the B.Des sheet
   sets below its annual-increase note. It shares the fee card's chrome
   exactly: the same rounded white card, the same brand header bar and
   label, and the same two tints the fee rows use. Only the body differs
   - two equal columns, each a sub-label band over a figure band, with
   the card's white showing through as the gutter between them.

   The bands are laid out as one flat grid (labels on the first row,
   figures on the second) so a column with a longer label - the SAARC
   country list - sets the height for both, and the two figure bands
   stay level with each other.

   It carries no school colour: the brand bar is --deep and the two
   bands are the sheet theme's --t10 and --t06, so one component serves
   every school, like every other table here.
   ===================================================================== */
import {
  COMPARE_AMOUNT,
  COMPARE_LABEL,
  COMPARE_SUB,
  TABLE_HEAD_LABEL,
} from './tokens';

/** The gutter between and below the bands, where the card's white shows. */
const GUTTER = 'gap-[calc(1.1*var(--u))]';
const CELL = 'px-[calc(4.2*var(--u))]';

export default function InternationalFeeTable({ head, columns = [] }) {
  return (
    <div className="mt-[calc(3.2*var(--u))] overflow-hidden rounded-[1.6mm] border-[length:var(--hair)] border-[var(--line)] bg-white">
      <div className="flex items-center bg-[var(--deep)] px-[calc(4.2*var(--u))] py-[calc(2.3*var(--u))] text-white">
        <div className={TABLE_HEAD_LABEL}>{head}</div>
      </div>

      <div className={`mt-[calc(1.1*var(--u))] grid grid-cols-2 ${GUTTER}`}>
        {columns.map((col, i) => (
          <div key={`l${i}`} className={`${CELL} bg-[var(--t10)] py-[calc(2.6*var(--u))]`}>
            <div className={COMPARE_LABEL}>{col.label}</div>
            {col.sub ? <div className={COMPARE_SUB}>{col.sub}</div> : null}
          </div>
        ))}
        {columns.map((col, i) => (
          <div key={`v${i}`} className={`${CELL} bg-[var(--t06)] py-[calc(3*var(--u))]`}>
            <span className={COMPARE_AMOUNT}>{col.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
