import styles from "./Pagination.module.css";

function Pagination({ page, setPage }) {
  function nextPageHandler() {
    if (page === 10) return;
    setPage((page) => page + 1);
  }

  function previousPageHandler() {
    if (page === 1) return;
    setPage((page) => page - 1);
  }

  function setPageHandler(number) {
    setPage(number);
  }

  return (
    <div className={styles.pagination}>
      <button
        type="button"
        className={`${styles.buttons} ${page === 1 ? styles.disabled : null}`}
        onClick={previousPageHandler}
      >
        Previous
      </button>
      <p
        className={`${styles.page} ${page === 1 ? styles.active : null}`}
        onClick={() => setPageHandler(1)}
      >
        1
      </p>
      <p
        className={`${styles.page} ${page === 2 ? styles.active : null}`}
        onClick={() => setPageHandler(2)}
      >
        2
      </p>
      {page > 2 && page < 9 && (
        <>
          <span>...</span>
          <p className={`${styles.page} ${styles.active}`}>{page}</p>
        </>
      )}
      <span>...</span>
      <p
        className={`${styles.page} ${page === 9 ? styles.active : null}`}
        onClick={() => setPageHandler(9)}
      >
        9
      </p>
      <p
        className={`${styles.page} ${page === 10 ? styles.active : null}`}
        onClick={() => setPageHandler(10)}
      >
        10
      </p>
      <button
        type="button"
        className={`${styles.buttons} ${page === 10 ? styles.disabled : null}`}
        onClick={nextPageHandler}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
