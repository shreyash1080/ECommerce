import { Link, useNavigate } from "react-router-dom";
import "../Components/Styles/navbar.css";
import type { RootState } from "../ReduxStore/store";
import { useSelector } from "react-redux";
import { useState } from "react";
import { useGetSearchResultQuery } from "../Graphql/Query/getSearchResult.generated";
import { useDebounce } from "../Utils/useDebounce";

export default function Navbar() {
  function removeToken() {
    localStorage.removeItem("token");
  }
  const navigate = useNavigate();
  const handleCartClick = () => {
    navigate("/cart");
  };
  const cartItems = useSelector(
    (state: RootState) => state.persistedCartReducer.cartReducer.items
  );

  const [searchTerm, setSearchTerm] = useState<string>("");

  // 2. Create a debounced version of the search term. It will only update 300ms after the user stops typing.
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // 3. The GraphQL query now uses the *debounced* search term.
  //    We also add the `skip` option to prevent the query from running if the term is empty.
  const { data, error, loading } = useGetSearchResultQuery({
    variables: { searchTerm: debouncedSearchTerm },
    skip: !debouncedSearchTerm, // This prevents firing the query for an empty string
    fetchPolicy: "no-cache",
  });

  // const handleResultClick = (id: number) => {
  //   navigate(`/product/${id}`);
  //   setSearchTerm("");
  // }

  return (
    <nav className="navbar">
      <ul className="navbar-items">
        <li>
          <Link to={"/"}>ECommerce App </Link>
        </li>
        <li className="search-item">
          <img
            width="24"
            height="24"
            src="https://img.icons8.com/ios-glyphs/30/search--v1.png"
            alt="search"
          />
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {debouncedSearchTerm && (
            <ul className="search-dropdown">
              {loading && <li>Loading...</li>}
              {data?.GetSearchProductAsync?.data?.map((item) => (
                <li
                  key={item?.id}
                  onClick={() => {
                    console.log("Item clicked:", item);
                    if (item?.category == null) {
                      navigate(`/Product/${item?.category}`);
                    } else {
                      navigate(`/viewProduct/${item?.id}`);
                    }
                    setSearchTerm(""); // clear search
                  }}
                >
                  <img
                    src={`data:${item?.mimeType};base64,${item?.imageData}`}
                    alt={item?.name || "Product Image"}
                    width={24}
                    height={24}
                    style={{ marginRight: "8px" }}
                  />{" "}
                  {item?.name}
                </li>
              ))}
            </ul>
          )}
        </li>

        {/* Right Side Items */}
        <li className="cart-item" onClick={handleCartClick}>
          <div
            className={`cart-icon-wrapper ${
              cartItems.length > 0 ? "animate" : ""
            }`}
          >
            <img
              width="24"
              height="24"
              src="https://img.icons8.com/material-outlined/24/shopping-cart--v1.png"
              alt="shopping-cart"
            />
            {cartItems.length > 0 && (
              <span className="cart-count">{cartItems.length}</span>
            )}
          </div>
          <a href="/Cart">Cart</a>
        </li>

        <li className="profile-item">
          <Link to="/Profile">Profile</Link>
        </li>
        <li onClick={removeToken}>
          <Link to="/login">Logout</Link>
        </li>
      </ul>
    </nav>
  );
}
