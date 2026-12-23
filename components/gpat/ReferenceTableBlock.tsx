import type { GpatReferenceTable } from "@/lib/gpat/types";

interface ReferenceTableBlockProps {
    table: GpatReferenceTable;
}

export function ReferenceTableBlock({ table }: ReferenceTableBlockProps) {
    return (
        <div className="mt-3 rounded-xl border border-[#C7D2FE] bg-white overflow-hidden">
            <div className="px-3.5 py-2 bg-[#EEF2FF] border-b border-[#C7D2FE]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-primary">
                    Quick-Revision Table: {table.caption}
                </p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-[#F8FAFF] text-primary font-bold border-b border-[#DDE6FF]">
                        <tr>
                            {table.headers.map((header) => (
                                <th key={header} className="px-3 py-2 whitespace-nowrap">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF2FF] text-[#334155]">
                        {table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#FAFBFD]" : "bg-white"}>
                                {row.map((cell, cIdx) => (
                                    <td
                                        key={cIdx}
                                        className={
                                            cIdx === 0
                                                ? "px-3 py-2 font-semibold text-primary whitespace-nowrap"
                                                : "px-3 py-2"
                                        }
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
