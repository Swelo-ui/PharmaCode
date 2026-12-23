import type { GpatReferenceTable } from "@/lib/gpat/types";

interface ReferenceTableBlockProps {
    table: GpatReferenceTable;
}

export function ReferenceTableBlock({ table }: ReferenceTableBlockProps) {
    return (
        <div className="pt-3 mt-3 border-t border-[#DDE6FF]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-primary mb-2">
                Quick-Revision: {table.caption}
            </p>

            {/* Mobile (< 640px): stacked rows, zero horizontal scroll / sliders */}
            <div className="sm:hidden divide-y divide-[#E2E8F0]">
                {table.rows.map((row, rIdx) => (
                    <div key={rIdx} className="py-2.5 space-y-1">
                        <p className="text-xs font-bold text-primary leading-snug">
                            {row[0]}
                        </p>
                        <div className="space-y-0.5 pl-0">
                            {row.slice(1).map((cell, cIdx) => (
                                <p key={cIdx} className="text-xs text-[#334155] leading-relaxed">
                                    <span className="font-semibold text-[#64748B]">
                                        {table.headers[cIdx + 1]}:{" "}
                                    </span>
                                    {cell}
                                </p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop (>= 640px): clean flat table without outer box border */}
            <table className="hidden sm:table w-full text-left text-xs border-collapse">
                <thead>
                    <tr className="border-b-2 border-[#DDE6FF] text-primary font-bold">
                        {table.headers.map((header) => (
                            <th key={header} className="py-2 pr-4">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2FF] text-[#334155]">
                    {table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                                <td
                                    key={cIdx}
                                    className={
                                        cIdx === 0
                                            ? "py-2 pr-4 font-semibold text-primary align-top"
                                            : "py-2 pr-4 align-top leading-relaxed"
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
    );
}
