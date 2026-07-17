import LiveHeader from "./LiveHeader";
import "./LiveHeader.css";
import SideNav from "./SideNav";
import "./SideNav.css";
import { useState, useEffect } from "react";
import { generateData } from "../data/generateData";
import { useDebounce } from "../hooks/useDebounce";
import { useFilteredData } from "../hooks/useFilteredData";
import { calculateStats, formatCurrency } from "../utils/performance";
import FilterPanel from "./FilterPanel";
import StatCard from "./StatCard";
import ChartPanel from "./ChartPanel";
import VirtualTable from "./VirtualTable";
import LoadingState from "./LoadingState";
import DigitalTwin from "./DigitalTwin";
import SmartAlerts from "./SmartAlerts";
import AskPanel from "./AskPanel";

export default function Dashboard() {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setRawData(generateData(50000));
      setLoading(false);
    }, 500);
  }, []);

  const filteredData = useFilteredData(rawData, {
    search: debouncedSearch,
    category,
    region,
    sortBy,
  });

  const stats = calculateStats(filteredData);

  if (loading) return <LoadingState type="loading" />;

  return (
    <div className="dashboard">
      <SideNav />

      <LiveHeader data={filteredData} />

      <div id="sec-overview">
        <FilterPanel
          search={search} setSearch={setSearch}
          category={category} setCategory={setCategory}
          region={region} setRegion={setRegion}
          sortBy={sortBy} setSortBy={setSortBy}
        />

        <div className="stats-grid">
          <StatCard label="Total Revenue" value={formatCurrency(stats.totalRevenue)} />
          <StatCard label="Total Orders" value={stats.totalOrders.toLocaleString()} />
          <StatCard label="Avg Order Value" value={formatCurrency(stats.avgOrderValue)} />
          <StatCard label="Total Units Sold" value={stats.totalUnits.toLocaleString()} />
        </div>
      </div>

      {filteredData.length === 0 ? (
        <LoadingState type="empty" />
      ) : (
        <>
          <div id="sec-twin" className="twin-row">
            <DigitalTwin data={filteredData} />
            <SmartAlerts data={filteredData} />
          </div>

          <div id="sec-charts">
            <ChartPanel data={filteredData.slice(0, 5000)} />
          </div>

          <div id="sec-ask">
            <AskPanel data={filteredData} />
          </div>

          <div id="sec-table">
            <VirtualTable data={filteredData} />
          </div>
        </>
      )}
    </div>
  );
}