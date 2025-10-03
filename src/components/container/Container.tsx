import React, { useState } from "react";
import useFetch from "../../hooks/useFetch";
import Table from "../Table";
import Pagination from "../Pagination";

const sectionCSS: React.CSSProperties = {
  paddingBlock: "30px",
  maxWidth: "1000px",
  height: "70vh",
  overflow: "auto",
  margin: "auto",
};

const Container = () => {
  //states
  const [currentpage, setCurrentPage] = useState(1);

  //desructuring props
  const { data, pagination, isLoading, error } = useFetch(
    `https://api.artic.edu/api/v1/artworks?page=${currentpage}`
  );

  return (
    <>
      <section style={sectionCSS}>
        <Table
          data={data}
          isLoading={isLoading}
          error={error}
          pagination={pagination}
        />
      </section>
      <section
        style={{
          ...sectionCSS,
          overflow: "hidden",
          marginTop: 20,
          height: "20vh",
        }}
      >
        <Pagination {...pagination} setCurrentProps={setCurrentPage} />
      </section>
    </>
  );
};

export default Container;
