import { createBrowserRouter } from "react-router-dom";
import Layout from "../pages/Layout";
import Month from "../pages/Month";
import Year from "../pages/Year";
import New from "../pages/New";


// 创建路由实例 绑定path element
const router = createBrowserRouter([
  {//一级路由
    path: '/',
    element: <Layout />,
    children: [//二级路由
      {
        path: 'month',
        element: <Month />
      },
      {
        path: 'year',
        element: <Year />
      }
    ]
  },
  {
    path: '/new',
    element: <New />
  }
]);
export default router;// 导出路由实例
