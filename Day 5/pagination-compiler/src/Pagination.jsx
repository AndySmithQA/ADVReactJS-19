function Pagination({ postsPerPage, totalPosts, activePage, paginate }) {
    const pageNumbers = [];

    for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
        pageNumbers.push(i);
    }

    return (
        <div>
            <nav>
                <ul className="pagination">
                    {pageNumbers.map((number) => (
                        <li key={number} className={activePage === number ? "active" : "non-active"}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => paginate(number)}
                            >
                                {number}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}

export default Pagination;
