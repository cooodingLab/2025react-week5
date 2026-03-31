import { Link, Outlet } from "react-router";

function FrontendLayout() {
  return(
    <>
        <header>
            <ul className="nav">
                <li className="nav-item">
                    <Link className="nav-link" to="/">
                        首頁
                    </Link>
                </li>
                <li className="nav-item">
                    {/* 使用 <Link> 取代傳統的 <a> 標籤，這樣切換頁面時不會觸發整個網頁重新整理 */}
                    <Link className="nav-link" to="/product">
                        產品列表
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/cart">
                        購物車
                    </Link>
                </li>
            </ul>    
        </header>    
        <main>
            {/* <Outlet /> 是一個佔位符。
                當網址符合某個子路由時，對應的元件 (如 Home, Products) 就會在這裡渲染出來 */}
            <Outlet />
        </main>
        <footer className="mt-5 text-center">
            <p>© 2025 React 主線任務網站</p>
      </footer>
    </>
  )
}

export default FrontendLayout;