import { useState } from "react";

const CATEGORIES = [
  "Electronics",
  "Clothing",
  "Books & Notes",
  "Bags",
  "ID & Cards",
  "Keys",
  "Accessories",
  "Others"
];

const LOCATIONS = [
  "Reading Room",
  "Circulation Desk",
  "Study Area 1",
  "Study Area 2",
  "Computer Lab",
  "Entrance",
  "Restroom",
  "Reference Section"
];

function App() {

  // STATES
  const [items, setItems] = useState([]);

  const [finderName, setFinderName] = useState("");
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [dateFound, setDateFound] = useState("");
  const [status, setStatus] = useState("Unclaimed");
  const [description, setDescription] = useState("");

  // EDIT MODE
  const [editIndex, setEditIndex] = useState(null);

  // FILTERS
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // CREATE
  function addItem() {

    // VALIDATION
    if (
      finderName === "" ||
      itemName === "" ||
      category === "" ||
      location === "" ||
      dateFound === "" ||
      description === "" 
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const newItem = {
      finderName: finderName,
      itemName: itemName,
      category: category,
      location: location,
      dateFound: dateFound,
      status: status,
      description: description
    };

    setItems([...items, newItem]);

    // CLEAR INPUTS
    setFinderName("");
    setItemName("");
    setCategory("");
    setLocation("");
    setDateFound("");
    setStatus("Unclaimed");
    setDescription("");
  }

  // DELETE
  function deleteItem(index) {

    const updatedItems = items.filter(
      (_, i) => i !== index
    );

    setItems(updatedItems);
  }

  // LOAD DATA TO INPUTS
  function editItem(index) {

    setFinderName(items[index].finderName);
    setItemName(items[index].itemName);
    setCategory(items[index].category);
    setLocation(items[index].location);
    setDateFound(items[index].dateFound);
    setStatus(items[index].status);
    setDescription(items[index].description || "");

    setEditIndex(index);
  }

  // UPDATE
  function updateItem() {

    const updatedItems = [...items];

    updatedItems[editIndex] = {
      finderName: finderName,
      itemName: itemName,
      description: description,
      category: category,
      location: location,
      dateFound: dateFound,
      status: status
    };

    setItems(updatedItems);

    // CLEAR INPUTS
    setFinderName("");
    setItemName("");
    setDescription("");
    setCategory("");
    setLocation("");
    setDateFound("");
    setStatus("Unclaimed");

    setEditIndex(null);
  }

  // MARK CLAIMED
  function markAsClaimed(index) {
    const updatedItems = items.map((item, i) =>
      i === index ? { ...item, status: "Claimed" } : item
    );

    setItems(updatedItems);
  }

  const mappedRecords = items.map((item, index) => ({ item, index }));

  const filteredRecords = mappedRecords.filter(({ item }) => {
    const searchValue = searchTerm.trim();
    const matchesSearch = searchValue === "" || [
      item.finderName,
      item.itemName,
      item.category,
      item.location,
      item.dateFound,
      item.description,
      item.status
    ].some((field) => field && field.includes(searchValue));

    const matchesStatus = statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ padding: "20px" }}>

      <h1 style={{ fontSize: 58, fontWeight: 700, color: "#2c948a", marginBottom: "40px" }}>Library Lost and Found</h1>

      <p style={{ fontSize: 18, color: "#7b7b7b", marginBottom: "20px" }}>
        This system helps students report and recover lost items
        inside the library.
      </p>

      <hr />

      <h2 style={{ fontSize: 23, color: "#2c948a", fontWeight: 700, marginBottom: "20px", marginTop: "30px" }}>📃Add Lost Item</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "12px",
          alignItems: "end",
          width: "70%",
          margin: "0 auto"
        }}
      >
        <div>
          <input
            type="text"
            placeholder="Finder Name"
            value={finderName}
            onChange={(e) => setFinderName(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa"
            }}
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Item Name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa"
            }}
          />
        </div>


        <div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa"
            }}
          >
            <option value="">Select Category</option>

            {CATEGORIES.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa"
            }}
          >
            <option value="">Select Location</option>

            {LOCATIONS.map((loc, index) => (
              <option key={index} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <input
            type="date"
            value={dateFound}
            onChange={(e) => setDateFound(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa"
            }}
          />
        </div>

        <div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa"
            }}
          >
            <option value="Unclaimed">Unclaimed</option>
            <option value="Claimed">Claimed</option>
          </select>
        </div>

        <div style={{ gridColumn: "1 / span 2" }}>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #aaa",
              resize: "vertical"
            }}
          />
        </div>
      </div>

  

      {/* CONDITIONAL RENDERING */}
      {editIndex === null ? (
        <button onClick={addItem} 
           style={{
              width: "10%",
              boxSizing: "border-box",
              padding: "8px",
              borderRadius: "10px",
              border: "1px solid #2c948a",
              marginTop: "10px",
              color: "#2c948a",
            }}>
          Add Item
        </button>
      ) : (
        <button onClick={updateItem}
           style={{
              width: "10%",
              boxSizing: "border-box",
              padding: "8px",
              borderRadius: "10px",
              border: "1px solid #2c948a",
              marginTop: "10px",
              color: "#2c948a",
            }}>
          Update Item
        </button>
      )}

      <br /><br />
      <hr />

      <h2 style={{ fontSize: 23, fontWeight: 700, color: "#2c948a", marginBottom: "20px", marginTop: "15px" }}>📑Lost and Found Records</h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          width: "70%",
          margin: "0 auto 20px auto"
        }}
      >
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            minWidth: "160px",
            boxSizing: "border-box",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #aaa"
          }}
        >
          <option value="All">All Status</option>
          <option value="Unclaimed">Unclaimed</option>
          <option value="Claimed">Claimed</option>
        </select>

        <input
          type="text"
          placeholder="Search records"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            boxSizing: "border-box",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #aaa"
          }}
        />
      </div>

      {/* CONDITIONAL RENDERING */}
      {filteredRecords.length === 0 ? (
        <p style={{ textAlign: "center" }}>No matching lost items found.</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
        >
          {filteredRecords.map(({ item, index }) => {
            const recordStatus = item.status || "Unclaimed";
            const isClaimed = recordStatus === "Claimed";

            return (
              <div
                key={index}
                style={{
                  border: "1px solid #aaa",
                  borderRadius: "10px",
                  padding: "14px",
                  textAlign: "center",
                  backgroundColor: "#fff",
                  width: "70%",
                  margin: "0 auto",
                  position: "relative"
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    borderRadius: "999px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 700,
                    backgroundColor: isClaimed ? "#d1fae5" : "#fef3c7",
                    color: isClaimed ? "#166534" : "#b45309",
                    border: `1px solid ${isClaimed ? "#86efac" : "#fdba74"}`
                  }}
                >
                  {recordStatus}
                </div>

                <div style={{ marginBottom: "px", color: "#2c948a", fontWeight: 600, fontSize: "17px" }}> {item.itemName}</div>
                <div style={{ marginBottom: "2px", fontSize: "12px" }}> {item.category} - Found at {item.location} - {item.dateFound}</div>
                <div style={{ marginBottom: "2px", fontSize: "13px" }}> {item.description}</div>
                <div style={{ marginBottom: "15px", fontSize: "12px"  }}>  Reported by: {item.finderName}</div>

                <div style={{ display: "flex", justifyContent: "flex-start", gap: "8px" }}>
                  {!isClaimed && (
                    <button
                      onClick={() => markAsClaimed(index)}
                      style={{
                        width: "20%",
                        boxSizing: "border-box",
                        padding: "8px",
                        borderRadius: "10px",
                        border: "1px solid #62a110",
                        backgroundColor: "#74ce3348",
                        color: "#0d6710",
                        cursor: "pointer"
                      }}
                    >
                     Mark as Claimed
                    </button>
                  )}

                  <button
                    onClick={() => editItem(index)}
                    style={{
                      width: "7%",
                      boxSizing: "border-box",
                      padding: "8px",
                      borderRadius: "10px",
                      border: "1px solid #2c948a",
                      color: "#2c948a",
                      cursor: "pointer"
                    }}
                  >
                    Edit
                  </button>



                  <button
                    onClick={() => deleteItem(index)}
                    style={{
                      width: "10%",
                      boxSizing: "border-box",
                      padding: "8px",
                      borderRadius: "10px",
                      border: "1px solid #A32D2D",
                      backgroundColor: "#c430301d",
                      color: "#A32D2D",
                      cursor: "pointer"
                    }}
                  >
                    Delete
                  </button>
                  
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default App;