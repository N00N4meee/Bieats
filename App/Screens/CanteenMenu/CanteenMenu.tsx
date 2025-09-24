import * as React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  Platform,
  StatusBar,
  Alert,
} from "react-native";
import Header from "../HeadbarNavbar/Headbar"
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useMenu } from "../../data/MenuContext";
import Color from "../../config/color";

const CanteenMenu = () => {
  const navigation = useNavigation<any>();
  const {
    menuItems,
    updateMenuPrice,
    addMenuItem,
    removeMenuItem,
    updateMenuItem,
  } = useMenu();

  const [modalVisible, setModalVisible] = React.useState(false);
  const [isAdding, setIsAdding] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<{
    id: number;
    name: string;
    price: number;
    stock: number;
  } | null>(null);
  const [newName, setNewName] = React.useState("");
  const [newPrice, setNewPrice] = React.useState("");
  const [newStock, setNewStock] = React.useState("");

  if (!menuItems || !Array.isArray(menuItems)) {
    return (
      <View style={styles.container}>
        <Text>Loading menu...</Text>
      </View>
    );
  }

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setNewName(item.name);
    setNewPrice(item.price.toString());
    setNewStock(item.stock.toString());
    setIsAdding(false);
    setModalVisible(true);
  };

  const handleSaveEdit = () => {
    if (selectedItem && newName && newPrice && newStock) {
      updateMenuItem(
        selectedItem.id,
        newName,
        parseInt(newPrice),
        parseInt(newStock)
      );
      setModalVisible(false);
    }
  };

  const handleAddMenuItem = () => {
    if (newName && newPrice && newStock) {
      addMenuItem(
        newName,
        parseInt(newPrice),
        parseInt(newStock),
        require("../../assets/MenuList/Bubur Ayam.png")
      );
      setModalVisible(false);
    }
  };

  const handleDeleteMenuItem = (id: number) => {
    Alert.alert(
      "Konfirmasi",
      "Apakah kamu yakin ingin menghapus item ini?",
      [
        { text: "Batal", style: "cancel" },
        { text: "OK", onPress: () => removeMenuItem(id) },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <Header
  title="Canteen Menu"
  showBackButton
  onBackPress={() => navigation.goBack()}
/>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          setIsAdding(true);
          setNewName("");
          setNewPrice("");
          setNewStock("");
          setModalVisible(true);
        }}
      >
        <Text style={styles.addButtonText}>+ Add New Menu</Text>
      </TouchableOpacity>

      {menuItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="fast-food-outline" size={80} color={Color.primary} />
          <Text style={styles.emptyText}>Belum ada menu tersedia</Text>
          <Text style={styles.emptySubText}>Silakan tambahkan menu baru</Text>
        </View>
      ) : (
        <FlatList
          data={menuItems}
          renderItem={({ item }) => (
            <View style={styles.itemContainer}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.stockText}>Stock: {item.stock}</Text>
              <Text style={styles.priceText}>
                Rp {item.price.toLocaleString()}
              </Text>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleEditItem(item)}
              >
                <Text style={styles.editButtonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteMenuItem(item.id)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.menuContainer}
        />
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>{isAdding ? "Add New Menu" : "Edit Menu"}</Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              value={newName}
              onChangeText={setNewName}
            />
            <TextInput
              style={styles.input}
              placeholder="Price"
              keyboardType="numeric"
              value={newPrice}
              onChangeText={setNewPrice}
            />
            <TextInput
              style={styles.input}
              placeholder="Stock"
              keyboardType="numeric"
              value={newStock}
              onChangeText={setNewStock}
            />
            <TouchableOpacity
              style={styles.saveButton}
              onPress={isAdding ? handleAddMenuItem : handleSaveEdit}
            >
              <Text style={styles.saveButtonText}>
                {isAdding ? "Add" : "Save"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
  },
  header: {
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 20 : 0,
    backgroundColor: Color.primary,
    padding: 20,
    alignItems: "center",
  },
  headerText: {
    color: Color.white,
    fontSize: 20,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: Color.primary,
    padding: 10,
    margin: 10,
    alignItems: "center",
    borderRadius: 5,
  },
  addButtonText: {
    color: Color.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingVertical: 10,
  },
  itemContainer: {
    backgroundColor: Color.white,
    borderRadius: 10,
    padding: 10,
    margin: 10,
    width: 150,
    alignItems: "center",
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
    textAlign: "center",
  },
  stockText: {
    fontSize: 14,
    opacity: 0.5,
  },
  priceText: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  editButton: {
    backgroundColor: Color.primary,
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 10,
  },
  editButtonText: {
    color: Color.white,
    fontWeight: "bold",
  },
  deleteButton: {
    marginTop: 5,
  },
  deleteButtonText: {
    color: "red",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: Color.white,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  input: {
    borderBottomWidth: 1,
    width: 100,
    textAlign: "center",
    marginVertical: 10,
  },
  saveButton: {
    backgroundColor: Color.primary,
    padding: 10,
    borderRadius: 5,
  },
  saveButtonText: {
    color: Color.white,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    bottom: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    color: Color.primary,
  },
  emptySubText: {
    fontSize: 14,
    color: "gray",
    marginTop: 5,
  },
});

export default CanteenMenu;
