import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../style-app";

const CartSummary = ({ totalItems, totalPrice, onCheckout }) => {
  if (totalItems === 0) return null;

  return (
    <TouchableOpacity
      style={styles.cartSummaryFloating}
      onPress={onCheckout}
      activeOpacity={0.8}
    >
      <View style={styles.cartSummaryContent}>
        <View style={styles.cartInfoLeft}>
          <Text style={styles.cartItemCount}>
            {totalItems} item{totalItems > 1 ? "s" : ""}
          </Text>
          <Text style={styles.cartDeliveryText} numberOfLines={1}>
            Checkout now
          </Text>
        </View>

        <View style={styles.cartInfoRight}>
          <Text style={styles.cartTotalPrice}>
            {totalPrice.toLocaleString("id-ID")}
          </Text>
          <View style={styles.cartIconBag}>
            <Ionicons name="bag-handle" size={24} color="#2D8A3E" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const ProductCard = ({ value, cartItem, onAddToCart, onIncrease, onDecrease }) => {
  const inCart = cartItem && cartItem.qty > 0;
  const isOutOfStock = value.stock === 0;

  return (
    <View style={styles.productCard}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{value.name}</Text>
        <Text style={styles.productCategory}>{value.category}</Text>
        <Text style={styles.productPrice}>
          Rp {value.price.toLocaleString("id-ID")}
        </Text>
        <Text style={[styles.productStock, isOutOfStock && styles.outOfStockText]}>
          {isOutOfStock ? "Out of Stock" : `Stock: ${value.stock}`}
        </Text>
      </View>

      <View style={styles.productActions}>
        {isOutOfStock ? (
          <View style={styles.outOfStockButton}>
            <Text style={styles.outOfStockButtonText}>Unavailable</Text>
          </View>
        ) : inCart ? (
          <View style={styles.quantityControl}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => onDecrease(value.id)}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantityText}>{cartItem.qty}</Text>
            <TouchableOpacity
              style={[
                styles.quantityButton,
                cartItem.qty >= value.stock && styles.quantityButtonDisabled,
              ]}
              onPress={() => onIncrease(value.id)}
              disabled={cartItem.qty >= value.stock}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => onAddToCart(value)}
          >
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export { CartSummary, ProductCard };
