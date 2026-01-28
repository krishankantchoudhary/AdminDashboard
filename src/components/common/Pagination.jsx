const Pagination=({currentPage,totalPages,onPrev,onNext})=>{
    return(
        <div  style={{ marginTop: "20px" }}>
            <button
            disabled={currentPage===1}
            onClick={onPrev}>
                Prev
            </button>

            <span style={{ margin: "0 10px" }}>
                Page {currentPage} of {totalPages}
            </span>

            <button
            disabled={currentPage===totalPages}
            onClick={onNext}
            >
                Next
            </button>
        </div>
    )
}

export default Pagination;