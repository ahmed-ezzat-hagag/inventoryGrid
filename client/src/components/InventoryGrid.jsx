import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useMemo, useCallback } from "react";

export default function InventoryGrid({ search }) {
  const columnDefs = useMemo(() => [
    { field: "name", flex: 1 },
    { field: "generic", flex: 1 },
    { field: "dosage" },
    { field: "company", flex: 1 },
    {
      field: "inventory",
      cellClass: (p) => (p.value < 50 ? "text-red-500" : "")
    },
    { field: "demand" },
    { field: "sold" },
    {
      field: "actions",
      cellRenderer: () => (
        <button className="bg-blue-500 text-white px-2 py-1 rounded">View</button>
      ),
    },
  ], []);

  const datasource = useMemo(() => ({
    getRows: async (params) => {
      const sortModel = params.request.sortModel[0];

      const res = await fetch(
        `http://localhost:5000/inventory?startRow=${params.request.startRow}&endRow=${params.request.endRow}` +
        `&sortField=${sortModel?.colId || ""}` +
        `&sortOrder=${sortModel?.sort || ""}` +
        `&search=${search}`
      );

      const data = await res.json();

      params.success({ rowData: data.rows, rowCount: data.total });
    },
  }), [search]);

  const onGridReady = useCallback((params) => {
    params.api.setGridOption("serverSideDatasource", datasource);
  }, [datasource]);

  return (
    <div className="ag-theme-alpine" style={{ height: 500 }}>
      <AgGridReact
        columnDefs={columnDefs}
        rowModelType="serverSide"
        pagination={true}
        paginationPageSize={20}
        onRowClicked={(row) => alert(row.data.name)}
        onGridReady={onGridReady}
      />
    </div>
  );
}