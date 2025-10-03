import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";

import type { DataProps, PaginationProps } from "../hooks/useFetch";
import CheckBox from "./CheckBox";
import { useState } from "react";

type TableProps = {
  data: DataProps[];
  isLoading: boolean;
  error: unknown;
  pagination: PaginationProps;
};
const globalCheckBox: number[] = [];
const Table = ({ data, isLoading, error, pagination }: TableProps) => {
  const [indeces, setIndices] = useState<number[]>([]);

  const handleCheckBox = (value: number) => {
    const index = globalCheckBox.indexOf(value);
    if (index === -1) {
      globalCheckBox.push(value);
    } else {
      globalCheckBox.splice(index, 1);
    }
    setIndices([...globalCheckBox]);
  };

  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  if (data.length > 0) {
    return (
      <DataTable value={data} scrollable style={{ fontSize: "14px" }}>
        <Column
          header="Check"
          body={(_, options) => {
            const id = data[options.rowIndex];
            return (
              <CheckBox
                handleCheckBox={handleCheckBox}
                pagination={pagination}
                value={id}
                globalCheck={indeces}
              />
            );
          }}
        />

        <Column field="title" header="TITLE"></Column>
        <Column field="place_of_origin" header="PLACE OF ORIGIN"></Column>
        <Column field="artist_display" header="ARTIST DISPLAY"></Column>
        <Column
          field="inscriptions"
          header="INSCRIPTIONS"
          style={{ maxWidth: "400px" }}
        ></Column>
        <Column field="date_start" header="DATE START"></Column>
        <Column field="date_end" header="DATE END"></Column>
      </DataTable>
    );
  }
  if (error) {
    return <h1>There's an Error</h1>;
  }
};

export default Table;
