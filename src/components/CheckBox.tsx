import { Checkbox } from "primereact/checkbox";
import type { DataProps, PaginationProps } from "../hooks/useFetch";

type CheckBoxProps = {
  handleCheckBox: (value: number) => void;
  pagination: PaginationProps;
  value: DataProps;
  globalCheck: Array<number>;
};
const CheckBox = ({ handleCheckBox, value, globalCheck }: CheckBoxProps) => {
  const handleChange = (e: any) => {
    handleCheckBox(e.target.value);
  };
  return (
    <Checkbox
      onChange={handleChange}
      value={value.id}
      checked={globalCheck.includes(value.id)} 
    />
  );
};

export default CheckBox;


