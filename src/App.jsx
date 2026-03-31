// 主線任務五
// React 應用的進入點，負責把路由設定掛載到畫面上。

import { RouterProvider } from "react-router";
import { router } from "./router"; // 引入定義好的路由表

function App() {
  // 使用 RouterProvider 提供路由環境，並把 router 設定檔傳入
  // 讓應用程式具備切換頁面的能力
  return <RouterProvider router={router} />;
}

export default App;