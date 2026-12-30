import { useState } from "react";
import { StyleSheet } from "react-native";
import AppContext from "./AppContext";

const AppProvider = (props: any) => {
  const [book, setBook] = useState();
  return (
    <AppContext.Provider value={{ book, setBook }}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppProvider;

const styles = StyleSheet.create({});
