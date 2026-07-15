import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, ShoppingCart, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContect";
import { useBrand } from "../../context/BrandContext";
import { useProduct } from "../../context/ProductContext";
import { useCart } from "../../context/CartContext";
import { getproduct } from "../../api/service/Product.api";

import Cart from "../../pages/Cart";

export default function Navbar() {
  const navigate = useNavigate();

  const { scrollY } = useScroll();
  const navHeight = useTransform(scrollY, [0, 120], [85, 65]);
  const logoScale = useTransform(scrollY, [0, 120], [1, 0.92]);

  const { user, Logout } = useAuth();
  const { brands = [], fetchBrands } = useBrand();
  const { fetchProducts } = useProduct();
  const { cart = [] } = useCart();

  const [brand, setBrand] = useState("");
  const [search, setSearch] = useState("");

  const [openCart, setOpenCart] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  const timerRef = useRef(null);
  const abortRef = useRef(null);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  // ================= INIT =================
  useEffect(() => {
    fetchBrands();
    fetchProducts();
  }, []);

  // ================= CLICK OUTSIDE =================
  useEffect(() => {
    const handleClick = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ================= SEARCH API (SAFE + CLEAN) =================
  useEffect(() => {
    clearTimeout(timerRef.current);

    const keyword = search.trim();

    if (!keyword) {
      setSearchResults([]);
      return;
    }

    timerRef.current = setTimeout(async () => {
      try {
        // cancel previous request if needed
        if (abortRef.current) abortRef.current.abort();

        const controller = new AbortController();
        abortRef.current = controller;

        const res = await getproduct(brand, "", keyword, {
          signal: controller.signal,
        });

        setSearchResults(res.products || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setSearchResults([]);
        }
      }
    }, 300);

    return () => clearTimeout(timerRef.current);
  }, [search, brand]);

  // ================= SUGGESTIONS (OPTIMIZED) =================
  const suggestions = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return [];

    const productList = searchResults.slice(0, 6).map((p) => ({
      id: p._id,
      label: p.title || p.name,
      type: "Product",
      detail: p.brand?.name || "",
    }));

    const brandList = brands
      .filter((b) => b.name.toLowerCase().includes(keyword))
      .slice(0, 4)
      .map((b) => ({
        id: b._id,
        label: b.name,
        type: "Brand",
        detail: "",
      }));

    return [...productList, ...brandList];
  }, [searchResults, brands, search]);

  // ================= SEARCH HANDLER =================
  const handleSearch = useCallback(() => {
    const params = new URLSearchParams();

    if (brand) params.set("brandId", brand);
    if (search.trim()) params.set("search", search.trim());

    navigate(`/shop?${params.toString()}`);

    fetchProducts(brand, "", search);
    setShowDropdown(false);
  }, [brand, search]);

  // ================= BRAND =================
  const handleBrandSelect = useCallback((id) => {
    setBrand(id);

    const params = new URLSearchParams();
    if (id) params.set("brandId", id);
    if (search.trim()) params.set("search", search.trim());

    navigate(`/shop?${params.toString()}`);

    fetchProducts(id, "", search);
    setShowDropdown(false);
  }, [search]);

  // ================= SELECT ITEM =================
  const handleSelect = (item) => {
    setSearch(item.label);

    if (item.type === "Brand") {
      handleBrandSelect(item.id);
    } else {
      handleSearch();
    }
  };

  return (
    <>
      {/* ================= TOP BAR ================= */}
      <div className="w-full bg-gray-900 text-xs text-gray-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2">

          <span>Fast Delivery • Best Deals • TechShop</span>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                {user.role === "admin" && (
                  <button onClick={() => navigate("/admin")} className="hover:text-white">
                    Admin
                  </button>
                )}
                <button onClick={() => navigate("/profile")} className="hover:text-white">
                  {user.name || user.email}
                </button>
                <button onClick={() => { Logout(); navigate("/"); }} className="hover:text-white">
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={() => navigate("/login")} className="hover:text-white">
                  Login
                </button>
                <span>|</span>
                <button onClick={() => navigate("/register")} className="hover:text-white">
                  Register
                </button>
              </>
            )}
          </div>

        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <motion.nav
        style={{ height: navHeight }}
        className="sticky top-0 left-0 z-50 w-full border-b bg-white/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 gap-5">

          {/* LOGO */}
          <motion.div
            style={{ scale: logoScale }}
            onClick={() => navigate("/")}
            className="cursor-pointer text-2xl font-bold text-blue-600"
          >
            TechShop
          </motion.div>

          {/* SEARCH */}
          <div className="relative flex-1 max-w-xl">

            <Search
              onClick={handleSearch}
              className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
              size={18}
            />

            <input
              ref={searchRef}
              value={search}
              onFocus={() => setShowDropdown(true)}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowDropdown(true);
              }}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search products..."
              className="w-full rounded-full border bg-gray-50 py-2 pl-11 pr-5 outline-none focus:border-blue-500"
            />

            {showDropdown && suggestions.length > 0 && (
              <div
                ref={dropdownRef}
                className="absolute mt-2 w-full rounded-xl border bg-white shadow-lg z-50"
              >
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelect(item)}
                    className="flex w-full justify-between px-4 py-3 hover:bg-gray-100"
                  >
                    <div className="text-left">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-xs text-gray-500">{item.detail}</div>
                    </div>

                    <span className="text-xs text-blue-500">
                      {item.type}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* BRANDS */}
          <div className="hidden xl:flex gap-2">
            <button
              onClick={() => handleBrandSelect("")}
              className="rounded-full bg-gray-100 px-4 py-2 hover:bg-gray-200"
            >
              All
            </button>

            {brands.map((b) => (
              <button
                key={b._id}
                onClick={() => handleBrandSelect(b._id)}
                className="rounded-full bg-gray-100 px-4 py-2 hover:bg-gray-200 whitespace-nowrap"
              >
                {b.name}
              </button>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate("/shop")}
              className="rounded-full bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Shop
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="rounded-full bg-gray-100 px-5 py-2 hover:bg-gray-200"
            >
              Contact
            </button>

            <button
              onClick={() => setOpenCart(true)}
              className="relative rounded-full bg-gray-100 p-3 hover:bg-gray-200"
            >
              <ShoppingCart />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-xs text-white flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            <button className="rounded-full bg-gray-100 p-3 hover:bg-gray-200">
              <User />
            </button>

          </div>
        </div>
      </motion.nav>

    

      <Cart open={openCart} setOpen={setOpenCart} />
    </>
  );
}