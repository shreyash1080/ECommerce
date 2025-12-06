import Carsousle from "../Components/Carousle";
import ProductCarsousle from "../Components/ProductCarsousle";
import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import GridFourItems from "../Components/GridFourItems";
import style from '../CSS/Dashboard.module.css'
export const Dashboard = () => {
   const  GOOGLE_SHEET_URL  = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRi_N7CNAJHfWBMoxtTXJQZRYPGlfHmMs_z7Vw4Yg2M0EJaFMbz5aow974E507Kwa_fKEWnPutEqxit/pub?output=csv"
    
   const [carouselConfigurations, setCarouselConfigurations] = useState<any[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
 
   useEffect(() => {
     const fetchSheetData = () => {
       Papa.parse(GOOGLE_SHEET_URL, {
         download: true, // Tells papaparse to fetch the file from the URL
         header: true,   // Uses the first row as object keys
         complete: (results) => {
          console.log("results ----",results)
           // The data is parsed, now we need to format it for our component
           const formattedData = results.data.map((row: any) => ({
             ...row,
             // Split the 'categories' string into an array of strings
             categories: row.categories.split(','),
             // Convert the 'limit' string into a number
             limit: parseInt(row.limit, 10),
             display_style: row.display_style || 'Products'
           }));
           console.log("Formatted Data from Google Sheet:", formattedData);
           
           setCarouselConfigurations(formattedData);
           setLoading(false);
         },
         error: (error) => {
           console.error("Error fetching or parsing sheet:", error);
           setLoading(false);
         }
       });
     };
 
     fetchSheetData();
   }, []); 
 
   if (loading) {
     return <div>Loading Page Layout...</div>;
   }
   return(
        <>
        <Carsousle id="1" />
        <br />
        {
carouselConfigurations.length != 0 && (
    carouselConfigurations.slice(0, 2).map((config, index) => {
        return (
            <ProductCarsousle
            key={index}
            id={config.id}
            title={config.title}
            categories={config.categories}
            limit={config.limit}
            displayStyle={config.display_style}
            />
        );
    })
)}
        <br />
       <div className={style.dashboard} style={{display:'flex',flexDirection:'row',}}>
       <GridFourItems 
        displayLocation="1SpecialOffer"
        />
      <GridFourItems 
        displayLocation="1SpecialOffer"
        />
      <GridFourItems 
        displayLocation="1SpecialOffer"
        />
       </div>
       {
carouselConfigurations.length != 0 && (
    carouselConfigurations.slice(2,3).map((config, index) => {
        return (
            <ProductCarsousle
            key={index}
            id={config.id}
            title={config.title}
            categories={config.categories}
            limit={config.limit}
            displayStyle={config.display_style}
            />
        );
    })
)}
          </>
        )
}
