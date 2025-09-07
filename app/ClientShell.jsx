"use client";
import { Provider } from "react-redux";
import { store } from "../src/store/store";
import GlobalProvider from "../src/provider/GlobalProvider";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";
import { Toaster } from "react-hot-toast";

export default function ClientShell({ children }) {
  return (
    <Provider store={store}>
      <GlobalProvider>
        <Header />
        <main className="min-h-[78vh]">{children}</main>
        <Footer />
        <Toaster />
      </GlobalProvider>
    </Provider>
  );
}

