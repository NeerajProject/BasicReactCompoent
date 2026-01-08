import React, { useState, useMemo } from "react";
import { Plus, Trash2 } from "lucide-react";

/* ----------------------------------------
   ORDER LINE WIDGET
---------------------------------------- */
const OrderLineWidget = ({ fieldDefs, lines, onChange }) => {

  const addLine = () => {
    const newLine = fieldDefs.reduce((acc, f) => {
      acc[f.name] = f.default ?? "";
      return acc;
    }, { id: crypto.randomUUID() });

    onChange([...lines, newLine]);
  };

  const updateLine = (row, field, value) => {
    const updated = [...lines];
    updated[row][field] = value;
    onChange(updated);
  };

  const removeLine = (index) => {
    onChange(lines.filter((_, i) => i !== index));
  };

  /* 🔥 COMPUTE FIELD VALUE */
  const computeField = (field, line) => {
    if (field.type !== "computed") return line[field.name];
    return field.formula(line);
  };

  /* 🔥 TOTALS ALSO DYNAMIC (SUM OF COMPUTED FIELD) */
  const totals = useMemo(() => {
    const subtotalField = fieldDefs.find(
      (f) => f.type === "computed" && f.aggregate === "sum"
    );

    const subtotal = subtotalField
      ? lines.reduce(
          (sum, l) => sum + (subtotalField.formula(l) || 0),
          0
        )
      : 0;

    return {
      subtotal,
      tax: subtotal * 0.15,
      total: subtotal * 1.15,
    };
  }, [lines, fieldDefs]);

  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

      {/* TABLE */}
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b">
          <tr>
            <th className="px-3 py-2 w-10">#</th>

            {fieldDefs.map((f) => (
              <th key={f.name} className="px-3 py-2">
                {f.label}
              </th>
            ))}

            <th className="px-3 py-2 w-10"></th>
          </tr>
        </thead>

        <tbody>
          {lines.map((line, rowIdx) => (
            <tr key={line.id} className="border-b hover:bg-slate-50">
              <td className="px-3 py-2 text-slate-400">{rowIdx + 1}</td>

              {fieldDefs.map((f) => (
                <td key={f.name} className="px-2 py-1">
                  {f.type === "computed" ? (
                    <span className="font-bold text-right block">
                      {computeField(f, line).toFixed(2)}
                    </span>
                  ) : (
                    <input
                      type={f.type}
                      value={line[f.name]}
                      onChange={(e) =>
                        updateLine(
                          rowIdx,
                          f.name,
                          f.type === "number"
                            ? Number(e.target.value)
                            : e.target.value
                        )
                      }
                      className={`w-full px-2 py-1.5 border rounded
                        ${f.align === "right" ? "text-right" : ""}
                      `}
                    />
                  )}
                </td>
              ))}

              <td className="px-3 py-2">
                <button onClick={() => removeLine(rowIdx)}>
                  <Trash2 size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
     
    </div>
  );
};

/* ----------------------------------------
   MAIN APP
---------------------------------------- */
export default function App() {

  /* 🔥 FULLY DYNAMIC FIELD DEFINITIONS */
  const [fieldDefs] = useState([
    { name: "product", label: "Product", type: "text" },
    { name: "qty", label: "Qty", type: "number", default: 1, align: "right" },
    { name: "price", label: "Rate", type: "number", default: 0, align: "right" },

    /* 🔥 DYNAMIC COMPUTED FIELD */
    {
      name: "subtotal",
      label: "Subtotal",
      type: "computed",
      align: "right",
      aggregate: "sum",
      formula: (line) =>
        (line.qty || 0) + (line.price || 0),
    },
  ]);

  const [orderLines, setOrderLines] = useState([
    { id: "1", product: "MacBook Pro", qty: 1, price: 1999 },
    { id: "2", product: "Magic Mouse", qty: 2, price: 99 },
  ]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-2xl font-black">Sales Order</h1>

        <OrderLineWidget
          fieldDefs={fieldDefs}
          lines={orderLines}
          onChange={setOrderLines}
        />
      </div>
    </div>
  );
}

