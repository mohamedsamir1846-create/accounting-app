import React from 'react'

export default function Dashboard({user, onLogout}){
  return (
    <div className="page">
      <header>
        <h2>لوحة التحكم</h2>
        <div>مرحبًا، {user.name} <button onClick={onLogout}>خروج</button></div>
      </header>
      <section className="card">
        <h3>الرصيد الإجمالي</h3>
        <p className="big">0.00</p>
      </section>
      <section className="card">
        <h3>آخر المعاملات</h3>
        <p className="muted">لا توجد معاملات بعد — جرّب إضافة معاملتك الأولى لاحقًا.</p>
      </section>
    </div>
  )
}
