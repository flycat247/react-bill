import classNames from 'classnames'
import './index.scss'
import { useMemo, useState } from 'react';
import { billTypeToName } from '../../../../contants';
import Icon from '../../../../components/Icon';

const DailyBill = ({ date, billList }) => {//传入日期和账单列表 
  const dayResult = useMemo(() => {//计算当天的支出、收入、结余
    // 支出
    const pay = billList
      .filter(item => item.type === 'pay')
      .reduce((a, c) => a + c.money, 0);

    // 收入
    const income = billList
      .filter(item => item.type === 'income')
      .reduce((a, c) => a + c.money, 0);

    // 结余
    const total = income + pay; // 结余通常是收入减去支出

    // 返回计算结果
    return { pay, income, total };
  }, [billList]);

  // 控制单日账单列表的展开和收起
  const [visible, setVisible] = useState(false);//默认隐藏账单列表

  return (
    <div className={classNames('dailyBill')}>
      <div className="header">
        <div className="dateIcon">
          {/* 填写日期 */}
          <span className="date">{date}</span>
          {/* expand 有这个类名 展开的箭头朝上的样子 */}
          <span className={classNames('arrow', visible && 'expand')} onClick={() => setVisible(!visible)}></span>
        </div>
        <div className="oneLineOverview">
          {/* 填写支出、收入、结余 */}
          <div className="pay">
            <span className="type">支出</span>
            <span className="money">{dayResult.pay}</span>
          </div>
          <div className="income">
            <span className="type">收入</span>
            <span className="money">{dayResult.income}</span>
          </div>
          <div className="balance">
            <span className="money">{dayResult.total}</span>
            <span className="type">结余</span>
          </div>
        </div>
      </div>
      {/* 单日账单列表 隐藏显示实现*/}
      <div className="billList" style={{ display: visible ? 'block' : 'none' }}>
        {billList.map(item => {
          return (
            <div className="bill" key={item.id}>
              {/* 图标 */}
              <Icon type={item.useFor} />
              <div className="detail">
                <div className="billType">{billTypeToName[item.useFor]}</div>
              </div>
              <div className={classNames('money', item.type)}>
                {item.money.toFixed(2)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
export default DailyBill