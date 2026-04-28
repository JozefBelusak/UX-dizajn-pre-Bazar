import React, { createContext, useContext, useState, useEffect } from "react";


const FormContext = createContext();

export const FormProvider = ({ children }) => {

 
  const [formData, setFormData] = useState({});
  const [products, setProducts] = useState(() => {
    //const storedProducts = localStorage.clear();
    const storedProducts = localStorage.getItem("products");
    
    return storedProducts
      ? JSON.parse(storedProducts)
      : [
          // Default products
          {
            id: 1,
            title: "Simond Pánska hybridná bunda (modrá) veľ. S",
            description: "Pred rokom kúpená, málo používaná (4-5 krát), top stav.",
            price: 50,
            country: "SK",
            category: "Oblečenie",
            image: "https://via.placeholder.com/160x160",
            author: "Pat097",
            date: "17.11.2024",
          },
          {
            id: 2,
            title: "Dainese Vizor Soft",
            description: "Predám málo používanú prilbu Dainese Vizor Soft",
            price: 100,
            country: "CZ",
            category: "Prilby a okuliare",
            image: "https://via.placeholder.com/160x160",
            author: "LukasOn",
            date: "14.11.2024",
          },
          {
            id: 3,
            title: "Chelsea fleecova bunda",
            description: "Nova velkost M.",
            price: 30,
            country: "CZ",
            image: "https://via.placeholder.com/160x160",
            author: "norika00",
            date: "16.11.2024",
          },
          {
            id: 4,
            title: "Head Kore 117",
            description: "Ponúkam na predaj lyže Head Kore 117, dĺžka 189 cm.",
            price: 380,
            country: "CZ",
            image: "https://via.placeholder.com/160x160",
            author: "leevanec",
            date: "18.11.2024",
          },
          {
            id: 5,
            title: "Burton Jeans",
            description: "Predam Burton Jeans snowboardove nohavice. Gore tex.",
            price: 100,
            country: "SK",
            image: "https://via.placeholder.com/160x160",
            author: "pikachu",
            date: "Dnes",
          },
          {
            id: 6,
            title: "Nová - Detská lyžiarska prilba Alpina Carat",
            description: "Dobrý deň prajem Mám na predaj novú detskú prilbu.",
            price: 30,
            country: "SK",
            image: "https://via.placeholder.com/160x160",
            author: "krisimik",
            date: "20.11.2024",
          },
          
        ];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct) => {
    setProducts((prev) => [
      ...prev,
      {
        id: prev.length + 1, // Generate a unique ID
        title: newProduct.nazov || "Neposkytnutý názov", // Fallback if no title
        description: newProduct.popis || "Žiadny popis nebol poskytnutý.",
        price: newProduct.cena || 0,
        country: "SK", // Default country
        category: newProduct.category || "Nezaradené",
        image: newProduct.photos && newProduct.photos[0] ? newProduct.photos[0] : "https://via.placeholder.com/160x160",
        author: "Jozef Belušák",
        date: "Dnes",
      },
    ]);
  };

  const resetForm = () => {
    setFormData({});
  }

  return (
    <FormContext.Provider value={{ formData, setFormData, products, addProduct, resetForm }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => useContext(FormContext);
