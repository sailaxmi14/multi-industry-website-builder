import { LuCheck, LuMinus } from "react-icons/lu";

import { capabilities, plans } from "../../data/plans";
import { formatPrice } from "../../utils/format";

// The roles repeat what the elements mean, because on phones the rows are
// laid out as grids and browsers then stop treating them as a table.
function ComparisonTable() {
  return (
    <table className="plan-compare" role="table">
      <caption className="visually-hidden">What each template includes</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">Website section</th>
          {plans.map((plan) => (
            <th key={plan.name} role="columnheader" scope="col">
              {plan.name} <small>{formatPrice(plan.price)}</small>
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {capabilities.map(([name, from]) => (
          <tr key={name} role="row">
            <th role="rowheader" scope="row">{name}</th>
            {plans.map((plan, index) => {
              const included = index + 1 >= from;

              return (
                <td
                  key={plan.name}
                  role="cell"
                  className={included ? "is-included" : ""}
                >
                  {included
                    ? <LuCheck aria-hidden="true" />
                    : <LuMinus aria-hidden="true" />}
                  <span className="visually-hidden">
                    {included ? "Yes" : "No"}
                  </span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ComparisonTable;
