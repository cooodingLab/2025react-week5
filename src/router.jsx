
// 定義了整個網站的「網址」對應到哪個「元件」。

import { createHashRouter } from "react-router";
import FrontendLayout from "./layout/FrontendLayout";
import Home from "./views/front/Home";
import Products from "./views/front/Products";
import SingleProduct from "./views/front/SingleProduct";
import Cart from "./views/front/Cart";
import NotFound from "./views/front/NotFound";

// 使用 createHashRouter 建立 Hash 模式的路由 (網址會帶有 #)
export const router = createHashRouter([
    {
        path: '/', // 根目錄
        element: <FrontendLayout />, // 套用前台共同排版
        children: [{ // 定義 FrontendLayout 的子路由 (會渲染在 Outlet 處)
            index: true,
            element: <Home />,
        },
        {
            path: 'product',
            element: <Products />,
        },
        {
            path: 'product/:id',
            element: <SingleProduct />,
        },
        {
            path: 'cart',
            element: <Cart />,
        },
    ],
    },{
        path: '*', // 萬用字元：當使用者輸入了上面沒有定義的網址時
        element: <NotFound />, // 顯示 404 找不到頁面
    },
]);