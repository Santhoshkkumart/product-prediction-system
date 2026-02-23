import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

const productsRef = collection(db, "products");

export async function addProduct(product) {
  const payload = {
    ...product,
    sales: Number(product.sales || 0),
    price: Number(product.price || 0),
    createdAt: serverTimestamp(),
  };

  return addDoc(productsRef, payload);
}

export async function getProducts() {
  const q = query(productsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function updateProduct(id, product) {
  const productDoc = doc(db, "products", id);
  const payload = {
    ...product,
    sales: Number(product.sales || 0),
    price: Number(product.price || 0),
  };

  await updateDoc(productDoc, payload);
}

export async function deleteProduct(id) {
  const productDoc = doc(db, "products", id);
  await deleteDoc(productDoc);
}
