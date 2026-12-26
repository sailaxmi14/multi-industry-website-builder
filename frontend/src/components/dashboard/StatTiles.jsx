import { LuTrendingDown, LuTrendingUp } from "react-icons/lu";
import { Link } from "react-router-dom";

import { formatNumber } from "../../utils/format";

// How a figure moved against the period before it
function Change({ value, previous, period }) {
  if (previous === 0) {
    return <span>{value ? `None in the ${period} before` : "None yet"}</span>;
  }

  const percent = Math.round(((value - previous) / previous) * 100);

  if (percent === 0) return <span>Same as the {period} before</span>;

  const isUp = percent > 0;

  return (
    <span>
      <b className={isUp ? "is-up" : "is-down"}>
        {isUp
          ? <LuTrendingUp aria-hidden="true" />
          : <LuTrendingDown aria-hidden="true" />}
        {isUp ? "+" : "−"}{formatNumber(Math.abs(percent))}%
      </b>{" "}
      on the {period} before
    </span>
  );
}

// tiles: { label, value, Icon, note, to } or { …, previous, period }
function StatTiles({ tiles }) {
  return (
    <dl className="stat-tiles">
      {tiles.map(({ label, value, Icon, note, to, previous, period }) => (
        <div key={label}>
          <dt>
            <Icon aria-hidden="true" />
            {to ? <Link to={to}>{label}</Link> : label}
          </dt>
          <dd>
            <strong>
              {typeof value === "number" ? formatNumber(value) : value}
            </strong>
            {previous !== undefined
              ? <Change value={value} previous={previous} period={period} />
              : note && <span>{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default StatTiles;
