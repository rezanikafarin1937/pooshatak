import styles from "./Search.module.scss";

type SearchFormProps = {
  query: string;
};

export default function SearchForm({ query }: SearchFormProps) {
  return (
    <form
      action="/search"
      method="GET"
      role="search"
      className={styles["search-form"]}
    >
      <label
        htmlFor="product-search"
        className={styles["search-form__label"]}
      >
        جست‌وجوی محصول
      </label>

      <div className={styles["search-form__field"]}>
        <span
          className={styles["search-form__icon"]}
          aria-hidden="true"
        >
          ⌕
        </span>

        <input
          id="product-search"
          type="search"
          name="q"
          defaultValue={query}
          placeholder="مثلاً شلوار، مانتو، کفش..."
          className={styles["search-form__input"]}
          autoComplete="off"
          maxLength={100}
        />

        <button
          type="submit"
          className={styles["search-form__button"]}
        >
          جست‌وجو
        </button>
      </div>
    </form>
  );
}
