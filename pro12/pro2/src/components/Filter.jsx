function Filter(props) {
  return (
    <div className="expenses-filter">
      <div className="expenses-filter__control">
        <label>Filter by year</label>

        <select
          value={props.selectedYear}
          onChange={(event) =>
            props.onYearChange(event.target.value)
          }
        >
          <option value="all">All</option>
          <option value="2020">2020</option>
          <option value="2021">2021</option>
          <option value="2022">2022</option>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>
      </div>

  
    </div>
  );
}

export default Filter;