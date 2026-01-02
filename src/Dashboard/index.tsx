import React from 'react';
import { useQuery, gql } from '@apollo/client';
import Carsousle from "../Components/Carousle";
import ProductCarsousle from "../Components/ProductCarsousle";
import GridFourItems from "../Components/GridFourItems";
import style from '../CSS/Dashboard.module.css';

const GET_DASHBOARD_LAYOUT = gql`
  query GetDashboardLayout {
    GetDashboardLayoutAsync {
      success
      message
      data {
        id
        title
        widgetType
        categories
        limit
        sortOrder
      }
    }
  }
`;

export const Dashboard = () => {
    const { loading, error, data } = useQuery(GET_DASHBOARD_LAYOUT);//Normarl useQuery just trial

    if (loading) return <div className={style.loadingState}>Loading Store...</div>;
    if (error) return <div className={style.errorState}>{error.message}</div>;

    const widgets = data?.GetDashboardLayoutAsync?.data || [];

    return (
        <div className={style.mainContainer}>
            
            <div className={style.heroSection}>
                 <Carsousle id="1" />
            </div>

            {widgets.map((widget: any) => {
                const categoryArray = widget.categories ? widget.categories.split(',') : [];
                
                const gridLocation = categoryArray[0] || "1SpecialOffer";

                switch (widget.widgetType) {
                    
                    case 'ProductCarousel': 
                        return (
                            <div key={widget.id} className={style.productSliderSection}>
                                <ProductCarsousle
                                    id={widget.id}
                                    title={widget.title}
                                    categories={categoryArray}
                                    limit={widget.limit}
                                    displayStyle="Products"
                                />
                            </div>
                        );

                    case 'Grid4':
                        return (
                            <div key={widget.id} className={style.gridWrapper}>
                                <GridFourItems 
                                    displayLocation={gridLocation} 
                                    title={widget.title} 
                                />
                            </div>
                        );

                    default:
                        return null;
                }
            })}
        </div>
    );
};