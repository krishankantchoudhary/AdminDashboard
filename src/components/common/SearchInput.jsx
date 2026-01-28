const SearchInput=({value,onChange,placeholder})=>{
    return(
        <input
        placeholder={placeholder}
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        style={{marginRight:"10px",padding:"8px",borderRadius:"3px", border:"1px solid gray", width:"180px"}}
        />
    )
}

export default SearchInput;