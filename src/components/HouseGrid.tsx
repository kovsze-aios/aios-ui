import { useEffect, useMemo, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import {
  AllCommunityModule,
  ModuleRegistry,
  ColDef,
  ValueFormatterParams,
  ValueGetterParams,
} from 'ag-grid-community';
import { House } from '../types/House';
import { getHouses } from '../services/houseService';

ModuleRegistry.registerModules([AllCommunityModule]);

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function HouseGrid() {
  const [rowData, setRowData] = useState<House[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getHouses()
      .then(setRowData)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load houses'))
      .finally(() => setLoading(false));
  }, []);

  const columnDefs = useMemo<ColDef<House>[]>(
    () => [
      { field: 'houseName', headerName: 'Name', flex: 2 },
      {
        field: 'housePrice',
        headerName: 'Price',
        flex: 1,
        valueFormatter: (p: ValueFormatterParams<House, number>) =>
          p.value != null ? usd.format(p.value) : '',
      },
      {
        field: 'downPaymentPercent',
        headerName: 'Down Payment %',
        flex: 1,
        valueFormatter: (p: ValueFormatterParams<House, number>) =>
          p.value != null ? `${(p.value * 100).toFixed(0)}%` : '',
      },
      {
        headerName: 'Down Payment',
        flex: 1,
        valueGetter: (p: ValueGetterParams<House>) =>
          p.data ? p.data.housePrice * p.data.downPaymentPercent : null,
        valueFormatter: (p: ValueFormatterParams<House, number>) =>
          p.value != null ? usd.format(p.value) : '',
      },
    ],
    []
  );

  const defaultColDef = useMemo<ColDef>(() => ({ sortable: true, filter: true }), []);

  if (error) {
    return <div className="grid-message error">Error: {error}</div>;
  }

  return (
    <div className="house-grid">
      <h1>Available Houses</h1>
      {loading ? (
        <div className="grid-message">Loading houses…</div>
      ) : (
        <div style={{ height: 480, width: '100%' }}>
          <AgGridReact<House>
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
          />
        </div>
      )}
    </div>
  );
}
