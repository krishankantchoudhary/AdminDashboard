const SortSelect=({value,onChange})=>{
    return(
        <select value={value} onChange={(e)=>onChange(e.target.value)}>
            <option value="">Select :</option>
            <option value="asc">Name A-Z</option>
            <option value="desc">Name Z-A</option>
        </select>
    )
}

export default SortSelect;