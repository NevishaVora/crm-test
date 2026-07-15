import { ReactNode } from "react";

interface Column<T> {
  key: keyof T | string;
  title: string;
  render?: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyText?: string;
}

export default function DataTable<T>({
  columns,
  data,
  emptyText = "No Data Found",
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-2xl lg:rounded-3xl border border-slate-200 bg-white shadow-sm">

      {/* Responsive Table */}
      <div className="w-full overflow-x-auto">

        <table className="min-w-[900px] lg:min-w-full">

          <thead className="bg-slate-50">

            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`whitespace-nowrap px-3 py-3 text-left text-xs sm:px-4 sm:py-4 sm:text-sm font-semibold text-slate-600 lg:px-6 ${column.className ?? ""}`}
                >
                  {column.title}
                </th>
              ))}
            </tr>

          </thead>

          <tbody>

            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-12 sm:py-16 text-center text-sm text-slate-500"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr
                  key={index}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >
                  {columns.map((column) => (
                    <td
                      key={String(column.key)}
                      className="whitespace-nowrap px-3 py-3 text-xs sm:px-4 sm:py-4 sm:text-sm text-slate-700 lg:px-6 lg:py-5"
                    >
                      {column.render
                        ? column.render(row)
                        : String(row[column.key as keyof T] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}