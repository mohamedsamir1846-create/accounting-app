import React, {useState} from 'react'

export default function Login({onLogin}){
  const [name, setName] = useState('')
  return (
    <div className="page">
      <h2>تسجيل دخول تجريبي</h2>
      <input placeholder="اسم المستخدم" value={name} onChange={e=>setName(e.target.value)} />
      <button onClick={()=>onLogin({name: name || 'مستخدم'})}>دخول</button>
      <p className="muted">هذا تسجيل محلي تجريبي — لا يوجد مصادقة حقيقية بعد</p>
    </div>
  )
}
