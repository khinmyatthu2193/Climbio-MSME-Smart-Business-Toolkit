

import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from "expo-speech";
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Alert,
  Button,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAccessibility } from '../../context/accessibility-context';
import { useSmartInbox } from "../../context/smart-inbox-context";
import { auth, db } from '../../firebase/firebaseConfig';

export default function SmartInboxForm() {
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();
  const { customer, setCustomer, product, setProduct } = useSmartInbox();
  const { t } = useTranslation();

  const { customer: customerParam, itemParam, product: productParam, productItemParam, selectedProducts: selectedProductsParam } =
    useLocalSearchParams<{
      customer?: string;
      itemParam?: string;
      product?: string;
      productItemParam?: string;
      selectedProducts?: string;
    }>();

  const safeParse = (raw?: string | null) => {
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  };

  const rawProductParam = productParam ?? productItemParam ?? itemParam;
  const customerData = safeParse(customerParam ?? null);
  const productData = safeParse(rawProductParam ?? null);
  const selectedProductsData = safeParse(selectedProductsParam ?? null);

  const [selectedCustomer, setSelectedCustomer] = useState<any>(customerData || null);
  const [customerName, setCustomerName] = useState(customerData?.name || '');
  const [customerAddress, setCustomerAddress] = useState(customerData?.address || '');
  const [customerId, setCustomerId] = useState(customerData?.id || '');
  const [phoneNumber, setPhoneNumber] = useState(customerData?.phone || '');

  const [code, setCode] = useState('');
  const [date, setDate] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<any>(productData || null);
  const [selectedProducts, setSelectedProducts] = useState<any[]>(
    selectedProductsData && Array.isArray(selectedProductsData) ? selectedProductsData : []
  );

  const [productName, setProductName] = useState(productData?.name || '');
  const [price, setPrice] = useState(productData?.price || '');

  const [payment, setPayment] = useState<'Paid' | 'Unpaid'>('Paid');
  const [status, setStatus] = useState('');
  const [codeError, setCodeError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const statusOptions =
    payment === 'Paid'
      ? [
          { label: t('Delivered'), value: 'Delivered' },
          { label: t('Not Delivered'), value: 'Not Delivered' },
        ]
      : [
          { label: 'Out for delivery', value: 'Out for delivery' },
          { label: 'Ready for pickup', value: 'Ready for pickup' },
        ];

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const formatted = selectedDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      setDate(formatted);

      if (voiceFeedback) {
        AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
          if (enabled) {
            AccessibilityInfo.announceForAccessibility(`Date selected ${formatted}`);
          } else {
            Speech.speak(`Date selected ${formatted}`);
          }
        });
      }
    }
  };

  const handlePaymentChange = (value: 'Paid' | 'Unpaid') => {
    setPayment(value);
    setStatus('');
    if (voiceFeedback) {
      AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
        if (enabled) {
          AccessibilityInfo.announceForAccessibility(`Payment set to ${value}`);
        } else {
          Speech.speak(`Payment set to ${value}`);
        }
      });
    }
  };

  const handleCodeChange = (text: string) => {
    const upperText = text.toUpperCase();
    setCode(upperText);
    if (!/^[A-Z]{1}\d{7}$/.test(upperText)) {
      setCodeError('Code must be 1 letter (A-Z) followed by 7 digits (e.g., A0000001)');
    } else {
      setCodeError('');
    }
  };

  // const calculateTotalPrice = () => {
  //   if (selectedProducts.length > 0) {
  //     return selectedProducts.reduce((total, item) => {
  //       const itemTotal = (Number(item.price) || 0) * (Number(item.quantity) || 1);
  //       return total + itemTotal;
  //     }, 0);
  //   }
  //   return Number(price) || 0;
  // };

  const calculateTotalPrice = () => {
  if (selectedProducts.length > 0) {
    return selectedProducts.reduce((total, item) => {
      const q = parseInt(item.quantity) || 1;
      const itemTotal = (Number(item.price) || 0) * q;
      return total + itemTotal;
    }, 0);
  }
  return Number(price) || 0;
};


  const handleSubmit = async () => {
    if (payment !== 'Paid' && payment !== 'Unpaid') {
      Alert.alert("Error", "Payment status must be 'Paid' or 'Unpaid'");
      return;
    }
    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Error", "You must be logged in to save a Smart Inbox entry");
      return;
    }

    const totalPrice = calculateTotalPrice();
    // const productsData = selectedProducts.length > 0
    //   ? selectedProducts.map(p => ({ 
    //       name: p.name, 
    //       price: p.price,
    //       quantity: p.quantity || 1,
    //       subtotal: (Number(p.price) || 0) * (Number(p.quantity) || 1)
    //     }))
    //   : [{ name: productName, price: price, quantity: 1, subtotal: Number(price) || 0 }];

    const productsData = selectedProducts.length > 0
  ? selectedProducts.map(p => ({ 
      name: p.name, 
      price: p.price,
      quantity: parseInt(p.quantity) || 1,
      subtotal: (Number(p.price) || 0) * (parseInt(p.quantity) || 1)
    }))
  : [{ name: productName, price: price, quantity: 1, subtotal: Number(price) || 0 }];


    try {
      await addDoc(collection(db, "users", user.uid, "orders"), {
        customerName,
        customerId,
        customerAddress,
        phoneNumber,
        code,
        products: productsData,
        totalPrice,
        date,
        payment,
        status,
        createdAt: serverTimestamp(),
        userId: user.uid,
      });

      if (voiceFeedback) {
        const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility("Smart Inbox entry saved");
        } else {
          Speech.speak("Smart Inbox entry saved");
        }
      }

      Alert.alert("Success", "Smart Inbox entry saved!");
      router.push("/(tabs)/smart-inbox");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to save Smart Inbox entry");
    }
  };

  const removeProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.$id !== productId));
  };

  // const updateProductQuantity = (productId: string, quantity: string) => {
  //   const numQuantity = parseInt(quantity) || 1;
  //   if (numQuantity < 1) return;

  //   setSelectedProducts(selectedProducts.map(p => 
  //     p.$id === productId ? { ...p, quantity: numQuantity } : p
  //   ));
  // };

  const updateProductQuantity = (productId: string, quantity: string) => {
  // Allow empty while typing
  setSelectedProducts(selectedProducts.map(p => 
    p.$id === productId ? { ...p, quantity: quantity } : p
  ));
};


  useEffect(() => {
    if (customerData) {
      setSelectedCustomer(customerData);
      setCustomerName(customerData.name || '');
      setCustomerAddress(customerData.address || '');
      setCustomerId(customerData.id || '');
      setPhoneNumber(customerData.phone || '');
    }
  }, [customerParam]);

  useEffect(() => {
    if (selectedProductsData && Array.isArray(selectedProductsData)) {
      setSelectedProducts(selectedProductsData);
    } else if (productData) {
      setSelectedProduct(productData);
      const resolvedName = productData.name ?? productData.item ?? productData.productName ?? '';
      const resolvedPrice = productData.price ?? productData.finalPrice ?? '';
      setProductName(resolvedName);
      setPrice(resolvedPrice);
    }
  }, [productParam, productItemParam, itemParam, selectedProductsParam]);

  const navigateToCustomerList = () => {
    const currentProduct = selectedProduct || (productName ? { name: productName, price } : null);
    router.push({
      pathname: '/(tabs)/customer-list',
      params: {
        from: 'smart-inbox-form',
        product: currentProduct ? JSON.stringify(currentProduct) : undefined,
        selectedProducts: selectedProducts.length > 0 ? JSON.stringify(selectedProducts) : undefined,
      },
    });
  };

  const navigateToProductList = () => {
    const currentCustomer = selectedCustomer || (customerName ? {
      name: customerName,
      address: customerAddress,
      id: customerId,
      phone: phoneNumber
    } : null);

    router.push({
      pathname: '/(tabs)/minicatalog/product-list',
      params: {
        from: 'smart-inbox-form',
        customer: currentCustomer ? JSON.stringify(currentCustomer) : undefined,
        selectedProductsParam: selectedProducts.length > 0 ? JSON.stringify(selectedProducts) : undefined,
      },
    });
  };

  return (
    <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push('/(tabs)/smart-inbox')}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Go back to Smart Inbox list"
          >
            <Image
              source={require('../../assets/images/back.png')}
              style={[styles.backImage, highContrast && { tintColor: "#fff" }]}
            />
          </TouchableOpacity>
          <Text style={[styles.title, largeText && { fontSize: 34 }, highContrast && { color: "#fff" }]} accessibilityLabel="Smart Inbox Form">
            {t("Smart Inbox Form")}
          </Text>
        </View>

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Name")}</Text>
        <TouchableOpacity onPress={navigateToCustomerList} accessibilityRole="button" accessibilityLabel="Select customer">
          <TextInput value={customerName} editable={false} style={[styles.input, highContrast && { backgroundColor: "#222", color: "#fff" }]} />
        </TouchableOpacity>

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Address")}</Text>
        <TouchableOpacity onPress={navigateToCustomerList} accessibilityRole="button" accessibilityLabel="Select address">
          <TextInput value={customerAddress} editable={false} style={[styles.input, highContrast && { backgroundColor: "#222", color: "#fff" }]} />
        </TouchableOpacity>

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Customer ID")}</Text>
        <TextInput value={customerId} editable={false} style={[styles.input, highContrast && { backgroundColor: "#222", color: "#fff" }]} />

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Phone Number")}</Text>
        <TextInput value={phoneNumber} editable={false} style={[styles.input, highContrast && { backgroundColor: "#222", color: "#fff" }]} />

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Products")}</Text>
        <TouchableOpacity
          onPress={navigateToProductList}
          style={[styles.selectProductBtn, highContrast && { backgroundColor: "#FFD700" }]}
          accessibilityRole="button"
          accessibilityLabel="Select products"
        >
          <Text style={{ color: highContrast ? "#000" : "#fff", fontWeight: "600" }}>
            {selectedProducts.length > 0
              ? `${selectedProducts.length} product(s) selected`
              : productName
              ? "Change product"
              : "Select products"}
          </Text>
        </TouchableOpacity>

        {selectedProducts.length > 0 ? (
          <View style={styles.selectedProductsList}>
            {selectedProducts.map((item, index) => (
              <View
                key={item.$id || index}
                style={[styles.productItem, highContrast && { backgroundColor: "#222", borderColor: "#FFD700" }]}
              >
                <View style={styles.productInfo}>
                  <Text style={[styles.productItemName, highContrast && { color: "#fff" }]}>
                    {item.name} x {item.quantity || 1}
                  </Text>
                  <View style={styles.priceRow}>
                    <Text style={[styles.productItemPrice, highContrast && { color: "#FFD700" }]}>
                      {item.price} MMK each
                    </Text>
                    <Text style={[styles.subtotal, highContrast && { color: "#0f0" }]}>
                      Subtotal: {(Number(item.price) || 0) * (Number(item.quantity) || 1)} MMK
                    </Text>
                  </View>
                  <View style={styles.quantityControl}>
                    <Text style={[styles.qtyLabel, highContrast && { color: "#fff" }]}>Qty:</Text>
                    <TextInput
                      style={[styles.qtyInput, highContrast && { borderColor: "#FFD700", color: "#fff" }]}
                      value={item.quantity?.toString() || '1'}
                      keyboardType="numeric"
                      onChangeText={(text) => updateProductQuantity(item.$id, text)}
                      maxLength={3}
                    />
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => removeProduct(item.$id)}
                  style={styles.removeBtn}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${item.name}`}
                >
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
            <View style={[styles.totalContainer, highContrast && { borderColor: "#FFD700" }]}>
              <Text style={[styles.totalLabel, highContrast && { color: "#fff" }]}>Total:</Text>
              <Text style={[styles.totalPrice, highContrast && { color: "#FFD700" }]}>
                {calculateTotalPrice()} MMK
              </Text>
            </View>
          </View>
        ) : productName ? (
          <>
            <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Item Name")}</Text>
            <TouchableOpacity
              onPress={navigateToProductList}
              accessibilityRole="button"
              accessibilityLabel="Select item"
            >
              <TextInput
                value={productName}
                editable={false}
                style={[styles.input, highContrast && { backgroundColor: "#222", color: "#fff" }]}
              />
            </TouchableOpacity>

            <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Price")}</Text>
            <TouchableOpacity
              onPress={navigateToProductList}
              accessibilityRole="button"
              accessibilityLabel="Select price"
            >
              <TextInput
                value={productName ? `${price} MMK` : ''}
                editable={false}
                style={[styles.input, highContrast && { backgroundColor: "#222", color: "#fff" }]}
              />
            </TouchableOpacity>
          </>
        ) : null}

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Date")}</Text>
        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={[styles.input, { justifyContent: "center" }, highContrast && { backgroundColor: "#222" }]} accessibilityRole="button" accessibilityLabel={date ? `Selected date ${date}` : "Select a date"}>
          <Text style={{ color: date ? (highContrast ? "#fff" : "#000") : "#aaa" }}>{date || t('Select a date')}</Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker value={new Date()} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} onChange={handleDateChange} />
        )}

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Payment")}</Text>
        <View style={styles.pickerWrapper}>
          <Picker selectedValue={payment} onValueChange={handlePaymentChange} style={styles.picker} accessibilityLabel="Select payment status">
            <Picker.Item label={t("Paid")} value="Paid" />
            <Picker.Item label={t("Unpaid")} value="Unpaid" />
          </Picker>
        </View>

        <Text style={[styles.label, highContrast && { color: "#fff" }]}>{t("Status")}</Text>
        <View style={styles.pickerWrapper}>
          <Picker selectedValue={status} onValueChange={(itemValue) => setStatus(itemValue)} style={styles.picker} accessibilityLabel="Select status">
            {statusOptions.map((option) => (
              <Picker.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Picker>
        </View>
      </ScrollView>

      <Button title={t("SUBMIT")} onPress={handleSubmit} color={highContrast ? "#FFD700" : undefined} accessibilityLabel="Submit Smart Inbox form" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18 },
  headerRow: { flexDirection: 'row', alignItems: 'stretch', marginBottom: 20, marginTop: 30 },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: '#395886', marginLeft: -10 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#395886', marginLeft: 10 },
  label: { fontSize: 16, marginBottom: 4, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 12, borderRadius: 6 },
  inputError: { borderColor: 'red' },
  errorText: { color: 'red', marginTop: -8, marginBottom: 12, fontSize: 13 },
  pickerWrapper: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginBottom: 12, overflow: 'hidden' },
  picker: { height: 50, width: '100%' },
  selectProductBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 16,
  },
  selectedProductsList: {
    marginBottom: 16,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  productInfo: {
    flex: 1,
  },
  productItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  priceRow: {
    gap: 8,
  },
  productItemPrice: {
    fontSize: 13,
    color: '#666',
  },
  subtotal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
    marginTop: 2,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  qtyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  qtyInput: {
    borderWidth: 1,
    borderColor: '#0284c7',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 60,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 2,
    borderColor: '#333',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
});
