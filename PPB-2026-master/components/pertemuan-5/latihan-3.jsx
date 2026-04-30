import { useState, useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartSummary, ProductCard } from "./components/cart-ui";
import { CategoriesBadge } from "./components/categories";
import { SearchBar } from "./components/form";
import productsData from "./const/list-products.json";
import { styles } from "./style-app";

export default function Latihan3() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState({}); // { productId: { product, qty } }

  // Ambil semua kategori unik + "All"
  const categories = useMemo(() => {
    const cats = [...new Set(productsData.map((p) => p.category))];
    return ["All", ...cats];
  }, []);

  // Filter produk berdasarkan kategori dan search
  const filteredProducts = useMemo(() => {
    return productsData.filter((p) => {
      const matchCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [search, selectedCategory]);

  // Cart handlers
  const handleAddToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: { product, qty: 1 },
    }));
  };

  const handleIncrease = (productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        qty: prev[productId].qty + 1,
      },
    }));
  };

  const handleDecrease = (productId) => {
    setCart((prev) => {
      const currentQty = prev[productId].qty;
      if (currentQty <= 1) {
        // Hapus dari cart jika qty jadi 0
        const newCart = { ...prev };
        delete newCart[productId];
        return newCart;
      }
      return {
        ...prev,
        [productId]: {
          ...prev[productId],
          qty: currentQty - 1,
        },
      };
    });
  };

  // Hitung total
  const totalItems = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = Object.values(cart).reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  const handleCheckout = () => {
    alert(`Checkout ${totalItems} item(s) — Total: Rp ${totalPrice.toLocaleString("id-ID")}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          totalItems > 0 && { paddingBottom: 110 }, // ruang untuk floating cart
        ]}
        style={styles.scrollView}
      >
        <Text style={styles.mainTitle}>Product Catalog</Text>

        <SearchBar value={search} setValue={setSearch} />

        <CategoriesBadge
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>
            Products ({filteredProducts.length})
          </Text>

          {filteredProducts.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No products found</Text>
            </View>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                value={product}
                cartItem={cart[product.id]}
                onAddToCart={handleAddToCart}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
              />
            ))
          )}
        </View>
      </ScrollView>

      <CartSummary
        totalItems={totalItems}
        totalPrice={totalPrice}
        onCheckout={handleCheckout}
      />
    </SafeAreaView>
  );
}
