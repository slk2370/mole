import { useState, useEffect } from "react";
import GuestInfo from "./GuestInfo";
const api =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2505-FTB-CT-WEB-PT/";

export default function Table() {
  const [data, setData] = useState(null);
  const [selectedGuest, setSelectedGuest] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(api + "guests");
      const json = await response.json();
      setData(json);
    }
    fetchData();
  }, []);

  const handleRowClick = (item) => {
    setSelectedGuest(item);
  };

  const handleBackToList = () => {
    setSelectedGuest(null);
  };

  if (!data || !data.data) {
    return <div>Loading...</div>;
  }

  // If a guest is selected, show GuestInfo instead of table
  if (selectedGuest) {
    return (
      <div>
        <GuestInfo guest={selectedGuest} onBack={handleBackToList} />
      </div>
    );
  }

  // Otherwise, show the table
  return (
    <div>
      <table className="guest-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {data.data.map((item, index) => (
            <tr
              key={index}
              onClick={() => handleRowClick(item)}
              className={selectedGuest?.id === item.id ? "selected" : ""}
            >
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="table-footer">Select a guest to see more details.</div>
    </div>
  );
}
