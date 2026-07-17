import { FixedSizeList as List } from "react-window";
import { formatCurrency } from "../utils/performance";

const Row = ({ index, style, data }) => {
  const row = data[index];
  return (
    <div className="table-row" style={style}>
      <span>{row.id}</span>
      <span>{row.date}</span>
      <span>{row.category}</span>
      <span>{row.region}</span>
      <span>{formatCurrency(row.amount)}</span>
      <span>{row.units}</span>
    </div>
  );
};

export default function VirtualTable({ data }) {
  return (
    <div className="table-container">
      <div className="table-header">
        <span>ID</span>
        <span>Date</span>
        <span>Category</span>
        <span>Region</span>
        <span>Amount</span>
        <span>Units</span>
      </div>
      <List height={400} itemCount={data.length} itemSize={40} width="100%" itemData={data}>
        {Row}
      </List>
    </div>
  );
}
