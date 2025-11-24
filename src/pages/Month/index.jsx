import { NavBar, DatePicker } from 'antd-mobile'
import './index.scss'
import React, { useEffect, useMemo, useState } from 'react'
import classNames from 'classnames';
import dayjs from 'dayjs';
import { useSelector } from 'react-redux';
import _ from 'lodash'
import DailyBill from './components/DayBill';

function Month() {
  // 按月做数组的分组
  const billList = useSelector(state => state.bill.billList);//获取账单列表

  const monthGroup = useMemo(() => {
    // return出去计算之后的值
    return _.groupBy(billList, (item) => dayjs(item.date).format('YYYY-MM'));//使用lodash的groupBy方法分组
  }, [billList]);
  console.log(monthGroup);//打印分组后的数据

  // 控制弹框得打开和关闭
  const [dateVisible, setDateVisable] = useState(false);

  // 控制时间显示
  const [currentDate, setCurrentDate] = useState(() => {
    return dayjs(new Date()).format('YYYY-MM');//初始化当前时间
  })

  const [currentMonthList, setCurrentMonthList] = useState([]);//选定的当前月份的账单列表
  const monthResult = useMemo(() => {
    // 支出
    const pay = currentMonthList
      .filter(item => item.type === 'pay')//过滤支出
      .reduce((a, c) => a + c.money, 0);

    // 收入
    const income = currentMonthList
      .filter(item => item.type === 'income')//过滤收入
      .reduce((a, c) => a + c.money, 0);

    // 结余
    const total = income + pay;//支出是负数 所以要加

    // 返回计算结果
    return { pay, income, total };
  }, [currentMonthList]);

  // 确认回调
  const onConfirm = (date) => {
    setDateVisable(false);
    // 其他逻辑
    console.log(date);//打印确定得日期
    const formatDate = dayjs(date).format('YYYY-MM');//格式化日期
    setCurrentDate(formatDate);//设置选择的当前日期
    console.log(formatDate);//打印格式化后的日期
    setCurrentMonthList(monthGroup[formatDate] || []);//设置当前月份的账单列表
    setCurrentDate(formatDate);//设置当前月份
  }

  // 初始化的时候把当前月的统计数据显示处理
  useEffect(() => {
    const nowDate = dayjs().format('YYYY-MM');
    console.log(nowDate, 'nowDate');
    // 边界值控制
    if (monthGroup[nowDate]) {//如果当前月份有账单
      setCurrentMonthList(monthGroup[nowDate]);//设置当前月份的账单列表
    }
  }, [monthGroup]);

  // 当前月按照日来做分组
  const dayGroup = useMemo(() => {
    const groupData = _.groupBy(currentMonthList, (item) => dayjs(item.date).format('YYYY-MM-DD'));
    const keys = Object.keys(groupData);
    return { groupData, keys }
  }, [currentMonthList]);

  return (
    <div className="monthlyBill">
      <NavBar className="nav" backArrow={false}>
        月度收支
      </NavBar>
      <div className="content">
        <div className="header">
          {/* 时间切换区域 点击显示时间选择器*/}
          <div className="date" onClick={() => setDateVisable(true)}>
            <span className="text">
              {/* 获取选择的时间 */}
              {currentDate + ''}月账单
            </span>
            {/* 思路：根据当前弹框打开得状态控制expand类名是否存在 */}
            <span className={classNames('arrow', dateVisible && 'expand')}></span>
          </div>
          {/* 统计区域 */}
          <div className='twoLineOverview'>
            {/* 支出 收入 结余 */}
            <div className="item">
              <span className="money">{monthResult.pay.toFixed(2)}</span>
              <span className="type">支出</span>
            </div>
            <div className="item">
              <span className="money">{monthResult.income.toFixed(2)}</span>
              <span className="type">收入</span>
            </div>
            <div className="item">
              <span className="money">{monthResult.total.toFixed(2)}</span>
              <span className="type">结余</span>
            </div>
          </div>
          {/* 时间选择器 */}
          <DatePicker
            className="kaDate"
            title="记账日期"
            precision="month"
            max={new Date()}
            // 根据dateVisible控制弹框的显示和隐藏
            visible={dateVisible}
            // 点击取消按钮 切换时间选择器
            onCancel={() => setDateVisable(false)}
            // 点击确认按钮 切换时间选择器
            onConfirm={onConfirm}
            // 点击蒙版 切换时间选择器
            onClose={() => setDateVisable(false)}
          />
        </div>
        {/* 单日列表统计 */}
        {
          dayGroup.keys.map(key => {
            return <DailyBill key={key} date={key} billList={dayGroup.groupData[key]} />
          })
        }
      </div>
    </div >
  )
}

export default Month