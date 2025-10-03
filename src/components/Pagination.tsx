import { Paginator } from "primereact/paginator";
import type { PaginationProps } from "../hooks/useFetch";
import type { SetStateAction } from "react";


interface PageCompProps extends PaginationProps {
  setCurrentProps: React.Dispatch<SetStateAction<number>>;
}

const Pagination = (pagination: PageCompProps) => {
  //props from container
  const { current_page, limit, total, setCurrentProps } = pagination;


  ///manageing pages from 0-11 , 12-23;
  let first = (current_page - 1) * limit;

  //chnaging state for a new Fetch call
  function onPageChangeHandler(event: any) {
    setCurrentProps(event.page + 1);
  }

  return (
    <Paginator
      first={first}
      rows={limit}
      totalRecords={total}
      onPageChange={onPageChangeHandler}
    />
  );
};

export default Pagination;
